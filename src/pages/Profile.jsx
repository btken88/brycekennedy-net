import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
} from 'firebase/auth';
import { auth } from '../firebase';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const PROVIDER_LABELS = {
  'google.com': 'Google',
  'password': 'Email & Password',
  'phone': 'Phone',
};

export default function Profile() {
  const { user, loading } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;

  const providers = user.providerData.map(p => PROVIDER_LABELS[p.providerId] ?? p.providerId);
  const isEmailUser = user.providerData.some(p => p.providerId === 'password');
  const initial = (user.displayName?.[0] ?? user.email?.[0] ?? '?').toUpperCase();

  async function handlePasswordChange(e) {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError('New passwords do not match.');
      return;
    }
    setError('');
    setSuccess('');
    setSubmitting(true);
    try {
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(auth.currentUser, credential);
      await updatePassword(auth.currentUser, newPassword);
      setSuccess('Password updated.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      if (err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        setError('Current password is incorrect.');
      } else if (err.code === 'auth/weak-password') {
        setError('New password must be at least 6 characters.');
      } else {
        setError('Failed to update password. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <div className="profile-avatar">{initial}</div>
          <div className="profile-identity">
            {user.displayName && <h1 className="profile-name">{user.displayName}</h1>}
            {user.email && <p className="profile-email">{user.email}</p>}
            {user.phoneNumber && <p className="profile-email">{user.phoneNumber}</p>}
            <div className="profile-providers">
              {providers.map(p => (
                <span key={p} className="profile-provider-badge">{p}</span>
              ))}
            </div>
          </div>
        </div>

        {isEmailUser && (
          <section className="profile-section">
            <h2 className="profile-section-title">Change password</h2>
            {error && <p className="profile-error">{error}</p>}
            {success && <p className="profile-success">{success}</p>}
            <form onSubmit={handlePasswordChange} className="profile-form">
              <label className="profile-label">
                Current password
                <input
                  type="password"
                  value={currentPassword}
                  onChange={e => setCurrentPassword(e.target.value)}
                  required
                  className="profile-input"
                  autoComplete="current-password"
                />
              </label>
              <label className="profile-label">
                New password
                <input
                  type="password"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  required
                  minLength={6}
                  className="profile-input"
                  autoComplete="new-password"
                />
              </label>
              <label className="profile-label">
                Confirm new password
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  required
                  className="profile-input"
                  autoComplete="new-password"
                />
              </label>
              <button type="submit" className="profile-submit" disabled={submitting}>
                {submitting ? 'Updating…' : 'Update password'}
              </button>
            </form>
          </section>
        )}
      </div>
    </div>
  );
}
