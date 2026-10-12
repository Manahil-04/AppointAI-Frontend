import { Suspense, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Menu as MenuIcon, Search, X } from 'lucide-react';
import { SidebarContent } from './Sidebar';
import { CommandPalette } from './CommandPalette';
import { Wordmark } from './Logo';
import { titleFor } from './nav';
import { useTheme } from './theme';
import { readPref, writePref } from '../lib/prefs';
import { cn, IconButton, Kbd } from '../ui';
import { PageSkeleton } from './PageSkeleton';

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

export default function AppShell({ children }) {
  const [collapsed, setCollapsed] = useState(() => readPref('sidebar', 'open') === 'collapsed');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdk, setCmdk] = useState(false);
  const { pathname } = useLocation();
  const { resolved } = useTheme();

  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdk((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const toggle = () =>
    setCollapsed((c) => {
      writePref('sidebar', c ? 'open' : 'collapsed');
      return !c;
    });

  const title = titleFor(pathname);

  return (
    <div className="min-h-screen bg-canvas">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-100 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:shadow-pop">
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 hidden border-r border-line bg-canvas transition-[width] duration-200 md:block',
          collapsed ? 'w-16' : 'w-[232px]'
        )}
      >
        <SidebarContent collapsed={collapsed} onToggle={toggle} />
      </aside>

      {/* Mobile sheet */}
      {mobileOpen && (
        <div className="fixed inset-0 z-80 md:hidden">
          <div className="absolute inset-0 animate-fade-in bg-black/35" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[272px] max-w-[85vw] animate-slide-in border-r border-line bg-canvas shadow-pop" role="dialog" aria-modal="true" aria-label="Navigation">
            <div className="absolute right-2 top-3">
              <IconButton icon={X} label="Close menu" onClick={() => setMobileOpen(false)} />
            </div>
            <SidebarContent collapsed={false} onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className={cn('flex min-h-screen flex-col transition-[padding] duration-200', collapsed ? 'md:pl-16' : 'md:pl-[232px]')}>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-line bg-canvas/85 px-4 backdrop-blur-md md:px-6">
          <IconButton icon={MenuIcon} label="Open menu" className="-ml-1.5 md:hidden" onClick={() => setMobileOpen(true)} />
          <div className="md:hidden">
            <Wordmark />
          </div>
          <div className="hidden min-w-0 items-center gap-2 text-sm md:flex">
            <span className="truncate font-medium text-ink">{title}</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCmdk(true)}
              className="flex h-8 items-center gap-2 rounded-md border border-line bg-surface px-2.5 text-sm text-ink-3 shadow-key transition-colors hover:border-line-strong hover:text-ink-2 sm:w-56"
              aria-label="Search"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden flex-1 text-left sm:inline">Search…</span>
              <span className="hidden items-center gap-0.5 sm:flex">
                <Kbd>{isMac ? '⌘' : 'Ctrl'}</Kbd>
                <Kbd>K</Kbd>
              </span>
            </button>
          </div>
        </header>

        <main id="main" className="mx-auto w-full max-w-[1320px] flex-1 px-4 py-6 md:px-6 md:py-8">
          <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
        </main>
      </div>

      <CommandPalette open={cmdk} onClose={() => setCmdk(false)} />
      <ToastContainer position="bottom-right" autoClose={3000} hideProgressBar theme={resolved} closeButton={false} />
    </div>
  );
}
