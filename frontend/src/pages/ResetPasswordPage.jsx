import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { authApi } from '../api';
import { ErrorBanner, SuccessBanner } from '../components/Feedback';
import { ApiError } from '../api/client';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token') || '';

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!token) {
      setError(new Error('This reset link is missing its token. Request a new one.'));
      return;
    }
    if (newPassword.length < 8) {
      setError(new Error('Password must be at least 8 characters.'));
      return;
    }
    if (newPassword !== confirmPassword) {
      setError(new Error('Passwords do not match.'));
      return;
    }

    setSubmitting(true);
    try {
      const res = await authApi.resetPassword(token, newPassword);
      setMessage(res.message);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err instanceof ApiError ? err : new Error('Reset failed'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-screen">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Set a new password</h1>
        <p className="page-subtitle">Choose a new password for your account.</p>

        <ErrorBanner error={error} />
        <SuccessBanner message={message} />

        {!message && (
          <>
            <div className="field" style={{ marginBottom: 12 }}>
              <label htmlFor="newPassword">New password</label>
              <input
                id="newPassword"
                type="password"
                required
                autoFocus
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <div className="field" style={{ marginBottom: 18 }}>
              <label htmlFor="confirmPassword">Confirm new password</label>
              <input
                id="confirmPassword"
                type="password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-block" disabled={submitting}>
              {submitting ? 'Saving…' : 'Set new password'}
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
