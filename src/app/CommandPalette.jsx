import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { Bot, CornerDownLeft, Moon, Plus, Search, Sun } from 'lucide-react';
import { ALL_PAGES } from './nav';
import { useTheme } from './theme';
import { agentsResource } from '../api/store';
import { cn, Kbd } from '../ui';

export function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const { resolved, setPref } = useTheme();
  const agentsData = useSyncExternalStore(agentsResource.subscribe, agentsResource.get).data;
  const [q, setQ] = useState('');
  const [idx, setIdx] = useState(0);
  const input = useRef(null);
  const list = useRef(null);

  useEffect(() => {
    if (open) {
      setQ('');
      setIdx(0);
      agentsResource.load().catch(() => {});
      setTimeout(() => input.current?.focus(), 0);
    }
  }, [open]);

  const items = useMemo(() => {
    const all = [
      { id: 'new-agent', label: 'Create agent', hint: 'Action', icon: Plus, run: () => navigate('/agents/new') },
      ...ALL_PAGES.map((p) => ({ id: p.to, label: p.label, hint: 'Go to', icon: p.icon, run: () => navigate(p.to) })),
      ...(agentsData || []).map((a) => ({ id: a._id, label: a.name, hint: 'Agent', icon: Bot, run: () => navigate(`/agents/${a._id}`) })),
      {
        id: 'theme',
        label: resolved === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
        hint: 'Action',
        icon: resolved === 'dark' ? Sun : Moon,
        run: () => setPref(resolved === 'dark' ? 'light' : 'dark'),
      },
    ];
    const needle = q.trim().toLowerCase();
    return needle ? all.filter((i) => i.label.toLowerCase().includes(needle)) : all;
  }, [q, agentsData, navigate, resolved, setPref]);

  useEffect(() => setIdx(0), [q]);
  useEffect(() => {
    list.current?.querySelector(`[data-idx="${idx}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [idx]);

  if (!open) return null;

  const onKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIdx((i) => Math.min(items.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIdx((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' && items[idx]) {
      e.preventDefault();
      items[idx].run();
      onClose();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-100 flex items-start justify-center p-4 pt-[14vh]">
      <div className="absolute inset-0 animate-fade-in bg-black/35" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label="Command menu" className="relative w-full max-w-lg animate-pop-in overflow-hidden rounded-lg border border-line bg-raised shadow-pop">
        <div className="flex items-center gap-2 border-b border-line px-3">
          <Search className="h-4 w-4 text-ink-3" />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
            placeholder="Jump to a page or agent…"
            className="h-11 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-3 focus:outline-none"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-activedescendant={items[idx] ? `cmdk-${idx}` : undefined}
          />
          <Kbd>Esc</Kbd>
        </div>
        <ul ref={list} id="cmdk-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-1.5">
          {items.length === 0 && <li className="px-3 py-6 text-center text-sm text-ink-3">No matches</li>}
          {items.map((it, i) => (
            <li
              key={it.id}
              id={`cmdk-${i}`}
              data-idx={i}
              role="option"
              aria-selected={i === idx}
              onMouseMove={() => setIdx(i)}
              onClick={() => {
                it.run();
                onClose();
              }}
              className={cn('flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm', i === idx ? 'bg-ink/[0.06] text-ink' : 'text-ink-2')}
            >
              <it.icon className="h-4 w-4 text-ink-3" strokeWidth={1.75} />
              <span className="flex-1 truncate">{it.label}</span>
              <span className="text-2xs text-ink-3">{it.hint}</span>
              {i === idx && <CornerDownLeft className="h-3.5 w-3.5 text-ink-3" />}
            </li>
          ))}
        </ul>
      </div>
    </div>,
    document.body
  );
}
