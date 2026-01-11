import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // Read auth state directly
  const token = localStorage.getItem('authToken'); // <- match key from Auth.jsx
  const isAuthenticated = !!token;

  if (!isAuthenticated) {
    return <Navigate to='/' replace />; // redirect to landing/login
  }

  return <Outlet />;
};

export default ProtectedRoute;
