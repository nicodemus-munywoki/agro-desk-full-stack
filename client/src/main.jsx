import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router';

import MainLayout from './layouts/MainLayout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LandingPage from './pages/LandingPage.jsx';
import Auth from './pages/Auth.jsx';
import ErrorPage from './pages/ErrorPage.jsx';
import RedirectIfAuthenticated from './components/edirectIfAuthenticated.jsx';

const router = createBrowserRouter([
  // Public routes

  { errorElement: <ErrorPage />,},
  {
    element: <RedirectIfAuthenticated />, // wrapper for '/'
    children: [
      {
        path: '/',
        element: <LandingPage />,
      },
      {
        path: '/auth',
        element: <Auth />,
      },
    ],
  },

  // Protected routes
  {
    element: <ProtectedRoute />, // wrapper for auth
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: '/dashboard',
            element: <Dashboard />,
          },
          // add other protected routes here
        ],
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
