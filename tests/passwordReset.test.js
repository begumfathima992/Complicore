const crypto = require('crypto');

// Never hits the real Resend API from a test run - captures what would
// have been sent instead, so tests can assert on the reset link without
// any network call.
jest.mock('../src/services/emailService', () => ({
  sendEmail: jest.fn().mockResolvedValue({ sent: true }),
}));

const request = require('supertest');
const app = require('../src/app');
const { sequelize, PasswordResetToken, AuditLog } = require('../src/models');
const emailService = require('../src/services/emailService');
const { createCompany, createUser, unique } = require('./helpers');

function rawTokenFromSentEmail() {
  const { text } = emailService.sendEmail.mock.calls.at(-1)[0];
  return new URL(text.match(/https?:\/\/\S+/)[0]).searchParams.get('token');
}

/** A fresh company + user for one test, so each test gets its own forgot-password rate-limit budget instead of sharing one. */
async function freshAccount(roleKey = 'EMPLOYEE') {
  const company = await createCompany();
  const email = `${unique('resettest')}@test.example`;
  const password = 'OriginalPass123!';
  const user = await createUser({ companyId: company.id, roleKey, email, password });
  return { company, user, email, password };
}

describe('Forgot / reset password', () => {
  beforeEach(() => {
    emailService.sendEmail.mockClear();
  });

  it('returns the same response for an existing and a non-existing email (no account enumeration)', async () => {
    const { email } = await freshAccount();
    const real = await request(app).post('/api/auth/forgot-password').send({ email });
    const fake = await request(app).post('/api/auth/forgot-password').send({ email: `${unique('nobody')}@test.example` });

    expect(real.status).toBe(200);
    expect(fake.status).toBe(200);
    expect(real.body.message).toBe(fake.body.message);
  });

  it('only emails and creates a token for a real account, never for an unknown one', async () => {
    const { email } = await freshAccount();

    await request(app).post('/api/auth/forgot-password').send({ email: `${unique('nobody')}@test.example` });
    expect(emailService.sendEmail).not.toHaveBeenCalled();

    await request(app).post('/api/auth/forgot-password').send({ email });
    expect(emailService.sendEmail).toHaveBeenCalledTimes(1);
    const [{ to }] = emailService.sendEmail.mock.calls[0];
    expect(to).toEqual([email]);
  });

  it('never stores the raw token - only its SHA-256 hash', async () => {
    const { email } = await freshAccount();
    await request(app).post('/api/auth/forgot-password').send({ email });

    const rawToken = rawTokenFromSentEmail();
    const record = await PasswordResetToken.findOne({ order: [['createdAt', 'DESC']] });
    expect(record.tokenHash).not.toBe(rawToken);
    expect(record.tokenHash).toBe(crypto.createHash('sha256').update(rawToken).digest('hex'));
  });

  it('completes the full flow: request -> reset -> old password rejected -> new password works', async () => {
    const { email, password } = await freshAccount();
    await request(app).post('/api/auth/forgot-password').send({ email });
    const rawToken = rawTokenFromSentEmail();

    const reset = await request(app).post('/api/auth/reset-password').send({ token: rawToken, newPassword: 'BrandNewPass456!' });
    expect(reset.status).toBe(200);

    const oldLogin = await request(app).post('/api/auth/login').send({ email, password });
    expect(oldLogin.status).toBe(401);

    const newLogin = await request(app).post('/api/auth/login').send({ email, password: 'BrandNewPass456!' });
    expect(newLogin.status).toBe(200);
  });

  it('rejects reusing an already-used token (single-use)', async () => {
    const { email } = await freshAccount();
    await request(app).post('/api/auth/forgot-password').send({ email });
    const rawToken = rawTokenFromSentEmail();

    const first = await request(app).post('/api/auth/reset-password').send({ token: rawToken, newPassword: 'SecondPass789!' });
    expect(first.status).toBe(200);

    const second = await request(app).post('/api/auth/reset-password').send({ token: rawToken, newPassword: 'ThirdPass000!' });
    expect(second.status).toBe(400);
  });

  it('rejects an expired token', async () => {
    const { user } = await freshAccount();
    const record = await PasswordResetToken.create({
      userId: user.id,
      tokenHash: crypto.createHash('sha256').update('expired-raw-token').digest('hex'),
      expiresAt: new Date(Date.now() - 1000), // already expired
    });

    const res = await request(app).post('/api/auth/reset-password').send({ token: 'expired-raw-token', newPassword: 'WontWork123!' });
    expect(res.status).toBe(400);
    await record.destroy();
  });

  it('rejects a new password under 8 characters', async () => {
    const { email } = await freshAccount();
    await request(app).post('/api/auth/forgot-password').send({ email });
    const rawToken = rawTokenFromSentEmail();

    const res = await request(app).post('/api/auth/reset-password').send({ token: rawToken, newPassword: 'short' });
    expect(res.status).toBe(400);
  });

  it('revokes existing sessions: a refresh token issued before reset no longer works after', async () => {
    const { email, password } = await freshAccount();
    const login = await request(app).post('/api/auth/login').send({ email, password });
    const oldRefreshToken = login.body.refreshToken;

    await request(app).post('/api/auth/forgot-password').send({ email });
    const rawToken = rawTokenFromSentEmail();
    await request(app).post('/api/auth/reset-password').send({ token: rawToken, newPassword: 'FourthPass111!' });

    const refreshAttempt = await request(app).post('/api/auth/refresh').send({ refreshToken: oldRefreshToken });
    expect(refreshAttempt.status).toBe(401);
  });

  it('records an audit entry for the completed reset', async () => {
    const { email } = await freshAccount();
    await request(app).post('/api/auth/forgot-password').send({ email });
    const rawToken = rawTokenFromSentEmail();
    await request(app).post('/api/auth/reset-password').send({ token: rawToken, newPassword: 'FifthPass222!' });

    const audit = await AuditLog.findOne({
      where: { entityType: 'User', action: 'update', fieldName: 'passwordReset' },
      order: [['createdAt', 'DESC']],
    });
    expect(audit).not.toBeNull();
  });

  it('rate-limits repeated requests for the same email', async () => {
    // Every other test in this file relies on the limiter's test-only
    // skip (see routes/authRoutes.js) so Supertest's shared IP doesn't
    // trip it across unrelated tests - this is the one test that opts
    // back into real enforcement via the header skip() checks for.
    const { email } = await freshAccount();

    let lastStatus;
    for (let i = 0; i < 6; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      lastStatus = (
        await request(app).post('/api/auth/forgot-password').set('x-test-enforce-rate-limit', 'true').send({ email })
      ).status;
    }
    expect(lastStatus).toBe(429);
  });
});

describe('Admin-triggered "Send reset link"', () => {
  let hrToken, superAdminToken, targetUser;

  beforeAll(async () => {
    const company = await createCompany();
    targetUser = await createUser({ companyId: company.id, roleKey: 'EMPLOYEE', password: 'TargetPass123!' });

    const hrPassword = 'HrPass123!';
    const hrEmail = `${unique('hr')}@test.example`;
    await createUser({ companyId: company.id, roleKey: 'HR_MANAGER', email: hrEmail, password: hrPassword });
    hrToken = (await request(app).post('/api/auth/login').send({ email: hrEmail, password: hrPassword })).body.accessToken;

    const saPassword = 'SaPass123!';
    const saEmail = `${unique('sa')}@test.example`;
    await createUser({ roleKey: 'SUPER_ADMIN', email: saEmail, password: saPassword });
    superAdminToken = (await request(app).post('/api/auth/login').send({ email: saEmail, password: saPassword })).body.accessToken;
  });

  afterAll(async () => {
    await sequelize.close();
  });

  beforeEach(() => {
    emailService.sendEmail.mockClear();
  });

  it('is rejected for a non-Super-Admin even though they hold FEATURES.USERS access', async () => {
    const res = await request(app).post(`/api/users/${targetUser.id}/send-reset-link`).set('Authorization', `Bearer ${hrToken}`);
    expect(res.status).toBe(403);
  });

  it('sends the link and audits it for a Super Admin', async () => {
    const res = await request(app).post(`/api/users/${targetUser.id}/send-reset-link`).set('Authorization', `Bearer ${superAdminToken}`);
    expect(res.status).toBe(200);
    expect(emailService.sendEmail).toHaveBeenCalledTimes(1);

    const audit = await AuditLog.findOne({
      where: { entityType: 'User', entityId: targetUser.id, fieldName: 'passwordResetRequested' },
    });
    expect(audit).not.toBeNull();
  });
});
