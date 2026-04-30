import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, token, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(Number(user.role_id))) {
    // Redirect based on actual role if they try to access unauthorized page
    const roleId = Number(user.role_id);
    if (roleId === 1) return <Navigate to="/admin" replace />;
    if (roleId === 2) return <Navigate to="/sales" replace />;
    if (roleId === 3) return <Navigate to="/customer" replace />;
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
