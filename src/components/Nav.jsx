import { NavLink } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { trackEvent } from '../analytics';
import './Nav.css';

function trackNavigation(label, destination) {
  trackEvent('navigation_click', {
    navigation_label: label,
    destination,
  });
}

export default function Nav() {
  const { user, permissions } = useAuth();

  return (
    <nav className="nav">
      <div className="nav-inner">
        <NavLink to="/" className="nav-logo" onClick={() => trackNavigation('logo', '/') }>
          <img src="/favicon.svg" alt="BK home" />
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end onClick={() => trackNavigation('about', '/')} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            About
          </NavLink>
          <NavLink to="/resources" onClick={() => trackNavigation('resources', '/resources')} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Resources
          </NavLink>
          {permissions?.trips && (
            <NavLink to="/trips" onClick={() => trackNavigation('trips', '/trips')} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Trips
            </NavLink>
          )}
          {user ? (
            <>
              <NavLink
                to="/profile"
                onClick={() => trackNavigation('profile', '/profile')}
                className="nav-avatar"
                title={user.displayName ?? user.email}
              >
                {(user.displayName?.[0] ?? user.email?.[0] ?? '?').toUpperCase()}
              </NavLink>
              <button onClick={() => { trackEvent('sign_out'); signOut(auth); }} className="nav-link nav-signout">
                Sign out
              </button>
            </>
          ) : (
            <NavLink to="/login" onClick={() => trackNavigation('sign_in', '/login')} className="nav-link nav-signin">
              Sign in
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}
