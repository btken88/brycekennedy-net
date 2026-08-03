import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './PrivateRoute.css';

export default function PrivateRoute({ children, permission }) {
  const { user, permissions, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="private-route-loading">
        <span className="private-route-spinner" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (permission && !permissions[permission]) {
    return (
      <div className="private-route-denied">
        <h2>Access Denied</h2>
        <p>You don't have permission to view this page.</p>
      </div>
    );
  }

  return children;
}
