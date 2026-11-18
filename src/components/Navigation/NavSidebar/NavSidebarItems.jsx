import React from 'react';
import { DashboardIcon, CallsAnalyticsIcon, AgentsIcon, MarketplaceIcon, RevenueIcon, ReportsIcon } from '../../../assets/sidebarIcons/SidebarIcons';

const allSidebarItems = [
  { to: "/dashboard", icon: <DashboardIcon/>, label: "Dashboard", textSize: "text-[7px] sm:text-[10px]" },
  { to: "/calls", icon: <CallsAnalyticsIcon/>, label: "Calls", textSize: "text-[9px] sm:text-xs" },
  { to: "/agents", icon: <AgentsIcon/>, label: "Agents", textSize: "text-[9px] sm:text-xs" },
  { to: "/marketplace", icon: <MarketplaceIcon/>, label: "Marketplace", textSize: "text-[9px] sm:text-xs" },
  { to: "/revenue", icon: <RevenueIcon/>, label: "Revenue", textSize: "text-[9px] sm:text-xs" },
  { to: "/reports", icon: <ReportsIcon/>, label: "Reports", textSize: "text-[9px] sm:text-xs" },
];

// SidebarItems Component
const SidebarItems = () => allSidebarItems;

export default SidebarItems;
