import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../../redux/actions/userAction";
import UserProfileModel from "../userProfileModel/UserProfileModel";
import defaultProfilePhoto from "../../../assets/profile.svg";

function Header() {
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isModelOpen, setisModelOpen] = useState(false);
  const avatarRef = useRef();

  const handleLogout = () => {
    navigate("/");
    dispatch(logout());
  };

  const handleMyProfile = () => {
    // "My Profile" page isn't built yet — just close the menu for now.
    setisModelOpen(false);
  };

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="max-w-6xl mx-auto mt-4 px-6 py-3 flex items-center justify-between rounded-2xl shadow-md border border-brand-900/10 dark:border-white/10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md transition-all duration-300">
      <div className="flex-shrink-0">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white whitespace-nowrap">
          Welcome back,{" "}
          <span className="text-brand-700 dark:text-brand-300">
            {user?.name || user?.username || "there"}
          </span>
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400">{today}</p>
      </div>

      <div className="flex items-center gap-3 flex-shrink-0 relative">
        <button
          ref={avatarRef}
          className="group flex items-center gap-2 rounded-full p-1 pr-3 bg-transparent hover:bg-brand-50 dark:hover:bg-white/5 transition-all duration-150 active:scale-95"
          onClick={() => setisModelOpen(!isModelOpen)}
        >
          <img
            src={user?.profilephoto || defaultProfilePhoto}
            alt="Avatar"
            className="w-9 h-9 object-cover rounded-full ring-2 ring-brand-100 dark:ring-gray-700"
          />
          <svg
            className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isModelOpen ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <div className="absolute top-full right-0 mt-2">
          <UserProfileModel
            isModelOpen={isModelOpen}
            toggleModel={setisModelOpen}
            onLogout={handleLogout}
            onProfile={handleMyProfile}
            anchorRef={avatarRef}
          />
        </div>
      </div>
    </div>
  );
}

export default Header;
