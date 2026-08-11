import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion'; // Import motion for animations
import { login } from '../../redux/actions/userAction'; // Assuming login action exists
import logo from '../../assets/MainLogo.png'; // Assuming MainLogo.png exists
import PasswordInput from '../../elements/passwordInput/PasswordInput'; // Assuming PasswordInput exists and is styled
import { toast } from 'react-toastify'; // Assuming react-toastify is installed
import 'react-toastify/dist/ReactToastify.css';

// Define custom colors for the theme (consistent with your dashboard)
const PHUNMED_COLOR = '#6B46C1'; // A vibrant purple
const PHUNMED_LIGHT_COLOR = '#805AD5'; // A lighter shade for accents
const PHUNMED_VERY_LIGHT_COLOR = '#EDE9FE'; // A very light purple for backgrounds

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;

    // Basic email validation
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    const data = { email, password };

    setLoading(true);
    setError(null);
    try {
      // Assuming 'login' action returns a promise that resolves on success
      await dispatch(login(data));
      toast.success("Login successful!");
      navigate('/dashboard');
    } catch (err) {
      // It's better to get the error message from the 'err' object directly
      // if the 'login' action throws an error with a message.
      const errorMessage = err.message || 'Invalid credentials, please try again.';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Framer Motion variants for the login button
  const buttonVariants = {
    rest: { scale: 1, boxShadow: '0 4px 10px rgba(0,0,0,0.1)' },
    hover: { scale: 1.02, boxShadow: '0 8px 20px rgba(0,0,0,0.15)' },
    tap: { scale: 0.98, boxShadow: '0 2px 5px rgba(0,0,0,0.1)' },
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen w-screen bg-gray-100 dark:bg-gray-900 font-inter p-4">
      {/* Logo and Title Section */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex flex-col items-center mb-8"
      >
        {/* Assuming MainLogo.png is designed to be visible on various backgrounds */}
        <img
          src={logo}
          alt="PhunMed Logo"
          className="h-24 w-24 sm:h-32 sm:w-32 md:h-36 md:w-36 mb-4 filter dark:invert" // Added dark:invert for potential dark mode logo visibility
        />
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight" style={{ color: PHUNMED_COLOR }}>
          PhunMed
        </h1>
        <p className="text-base sm:text-lg md:text-xl font-medium text-gray-700 dark:text-gray-300 text-center">
          Syncing Communications and Operations
        </p>
      </motion.div>

      {/* Login Form */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        className="p-8 sm:p-10 rounded-2xl shadow-xl w-full max-w-sm sm:max-w-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
      >
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">
          Welcome Back!
        </h2>
        <form className="flex flex-col space-y-5" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-500 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors duration-200"
            required
          />

          <div className="relative w-full">
            <PasswordInput
              id="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              // Ensure PasswordInput internally uses similar styling for consistency
              className="px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-500 w-full bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors duration-200"
              required
            />
          </div>

          {error && (
            <p className="text-red-500 text-center text-sm font-medium">{error}</p>
          )}

          <motion.button
            type="submit"
            disabled={loading}
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            className="py-3 rounded-xl font-bold text-lg text-white transition-all duration-200
                       bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700
                       focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800
                       disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
          >
            {loading ? 'Logging in...' : 'Login'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}

export default LoginPage;