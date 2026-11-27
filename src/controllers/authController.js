const { User, Role } = require('../models');
const AppError = require('../utils/AppError');
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../utils/jwt');
const { issueAndSendResetLink, findValidToken } = require('../services/passwordResetService');
const { recordAudit } = require('../services/auditService');

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) throw new AppError('Email and password are required', 400);

  // Emails are stored lowercase (see User model) - normalize the lookup
  // the same way, so case doesn't affect whether login finds the account.
  const user = await User.findOne({ where: { email: email.trim().toLowerCase() }, include: Role });
  if (!user || !user.isActive) throw new AppError('Invalid credentials', 401);

  const valid = await user.validatePassword(password);
  if (!valid) throw new AppError('Invalid credentials', 401);

  user.lastLoginAt = new Date();
  await user.save();

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  res.json({
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      email: user.email,
      role: user.Role.key,
      companyId: user.companyId,
      employeeId: user.employeeId,
    },
  });
}

async function refresh(req, res) {
  const { refreshToken } = req.body;
  if (!refreshToken) throw new AppError('refreshToken is required', 400);

  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    throw new AppError('Invalid or expired refresh token', 401);
  }

  const user = await User.findByPk(payload.sub, { include: Role });
  if (!user || !user.isActive || user.tokenVersion !== payload.tokenVersion) {
    throw new AppError('Invalid refresh token', 401);
  }

  res.json({ accessToken: signAccessToken(user) });
}

async function me(req, res) {
  const user = await User.findByPk(req.user.id, {
    include: Role,
    attributes: { exclude: ['passwordHash'] },
  });
  res.json({ user });
}

async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    throw new AppError('currentPassword and newPassword are required', 400);
  }
  if (newPassword.length < 8) {
    throw new AppError('newPassword must be at least 8 characters', 400);
  }

  const user = await User.findByPk(req.user.id);
  const valid = await user.validatePassword(currentPassword);
  if (!valid) throw new AppError('Current password is incorrect', 401);

  user.passwordHash = newPassword; // re-hashed by the model's beforeUpdate hook
  await user.save();

  res.json({ message: 'Password updated.' });
}

/**
 * Always returns the same response whether or not the email belongs to an
 * account, and swallows an email-send failure the same way - no
 * observable difference reveals which case occurred (no account
 * enumeration). Rate-limited per IP and per email - see routes/authRoutes.js.
 */
async function forgotPassword(req, res) {
  const { email } = req.body;
  if (!email) throw new AppError('email is required', 400);

  const user = await User.findOne({ where: { email: email.trim().toLowerCase() } });

  if (user && user.isActive) {
    try {
      await issueAndSendResetLink(user);
    } catch (err) {
      // Never surfaced to the caller - see the comment above.
      console.error('[forgot-password] failed to send reset email:', err.message);
    }
  }

  res.json({ message: 'If an account exists for that email, a password reset link has been sent.' });
}

async function resetPassword(req, res) {
  const { token, newPassword } = req.body;
  if (!token || !newPassword) throw new AppError('token and newPassword are required', 400);
  if (newPassword.length < 8) throw new AppError('newPassword must be at least 8 characters', 400);

  const record = await findValidToken(token);
  if (!record) throw new AppError('This reset link is invalid or has expired. Request a new one.', 400);

  const user = await User.findByPk(record.userId, { include: Role });
  if (!user || !user.isActive) throw new AppError('This reset link is invalid or has expired. Request a new one.', 400);

  user.passwordHash = newPassword; // re-hashed by the model's beforeUpdate hook
  // Every access/refresh token already issued embeds the current
  // tokenVersion (see utils/jwt.js) and is checked against it on every
  // request (middleware/authenticate.js, authController.refresh) - bumping
  // it here logs out every existing session, not just refresh tokens.
  user.tokenVersion += 1;
  await user.save();

  record.usedAt = new Date();
  await record.save();

  // Super Admin accounts have no companyId of their own (see
  // userController.js) - AuditLog.companyId is required, so skip rather
  // than fail the whole reset for that one edge case.
  if (user.companyId) {
    await recordAudit({
      entityType: 'User',
      entityId: user.id,
      action: 'update',
      fieldName: 'passwordReset',
      newValue: 'reset via emailed link',
      performedByUserId: user.id,
      performedByRoleKey: user.Role.key,
      companyId: user.companyId,
    });
  }

  res.json({ message: 'Password updated. Please log in with your new password.' });
}

module.exports = { login, refresh, me, changePassword, forgotPassword, resetPassword };
