import React from 'react';
// import { DashBoardIcon, ChatIcon, ChannelsIcon, MeetingsIcon, AppointmentsIcon, TasksIcon } from '../../../assets/sidebarIcons/SidebarIcons';
import { DashboardIcon, CallsAnalyticsIcon, AgentsIcon, MarketplaceIcon, RevenueIcon, ReportsIcon } from '../../../assets/sidebarIcons/SidebarIcons';

const allSidebarItems = [
  { to: "/dashboard", icon: <DashboardIcon/>, label: "Dashboard", permission: "dashboard", textSize: "text-[7px] sm:text-[10px]" },
  { to: "/calls", icon: <CallsAnalyticsIcon/>, label: "Calls", permission: "conversation", textSize: "text-[9px] sm:text-xs" },
  // { to: "/meetings", icon: <MeetingsIcon/>, label: "Meetings", permission: "Meetings", textSize: "text-xs" },
  { to: "/agents", icon: <AgentsIcon/>, label: "Agents", permission: "agents", textSize: "text-[9px] sm:text-xs" },
  { to: "/marketplace", icon: <MarketplaceIcon/>, label: "Marketplace", permission: "marketplace", textSize: "text-[9px] sm:text-xs" },
  // { to: "/appointments", icon: <AppointmentsIcon/>, label: "Appointments", permission: "appointment", textSize: "text-[8px]" },
  { to: "/revenue", icon: <RevenueIcon/>, label: "Revenue", permission: "revenue", textSize: "text-[9px] sm:text-xs" },
  { to: "/reports", icon: <ReportsIcon/>, label: "Reports", permission: "reports", textSize: "text-[9px] sm:text-xs" },
];

// Filter sidebar items based on permissions
const getFilteredSidebarItems = (permissionsObj) => {
  // Show all if user has a special "All" access
  if (Object.keys(permissionsObj).includes("All")) return allSidebarItems;

  return allSidebarItems.filter(item => {
    const key = item.permission.toLowerCase();
    return key in permissionsObj;
  });
};



// SidebarItems Component
const SidebarItems = () => {
  // const user = JSON.parse(localStorage.getItem('user') || '{}');
  // const userPermissions = user?.role?.permissions || {};
  // const sidebarItems = getFilteredSidebarItems(userPermissions);
  return allSidebarItems;
};

export default SidebarItems;
