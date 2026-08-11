import React, { useEffect, useRef } from "react";
import profile from '../../../assets/profile.svg';
import logoutIcon from '../../../assets/logoutIcon.svg';
import { useSelector } from "react-redux";

function UserProfileModel({ isModelOpen, toggleModel, onLogout, onProfile, anchorRef }) {
  const { user } = useSelector((state) => state.user);
  const modalRef = useRef(null);
  const profilePhoto = user ? user.profilephoto : profile;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target) &&
        anchorRef.current &&
        !anchorRef.current.contains(event.target)
      ) {
        toggleModel(false);
      }
    };

    if (isModelOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isModelOpen, toggleModel, anchorRef]);

  if (!isModelOpen) return null;

  return (
    <div
      ref={modalRef}
      className="w-48 bg-white dark:bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50"
    >
      <div className="py-2" role="menu" aria-orientation="vertical">
        <div className="flex items-center px-3 gap-2 mb-2">
          <img src={profilePhoto} alt="Profile Icon" className="w-8 h-8 rounded-full" />
          <span className="text-sm text-gray-700">
            {user?.name || "Admin"}<br />{user?.mail}
          </span>
        </div>
        <hr className="my-2 border-gray-200" />
        <button
          onClick={onProfile}
          className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 bg-white dark:bg-white"
          role="menuitem"
        >
          <img src={profile} alt="Profile Icon" className="w-4 h-4 mr-2" />
          My Profile
        </button>
        <button
          onClick={onLogout}
          className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 bg-white dark:bg-white"
          role="menuitem"
        >
          <img src={logoutIcon} alt="Logout Icon" className="w-4 h-4 mr-2" />
          Log Out
        </button>
      </div>
    </div>
  );
}

export default UserProfileModel;
