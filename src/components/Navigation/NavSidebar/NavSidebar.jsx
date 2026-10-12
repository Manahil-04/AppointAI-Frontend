import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import MainLogo from '../../../assets/AppointAILogo.svg';
import SidebarItems from './NavSidebarItems';
import { logout } from "../../../redux/actions/userAction";
import UserProfileModel from '../userProfileModel/UserProfileModel';
import defaultProfilePhoto from '../../../assets/profile.svg';

function NavSidebar({ isExpanded, setIsExpanded, showLabels, setShowLabels }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  const [isModelOpen, setIsModelOpen] = React.useState(false);
  const avatarRef = React.useRef();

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

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
    setIsModelOpen(false);
  };

  const handleMyProfile = () => {
    setIsModelOpen(false);
  };

  return (
    <div
      className={`fixed top-0 left-0 h-screen flex flex-col justify-between transition-all duration-500 z-50
      ${isExpanded ? 'w-56' : 'w-16'} bg-gradient-to-b from-brand-900 to-gray-950 text-white shadow-xl`}
    >
      {/* Logo Section */}
      <div
        className="relative flex items-center h-20 px-3 cursor-pointer group"
        onClick={toggleSidebar}
      >
        <img
          src={MainLogo}
          alt="AppointAI Logo"
          className="h-10 w-10 transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className={`ml-3 text-sm font-semibold tracking-wide text-gray-100 transition-opacity duration-300
          ${showLabels ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        >
          AppointAI
        </span>

        {isExpanded && (
          <button
            onClick={(e) => { e.stopPropagation(); toggleSidebar(e); }}
            className="ml-auto p-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all active:scale-90"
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
      <div className="flex-grow mt-10">
        <nav className="flex flex-col items-start gap-1.5 px-2">
          {SidebarItems().map(({ to, icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `relative group flex items-center gap-3 w-full px-3 py-2.5 rounded-xl transition-all duration-200 active:scale-[0.97]
                ${isActive ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-brand-400" />
                  )}
                  <span className="text-xl">
                    {React.cloneElement(icon, { isActive })}
                  </span>

                  {showLabels ? (
                    <span className="text-sm font-medium">{label}</span>
                  ) : (
                    // Tooltip when collapsed
                    <div className="absolute left-full ml-2 top-1/2 transform -translate-y-1/2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white text-xs font-semibold px-2 py-1 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 whitespace-nowrap transition-all duration-200 z-50">
                      {label}
                    </div>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Footer — account menu */}
      <div className="relative flex flex-col items-center mb-5 px-2">
        <button
          ref={avatarRef}
          onClick={() => setIsModelOpen((open) => !open)}
          className={`flex items-center gap-2 w-full rounded-xl p-2 transition-all duration-150 active:scale-[0.97]
            ${isExpanded ? 'hover:bg-white/5' : ''}`}
        >
          <img
            src={user?.profilephoto || defaultProfilePhoto}
            alt="Avatar"
            className="w-8 h-8 rounded-full object-cover ring-2 ring-white/20 flex-shrink-0"
          />
          {showLabels && (
            <span className="text-sm font-medium text-gray-200 truncate">
              {user?.name || user?.username || "Account"}
            </span>
          )}
        </button>

        <div className="absolute bottom-full left-2 mb-2">
          <UserProfileModel
            isModelOpen={isModelOpen}
            toggleModel={setIsModelOpen}
            onLogout={handleLogout}
            onProfile={handleMyProfile}
            anchorRef={avatarRef}
          />
        </div>
      </div>
    </div>
  );
}

export default NavSidebar;
