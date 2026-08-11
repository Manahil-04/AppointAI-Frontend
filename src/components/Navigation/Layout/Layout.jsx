import React, { useState } from 'react';
import NavSidebar from '../NavSidebar/NavSidebar';
import Header from '../Header/Header';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Layout({ children }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showLabels, setShowLabels] = useState(false);

  return (
    <div className="flex bg-myblue w-screen">
      <NavSidebar
        isExpanded={isExpanded}
        setIsExpanded={setIsExpanded}
        showLabels={showLabels}
        setShowLabels={setShowLabels}
      />
      <div
        className={`flex-grow h-screen bg-gray-100 transition-all duration-500 rounded-lg shadow-lg overflow-y-auto ${
          isExpanded ? 'ml-56' : 'ml-16'
        }`}
      >
        <Header />
        {children}
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </div>
  );
}

export default Layout;
