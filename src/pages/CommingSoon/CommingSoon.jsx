import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import logo from '../../assets/AppointAILogo.svg';

function ComingSoonScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(-1);
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 text-black overflow-hidden">
      <img
        src={logo}
        alt="AppointAI Logo"
        className="h-64 w-64 mb-6 animate-pulse"
      />

      <h1 className="text-5xl font-extrabold text-gray-800 mb-3 drop-shadow-sm tracking-wide">
        AppointAI
      </h1>

      <p className="text-xl text-gray-600 font-light italic mb-6">
        Syncing Communications & Operations
      </p>

      <div className="mt-8 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4 tracking-wide">
          🚧 Feature Coming Soon
        </h2>
        <p className="text-base text-gray-500">Redirecting you back...</p>
      </div>
    </div>
  );
}

export default ComingSoonScreen;
