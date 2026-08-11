import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../../redux/actions/userAction";
import UserProfileModel from "../userProfileModel/UserProfileModel";

const PHUNMED_PRIMARY_COLOR = '#6B46C1';
const PHUNMED_SECONDARY_COLOR = '#B794F4';
const PHUNMED_WHITE = '#FFFFFF';

const SearchIconSVG = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke={PHUNMED_PRIMARY_COLOR}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    ></path>
  </svg>
);

const NotificationIconSVG = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke={PHUNMED_WHITE}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0a3 3 0 11-6 0"
    ></path>
  </svg>
);

function Header() {
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isModelOpen, setisModelOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const avatarRef = useRef();

  const handleLogout = () => {
    navigate("/");
    dispatch(logout());
  };

  const handleMyProfile = () => {
    setisModelOpen(false);
    navigate("/myprofile");
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div
      className="bg-purple-900 max-w-6xl mx-auto mt-4 px-6 py-3 flex items-center justify-between rounded-full shadow-lg border transition-all duration-300 ease-in-out"
      style={{
        // backgroundColor: PHUNMED_PRIMARY_COLOR,
        borderColor: PHUNMED_SECONDARY_COLOR
      }}
    >
      <div className="flex-shrink-0 mr-6">
        <h2 className="text-xl text-gray-200 whitespace-nowrap">
          Hello,{" "}
          <span className="text-white font-semibold">
            {/* {user?.name || "Admin"} */}
            {"Admin"}
          </span>
        </h2>
      </div>

      <div className="relative flex-grow mx-4">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={handleSearch}
          className="w-full p-2 pl-10 rounded-full bg-opacity-30 border border-transparent focus:outline-none focus:ring-2 focus:border-transparent placeholder-gray-900 text-sm dark:placeholder-gray-300"
          style={{
            color: PHUNMED_PRIMARY_COLOR,
            backgroundColor: PHUNMED_WHITE,
            '--tw-ring-color': PHUNMED_SECONDARY_COLOR
          }}
        />
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
          <SearchIconSVG />
        </div>
      </div>

      <div className="flex items-center space-x-4 ml-6 mr-4 flex-shrink-0 relative">
        <div
          className="relative p-2 rounded-full cursor-pointer transition-colors duration-200"
          title="Notifications"
          style={{ backgroundColor: PHUNMED_SECONDARY_COLOR }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = PHUNMED_PRIMARY_COLOR}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = PHUNMED_SECONDARY_COLOR}
        >
          <NotificationIconSVG />
          <span
            className="absolute -top-1 -right-1 text-white text-xs px-1.5 rounded-full border border-white dark:border-gray-800"
            style={{ backgroundColor: PHUNMED_PRIMARY_COLOR }}
          >
            3
          </span>
        </div>

        <button
          ref={avatarRef}
          className="bg-transparent p-0 cursor-pointer"
          onClick={() => setisModelOpen(!isModelOpen)}
        >
          <img
            src={user?.profilephoto || require("../../../assets/profile.svg")}
            alt="Avatar"
            className="w-8 h-8 sm:w-10 sm:h-10 object-cover rounded-full"
          />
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
