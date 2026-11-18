import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ChevronsUpDown, LogOut, Monitor, Moon, PanelLeftClose, PanelLeftOpen, Settings, Sun } from 'lucide-react';
import { NAV, NAV_FOOTER } from './nav';
import { Wordmark } from './Logo';
import { useTheme } from './theme';
import { useAgents, resetResources } from '../api/store';
import { logout } from '../redux/actions/userAction';
import { cn, Menu, StatusDot } from '../ui';

function Item({ to, label, icon, collapsed, onNavigate }) {
  const Icon = icon;
  return (
    <NavLink
      to={to}
      onClick={onNavigate}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        cn(
          'group relative flex h-8 items-center gap-2.5 rounded-md px-2 text-sm transition-colors',
          isActive ? 'bg-surface font-medium text-ink shadow-key' : 'text-ink-2 hover:bg-ink/[0.04] hover:text-ink',
          collapsed && 'justify-center px-0'
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && <span className="absolute -left-3 top-1.5 h-5 w-[3px] rounded-r bg-accent" aria-hidden />}
          <Icon className={cn('h-4 w-4 shrink-0', isActive ? 'text-ink' : 'text-ink-3 group-hover:text-ink-2')} strokeWidth={1.75} />
          {!collapsed && <span className="truncate">{label}</span>}
        </>
      )}
    </NavLink>
  );
}

/** Live/paused agent counts — the shell's "on air" indicator. */
function StatusRail({ collapsed }) {
  const { data: agents, loading, error } = useAgents();
  if (error) return null;
  const live = agents?.filter((a) => a.status === 'live').length ?? 0;
  const paused = agents?.filter((a) => a.status === 'paused').length ?? 0;
  if (collapsed) {
    return (
      <Link to="/agents" title={`${live} live agents`} className="mx-auto flex h-8 w-8 items-center justify-center rounded-md hover:bg-ink/[0.04]">
        <StatusDot tone={live ? 'accent' : 'neutral'} live={live > 0} />
      </Link>
    );
  }
  return (
    <Link to="/agents" className="block rounded-md border border-line bg-surface/60 px-2.5 py-2 transition-colors hover:border-line-strong">
      <div className="eyebrow mb-1.5">Agents</div>
      {loading ? (
        <div className="skeleton h-4 w-24" />
      ) : (
        <div className="flex items-center gap-3 text-xs text-ink-2">
          <span className="flex items-center gap-1.5">
            <StatusDot tone={live ? 'accent' : 'neutral'} live={live > 0} />
            <span className="num text-ink">{live}</span> live
          </span>
          <span className="flex items-center gap-1.5">
            <StatusDot tone={paused ? 'warn' : 'neutral'} />
            <span className="num text-ink">{paused}</span> paused
          </span>
        </div>
      )}
    </Link>
  );
}

function AccountMenu({ collapsed }) {
  const user = useSelector((s) => s.user.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pref, setPref } = useTheme();
  const name = user?.name || user?.email || 'Account';
  const initials = (user?.name || user?.email || '?')
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join('');

  const themeItem = (value, label, icon) => ({
    label: (
      <span className="flex w-full items-center justify-between">
        {label}
        {pref === value && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
      </span>
    ),
    icon,
    onClick: () => setPref(value),
  });

  return (
    <Menu
      side="top"
      align="left"
      className="w-full"
      trigger={({ toggle, open }) => (
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          className={cn(
            'flex w-full items-center gap-2.5 rounded-md p-1.5 text-left transition-colors hover:bg-ink/[0.04]',
            open && 'bg-ink/[0.04]',
            collapsed && 'justify-center'
          )}
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line-strong bg-sunken text-2xs font-semibold text-ink-2">
            {initials || '?'}
          </span>
          {!collapsed && (
            <>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-ink">{name}</span>
                {user?.email && user?.name && <span className="block truncate text-2xs text-ink-3">{user.email}</span>}
              </span>
              <ChevronsUpDown className="h-3.5 w-3.5 text-ink-3" />
            </>
          )}
        </button>
      )}
      items={[
        { header: <div className="eyebrow">Theme</div> },
        themeItem('system', 'System', Monitor),
        themeItem('light', 'Light', Sun),
        themeItem('dark', 'Dark', Moon),
        'divider',
        { label: 'Settings', icon: Settings, onClick: () => navigate('/settings') },
        {
          label: 'Sign out',
          icon: LogOut,
          danger: true,
          onClick: () => {
            dispatch(logout());
            resetResources();
            navigate('/login');
          },
        },
      ]}
    />
  );
}

export function SidebarContent({ collapsed, onToggle, onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <div className={cn('flex h-14 items-center px-4', collapsed ? 'justify-center px-0' : 'justify-between')}>
        <Link to="/overview" onClick={onNavigate} className="rounded-md">
          <Wordmark collapsed={collapsed} />
        </Link>
        {onToggle && !collapsed && (
          <button
            type="button"
            onClick={onToggle}
            className="hidden h-7 w-7 items-center justify-center rounded-md text-ink-3 hover:bg-ink/[0.05] hover:text-ink md:flex"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose className="h-4 w-4" strokeWidth={1.75} />
          </button>
        )}
      </div>

      <nav className={cn('flex-1 space-y-5 overflow-y-auto pb-4 pt-2', collapsed ? 'px-2' : 'px-3')} aria-label="Main">
        {NAV.map((g) => (
          <div key={g.group}>
            {!collapsed ? <div className="eyebrow mb-1.5 px-2">{g.group}</div> : <div className="mx-auto mb-2 h-px w-5 bg-line" />}
            <div className="space-y-0.5">
              {g.items.map((it) => (
                <Item key={it.to} {...it} collapsed={collapsed} onNavigate={onNavigate} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className={cn('space-y-2 border-t border-line py-3', collapsed ? 'px-2' : 'px-3')}>
        <StatusRail collapsed={collapsed} />
        <div className="space-y-0.5">
          {NAV_FOOTER.map((it) => (
            <Item key={it.to} {...it} collapsed={collapsed} onNavigate={onNavigate} />
          ))}
        </div>
        {collapsed && onToggle && (
          <button
            type="button"
            onClick={onToggle}
            className="mx-auto hidden h-8 w-8 items-center justify-center rounded-md text-ink-3 hover:bg-ink/[0.05] hover:text-ink md:flex"
            aria-label="Expand sidebar"
          >
            <PanelLeftOpen className="h-4 w-4" strokeWidth={1.75} />
          </button>
        )}
        <AccountMenu collapsed={collapsed} />
      </div>
    </div>
  );
}
