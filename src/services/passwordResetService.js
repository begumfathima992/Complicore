const crypto = require('crypto');
const { PasswordResetToken } = require('../models');
const { sendEmail } = require('./emailService');

const TOKEN_TTL_MS = 60 * 60 * 1000; // 1 hour

function hashToken(rawToken) {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

/**
 * Creates a fresh single-use reset token for `user` and emails them the
 * link - the raw token only ever exists in memory here and in the
 * email itself; the DB stores (and this module ever logs) only its
 * SHA-256 hash, same principle as password storage.
 */
async function issueAndSendResetLink(user) {
  const rawToken = crypto.randomBytes(32).toString('hex');
  await PasswordResetToken.create({
    userId: user.id,
    tokenHash: hashToken(rawToken),
    expiresAt: new Date(Date.now() + TOKEN_TTL_MS),
  });

  const appUrl = (process.env.APP_URL || process.env.SITE_ORIGIN || 'http://localhost:5173').replace(/\/$/, '');
  const resetLink = `${appUrl}/reset-password?token=${rawToken}`;

  await sendEmail({
    to: [user.email],
    subject: 'Reset your HRMS Compliance password',
    html: `<p>A password reset was requested for your account.</p><p><a href="${resetLink}">Click here to set a new password</a>. This link expires in 1 hour and can only be used once.</p><p>If you didn't request this, you can safely ignore this email - your password won't change unless the link above is used.</p>`,
    text: `A password reset was requested for your account. Open this link to set a new password (expires in 1 hour, single use):\n\n${resetLink}\n\nIf you didn't request this, you can safely ignore this email - your password won't change unless the link above is used.`,
  });
}

/**
 * Looks up a still-valid (unused, unexpired) token by its raw value.
 * Returns null for a wrong, already-used, or expired token alike -
 * callers must respond identically to all three so a reset page can't be
 * used to probe which case applies.
 */
async function findValidToken(rawToken) {
  if (!rawToken) return null;
  const record = await PasswordResetToken.findOne({ where: { tokenHash: hashToken(rawToken) } });
  if (!record || record.usedAt || record.expiresAt < new Date()) return null;
  return record;
}

module.exports = { issueAndSendResetLink, findValidToken };
