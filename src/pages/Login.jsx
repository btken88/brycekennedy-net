import { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPhoneNumber,
  RecaptchaVerifier,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { trackEvent } from '../analytics';
import './Login.css';

function friendlyError(code) {
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later.';
    case 'auth/invalid-phone-number':
      return 'Invalid phone number. Use E.164 format, e.g. +12345678901.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters.';
    case 'auth/invalid-verification-code':
      return 'Invalid code. Please try again.';
    default:
      return 'Sign-in failed. Please try again.';
  }
}

export default function Login() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname ?? '/';

  const [tab, setTab] = useState('google');
  const [emailMode, setEmailMode] = useState('signin');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [phoneStep, setPhoneStep] = useState('number');
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const recaptchaRef = useRef(null);

  if (user) {
    navigate(from, { replace: true });
    return null;
  }

  function switchTab(t) {
    trackEvent('login_method_selected', { method: t });
    setTab(t);
    setError('');
    setEmailMode('signin');
    setPhoneStep('number');
    setOtp('');
  }

  async function handleGoogle() {
    setError('');
    trackEvent('login_attempt', { method: 'google' });
    try {
      await signInWithPopup(auth, googleProvider);
      trackEvent('login', { method: 'google' });
    } catch (err) {
      trackEvent('login_error', { method: 'google', error_code: err.code ?? 'unknown' });
      setError('Google sign-in failed. Please try again.');
    }
  }

  async function handleEmail(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    trackEvent('login_attempt', { method: emailMode });
    try {
      if (emailMode === 'signup') {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(cred.user, { displayName: `${firstName} ${lastName}`.trim() });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      trackEvent(emailMode === 'signup' ? 'sign_up' : 'login', { method: 'email' });
    } catch (err) {
      trackEvent('login_error', { method: emailMode, error_code: err.code ?? 'unknown' });
      setError(friendlyError(err.code));
    } finally {
      setLoading(false);
    }
  }

  async function handleSendOTP(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    trackEvent('login_attempt', { method: 'phone' });
    try {
      if (recaptchaRef.current) {
        recaptchaRef.current.clear();
      }
      recaptchaRef.current = new RecaptchaVerifier(auth, 'recaptcha-container', { size: 'invisible' });
      const result = await signInWithPhoneNumber(auth, phone, recaptchaRef.current);
      setConfirmationResult(result);
      setPhoneStep('otp');
    } catch (err) {
      trackEvent('login_error', { method: 'phone', error_code: err.code ?? 'unknown' });
      recaptchaRef.current?.clear();
      recaptchaRef.current = null;
      setError(friendlyError(err.code));
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOTP(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await confirmationResult.confirm(otp);
      trackEvent('login', { method: 'phone' });
    } catch (err) {
      trackEvent('login_error', { method: 'phone', error_code: err.code ?? 'unknown' });
      setError(friendlyError(err.code));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-lock">🔒</div>
        <h1 className="login-title">Private Access</h1>
        <p className="login-subtitle">Sign in to access restricted content.</p>

        <div className="login-tabs">
          {['google', 'email', 'phone'].map(t => (
            <button
              key={t}
              className={`login-tab${tab === t ? ' active' : ''}`}
              onClick={() => switchTab(t)}
            >
              {t === 'google' ? 'Google' : t === 'email' ? 'Email' : 'Phone'}
            </button>
          ))}
        </div>

        {error && <p className="login-error">{error}</p>}

        {tab === 'google' && (
          <button onClick={handleGoogle} className="btn-google">
            <svg className="btn-google-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Sign in with Google
          </button>
        )}

        {tab === 'email' && (
          <form onSubmit={handleEmail} className="login-form">
            {emailMode === 'signup' && (
              <div className="login-name-row">
                <input
                  type="text"
                  placeholder="First name"
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  required
                  className="login-input"
                  autoComplete="given-name"
                />
                <input
                  type="text"
                  placeholder="Last name"
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                  required
                  className="login-input"
                  autoComplete="family-name"
                />
              </div>
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="login-input"
              autoComplete="email"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="login-input"
              autoComplete={emailMode === 'signup' ? 'new-password' : 'current-password'}
            />
            <button type="submit" className="login-submit" disabled={loading}>
              {loading ? '…' : emailMode === 'signup' ? 'Create account' : 'Sign in'}
            </button>
            <button
              type="button"
              className="login-toggle"
              onClick={() => { setEmailMode(m => m === 'signin' ? 'signup' : 'signin'); setError(''); }}
            >
              {emailMode === 'signin' ? 'No account? Create one' : 'Already have an account? Sign in'}
            </button>
          </form>
        )}

        {tab === 'phone' && phoneStep === 'number' && (
          <form onSubmit={handleSendOTP} className="login-form">
            <input
              type="tel"
              placeholder="+1 234 567 8901"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              required
              className="login-input"
              autoComplete="tel"
            />
            <button type="submit" className="login-submit" disabled={loading}>
              {loading ? 'Sending…' : 'Send code'}
            </button>
          </form>
        )}

        {tab === 'phone' && phoneStep === 'otp' && (
          <form onSubmit={handleVerifyOTP} className="login-form">
            <p className="login-otp-hint">Code sent to {phone}</p>
            <input
              type="text"
              inputMode="numeric"
              placeholder="6-digit code"
              value={otp}
              onChange={e => setOtp(e.target.value)}
              required
              className="login-input"
              autoComplete="one-time-code"
            />
            <button type="submit" className="login-submit" disabled={loading}>
              {loading ? 'Verifying…' : 'Verify'}
            </button>
            <button
              type="button"
              className="login-back"
              onClick={() => { setPhoneStep('number'); setOtp(''); setError(''); }}
            >
              Use a different number
            </button>
          </form>
        )}

        <div id="recaptcha-container" />
      </div>
    </div>
  );
}
