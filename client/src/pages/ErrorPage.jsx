/* eslint-disable no-unused-vars */
import React from 'react';
import { useNavigate, useRouteError } from 'react-router-dom';
import { motion } from 'framer-motion';

const ErrorPage = () => {
  const navigate = useNavigate();
  const error = useRouteError();

  // Extract error info
  const status = error?.status || 404;
  const statusText = error?.statusText || 'Page Not Found';
  const message =
    error?.data?.message ||
    'Sorry, the page you are looking for does not exist.';

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-emerald-50 via-white to-green-50 p-4'>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className='text-center max-w-md'
      >
        <h1 className='text-8xl font-extrabold text-green-600 mb-4'>
          {status}
        </h1>
        <h2 className='text-3xl font-bold text-gray-800 mb-2'>{statusText}</h2>
        <p className='text-gray-600 mb-6'>{message}</p>

        <motion.button
          onClick={() => navigate('/dashboard')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className='px-6 py-3 bg-green-600 text-white rounded-xl shadow-md hover:shadow-lg transition-all font-semibold'
        >
          Go Home
        </motion.button>
      </motion.div>

      {/* Decorative background shapes */}
      <div className='absolute top-10 left-10 w-64 h-64 bg-emerald-100/20 rounded-full blur-3xl'></div>
      <div className='absolute bottom-10 right-10 w-96 h-96 bg-green-100/20 rounded-full blur-3xl'></div>
    </div>
  );
};

export default ErrorPage;
