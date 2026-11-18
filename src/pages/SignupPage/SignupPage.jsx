import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { signup } from '../../redux/actions/userAction';
import logo from '../../assets/AppointAILogo.svg';
import PasswordInput from '../../elements/passwordInput/PasswordInput';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BRAND_PRIMARY } from '../../theme/colors';

function SignupPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword } = formData;

    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await dispatch(signup({ name, email, password }));
      toast.success('Account created!');
      navigate('/dashboard');
    } catch (err) {
      const errorMessage = err?.message || 'Signup failed, please try again.';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const buttonVariants = {
    rest: { scale: 1, boxShadow: '0 4px 10px rgba(0,0,0,0.1)' },
    hover: { scale: 1.02, boxShadow: '0 8px 20px rgba(0,0,0,0.15)' },
    tap: { scale: 0.98, boxShadow: '0 2px 5px rgba(0,0,0,0.1)' },
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen w-screen bg-gray-100 dark:bg-gray-900 font-inter p-4">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex flex-col items-center mb-8"
      >
        <img src={logo} alt="AppointAI Logo" className="h-20 w-20 sm:h-24 sm:w-24 mb-4" />
        <h1
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight"
          style={{ color: BRAND_PRIMARY }}
        >
          AppointAI
        </h1>
        <p className="text-base sm:text-lg font-medium text-gray-700 dark:text-gray-300 text-center">
          Create your account
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        className="p-8 sm:p-10 rounded-2xl shadow-xl w-full max-w-sm sm:max-w-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
      >
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">
          Get Started
        </h2>
        <form className="flex flex-col space-y-5" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400 dark:focus:ring-brand-500 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors duration-200"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400 dark:focus:ring-brand-500 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors duration-200"
            required
          />

          <PasswordInput
            id="password"
            name="password"
            placeholder="Password (min. 8 characters)"
            value={formData.password}
            onChange={handleChange}
            className="px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400 dark:focus:ring-brand-500 w-full bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors duration-200"
            required
          />

          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400 dark:focus:ring-brand-500 w-full bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors duration-200"
            required
          />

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
                       bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700
                       focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800
                       disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </motion.button>
        </form>

        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold" style={{ color: BRAND_PRIMARY }}>
            Log in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default SignupPage;
