import {
  Activity,
  BarChart3,
  Bot,
  LayoutGrid,
  LifeBuoy,
  Phone,
  Plug,
  Settings,
} from 'lucide-react';

export const NAV = [
  {
    group: 'Operate',
    items: [
      { to: '/overview', label: 'Overview', icon: Activity },
      { to: '/calls', label: 'Calls', icon: Phone },
      { to: '/analytics', label: 'Analytics', icon: BarChart3 },
    ],
  },
  {
    group: 'Build',
    items: [
      { to: '/agents', label: 'Agents', icon: Bot },
      { to: '/templates', label: 'Templates', icon: LayoutGrid },
      { to: '/integrations', label: 'Integrations', icon: Plug },
    ],
  },
];

export const NAV_FOOTER = [
  { to: '/assistance', label: 'Managed setup', icon: LifeBuoy },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export const ALL_PAGES = [...NAV.flatMap((g) => g.items), ...NAV_FOOTER];

export const titleFor = (pathname) => {
  const hit = ALL_PAGES.find((p) => pathname === p.to || pathname.startsWith(p.to + '/'));
  return hit?.label || '';
};
