import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import AdminLayout from './layouts/AdminLayout';
import SalesLayout from './layouts/SalesLayout';
import CustomerLayout from './layouts/CustomerLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminVentures from './pages/AdminVentures';
import AdminVentureDetails from './pages/AdminVentureDetails';
import AdminPlotDetails from './pages/AdminPlotDetails';
import AdminUsers from './pages/AdminUsers';
import AdminTransactions from './pages/AdminTransactions';

const RootRedirect = () => {
  const { user, token, loading } = useAuth();
  
  if (loading) return null;
  
  if (!token || !user) return <Navigate to="/login" replace />;
  
  const roleId = Number(user.role_id);
  if (roleId === 1) return <Navigate to="/admin" replace />;
  if (roleId === 2) return <Navigate to="/sales" replace />;
  if (roleId === 3) return <Navigate to="/customer" replace />;
  
  return <Navigate to="/login" replace />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={[1]}>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="ventures" element={<AdminVentures />} />
            <Route path="ventures/:id" element={<AdminVentureDetails />} />
            <Route path="plots/:id" element={<AdminPlotDetails />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="transactions" element={<AdminTransactions />} />
          </Route>
          
          <Route path="/sales" element={
            <ProtectedRoute allowedRoles={[2]}>
              <SalesLayout />
            </ProtectedRoute>
          } />
          
          <Route path="/customer" element={
            <ProtectedRoute allowedRoles={[3]}>
              <CustomerLayout />
            </ProtectedRoute>
          } />
          
          <Route path="/" element={<RootRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
