import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import logo from '../../assets/AppointAILogo.svg';

function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col justify-center items-center h-screen w-screen bg-white text-black p-4">
      <img
        src={logo}
        alt="AppointAI Logo"
        className="h-32 w-32 sm:h-40 sm:w-40 md:h-52 md:w-52 lg:h-64 lg:w-64 mb-6"
      />
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 drop-shadow-lg text-center">
        AppointAI
      </h1>
      <p className="text-lg sm:text-xl md:text-2xl font-light text-gray-700 italic drop-shadow-md tracking-wide text-center">
        Syncing Communications and Operations
      </p>
    </div>
  );
}

export default SplashScreen;
