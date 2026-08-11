import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import MainLogo from '../../../assets/MainLogo.png';
import SidebarItems from './NavSidebarItems';
import { ExpandableIcon } from '../../../assets/sidebarIcons/SidebarIcons';
import { logout } from "../../../redux/actions/userAction";
import UserProfileModel from '../userProfileModel/UserProfileModel';

const PHUNMED_COLOR = '#6B46C1';

function NavSidebar({ isExpanded, setIsExpanded, showLabels, setShowLabels }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [isModelOpen, setIsModelOpen] = React.useState(false);
  const [isSubMenuExpanded, setIsSubMenuExpanded] = React.useState(false);

  const toggleSidebar = (e) => {
    e.stopPropagation();
    const expanding = !isExpanded;
    setIsExpanded(expanding);

    if (expanding) {
      setTimeout(() => setShowLabels(true), 400);
    } else {
      setShowLabels(false);
    }
  };

  const toggleCustomersSection = () => setIsSubMenuExpanded(prev => !prev);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
    setIsModelOpen(false);
  };

  const handleMyProfile = () => {
    setIsModelOpen(false);
    // navigate('/myprofile');
  };

  return (
    <div
      className={`fixed top-0 left-0 h-screen flex flex-col justify-between transition-all duration-500 z-50
      ${isExpanded ? 'w-56' : 'w-16'} bg-purple-900 dark:bg-gray-900 text-white shadow-lg`}
    >
      {/* Logo Section */}
      <div
        className="relative flex items-center h-20 px-3 cursor-pointer group"
        onClick={toggleSidebar}
      >
        <img
          src={MainLogo}
          alt="PhunMed Logo"
          className="h-10 w-10 invert dark:invert-0 transition-all duration-500"
        />
        <span
          className={`ml-3 text-sm font-semibold text-gray-200 dark:text-gray-400 transition-opacity duration-300
          ${showLabels ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        >
          PhunMed
        </span>

        {isExpanded && (
          <button
            onClick={(e) => { e.stopPropagation(); toggleSidebar(e); }}
            className="ml-auto p-1 text-gray-300 hover:text-white transition-all bg-transparent"
          >
            <svg
              className="w-4 h-4 rotate-180"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
      </div>

      {/* Navigation */}
      <div className="flex-grow mt-36">
        <nav className="flex flex-col items-start gap-4 px-2">
          {SidebarItems().map(({ to, icon, label, hasSubmenu }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `relative group flex items-center gap-3 w-full px-3 py-2 rounded-lg transition-all duration-200
                ${isActive ? 'bg-purple-700 dark:bg-purple-800 text-white' : 'hover:bg-purple-700/50 dark:hover:bg-gray-700 text-gray-300 dark:text-gray-400'}`
              }
              onClick={hasSubmenu ? toggleCustomersSection : undefined}
              style={{ color: 'inherit' }}
            >
              <span className="text-xl">
                {React.cloneElement(icon, {
                  isActive: window.location.pathname === to
                })}
              </span>

              {showLabels ? (
                <span className="text-sm font-medium text-gray-200 dark:text-gray-300">
                  {label}
                </span>
              ) : (
                // Tooltip when collapsed
                <div className="absolute left-full ml-2 top-1/2 transform -translate-y-1/2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white text-xs font-semibold px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 whitespace-nowrap transition-all duration-200 z-50">
                  {label}
                </div>
              )}

              {hasSubmenu && showLabels && (
                <span className="ml-auto">
                  <ExpandableIcon isExpanded={isSubMenuExpanded} />
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Footer */}
      <div className="flex flex-col items-center mb-5">
        <UserProfileModel
          isModelOpen={isModelOpen}
          toggleModel={setIsModelOpen}
          onLogout={handleLogout}
          onProfile={handleMyProfile}
        />
      </div>
    </div>
  );
}

export default NavSidebar;
