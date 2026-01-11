import { Navigate, Outlet } from 'react-router-dom';

const RedirectIfAuthenticated = () => {
  const token = localStorage.getItem('authToken'); // or 'token' if that's what you use
  const isAuthenticated = !!token;

  // If authenticated, redirect to dashboard
  if (isAuthenticated) {
    return <Navigate to='/dashboard' replace />;
  }

  // Else, show the landing page
  return <Outlet />;
};

export default RedirectIfAuthenticated;
