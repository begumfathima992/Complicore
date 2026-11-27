const express = require('express');
const rateLimit = require('express-rate-limit');
const authenticate = require('../middleware/authenticate');
const { login, refresh, me, changePassword, forgotPassword, resetPassword } = require('../controllers/authController');

const router = express.Router();

// Two independent limiters so a single IP can't exhaust one email's quota
// (or vice versa) - both must pass. 5 requests per 15 minutes each, per
// the brief. standardHeaders/legacyHeaders mirror express-rate-limit's
// own recommended defaults; nothing app-specific there.
//
// `skip` only matters in the test suite: every Supertest request in a
// single test file shares one IP, so without this, unrelated tests would
// start tripping the limiter long before the dedicated rate-limit test
// runs. Production traffic always has NODE_ENV !== 'test', so skip never
// applies there - it's not a backdoor, just a way for the one test that
// means to exercise real enforcement to opt in explicitly.
const RATE_LIMIT_OPTIONS = {
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => process.env.NODE_ENV === 'test' && req.headers['x-test-enforce-rate-limit'] !== 'true',
};
const forgotPasswordIpLimiter = rateLimit({
  ...RATE_LIMIT_OPTIONS,
  message: { error: 'Too many password reset requests from this network. Please try again later.' },
});
const forgotPasswordEmailLimiter = rateLimit({
  ...RATE_LIMIT_OPTIONS,
  keyGenerator: (req) => (typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '') || 'unknown',
  message: { error: 'Too many password reset requests for this email. Please try again later.' },
});

router.post('/login', login);
router.post('/refresh', refresh);
router.get('/me', authenticate, me);
router.post('/change-password', authenticate, changePassword);
router.post('/forgot-password', forgotPasswordIpLimiter, forgotPasswordEmailLimiter, forgotPassword);
router.post('/reset-password', resetPassword);

module.exports = router;
