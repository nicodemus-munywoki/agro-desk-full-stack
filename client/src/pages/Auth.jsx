/* eslint-disable no-unused-vars */
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { motion, AnimatePresence } from 'framer-motion';

export default function Auth() {
  const [mode, setMode] = useState('login');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const formRef = useRef(null);
  const navigate = useNavigate();

  // Auto-redirect if already authenticated
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleModeChange = (newMode) => {
    setError('');
    setSuccess('');
    setMode(newMode);
    setForm({ name: '', email: '', password: '' });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const res = await api.post(endpoint, form);

      if (res.data.token) {
        localStorage.setItem('authToken', res.data.token);
        localStorage.setItem('userName', form.name || form.email.split('@')[0]);

        setSuccess(
          mode === 'login' ? 'Welcome back!' : 'Account created successfully!'
        );

        // Redirect after short delay
        setTimeout(() => {
          navigate('/dashboard', { replace: true });
        }, 1000);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-green-50'>
      <div className='w-full max-w-md p-8 bg-white rounded-2xl shadow-lg'>
        <h1 className='text-2xl font-bold mb-6 text-center'>
          {mode === 'login' ? 'Sign In' : 'Sign Up'}
        </h1>

        <AnimatePresence>
          {error && (
            <motion.div className='mb-4 text-red-600'>{error}</motion.div>
          )}
          {success && (
            <motion.div className='mb-4 text-green-600'>{success}</motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className='space-y-4'>
          {mode === 'register' && (
            <input
              type='text'
              name='name'
              placeholder='Full Name'
              value={form.name}
              onChange={handleChange}
              required
              className='w-full p-3 border rounded-lg'
            />
          )}

          <input
            type='email'
            name='email'
            placeholder='Email'
            value={form.email}
            onChange={handleChange}
            required
            className='w-full p-3 border rounded-lg'
          />

          <div className='relative'>
            <input
              type={showPassword ? 'text' : 'password'}
              name='password'
              placeholder='Password'
              value={form.password}
              onChange={handleChange}
              required
              className='w-full p-3 border rounded-lg'
            />
            <button
              type='button'
              onClick={() => setShowPassword(!showPassword)}
              className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500'
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <button
            type='submit'
            disabled={isLoading}
            className='w-full py-3 bg-green-600 text-white rounded-lg font-semibold disabled:opacity-70'
          >
            {isLoading
              ? 'Loading...'
              : mode === 'login'
              ? 'Sign In'
              : 'Sign Up'}
          </button>
        </form>

        <div className='text-center mt-4'>
          <button
            onClick={() =>
              handleModeChange(mode === 'login' ? 'register' : 'login')
            }
            className='text-green-600 font-semibold'
          >
            {mode === 'login'
              ? "Don't have an account? Sign Up"
              : 'Already have an account? Sign In'}
          </button>
        </div>
      </div>
    </div>
  );
}
