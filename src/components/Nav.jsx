import { NavLink } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useAuth } from '../context/AuthContext';
import './Nav.css';

export default function Nav() {
  const { user, permissions } = useAuth();

  return (
    <nav className="nav">
      <div className="nav-inner">
        <NavLink to="/" className="nav-logo">
          bk<span className="nav-logo-dot">.</span>
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            About
          </NavLink>
          <NavLink to="/resources" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Resources
          </NavLink>
          {permissions?.trips && (
            <NavLink to="/trips" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Trips
            </NavLink>
          )}
          {user ? (
            <>
              <NavLink
                to="/profile"
                className="nav-avatar"
                title={user.displayName ?? user.email}
              >
                {(user.displayName?.[0] ?? user.email?.[0] ?? '?').toUpperCase()}
              </NavLink>
              <button onClick={() => signOut(auth)} className="nav-link nav-signout">
                Sign out
              </button>
            </>
          ) : (
            <NavLink to="/login" className="nav-link nav-signin">
              Sign in
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}
