import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authApi } from '../api';
import { ErrorBanner, SuccessBanner } from '../components/Feedback';
import { ApiError } from '../api/client';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setSubmitting(true);
    try {
      const res = await authApi.forgotPassword(email);
      // Same message whether or not the account exists - the backend
      // deliberately never reveals which case applies (no account
      // enumeration), so this page shouldn't either.
      setMessage(res.message);
    } catch (err) {
      setError(err instanceof ApiError ? err : new Error('Request failed'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-screen">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Forgot password</h1>
        <p className="page-subtitle">Enter your account email and we'll send you a reset link.</p>

        <ErrorBanner error={error} />
        <SuccessBanner message={message} />

        {!message && (
          <>
            <div className="field" style={{ marginBottom: 18 }}>
              <label htmlFor="email">Email</label>
              <input id="email" type="email" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <button type="submit" className="btn btn-block" disabled={submitting}>
              {submitting ? 'Sending…' : 'Send reset link'}
            </button>
          </>
        )}

        <p style={{ textAlign: 'center', marginTop: 14 }}>
          <Link to="/login" style={{ fontSize: 13 }}>
            ← Back to sign in
          </Link>
        </p>
      </form>
    </div>
  );
}
