import { BRAND } from '../config/brand';
import { cn } from '../ui/cn';

/** Neutral mark: four signal bars. Independent of the (unconfirmed) brand name. */
export function Mark({ className }) {
  return (
    <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-ink shadow-key', className)} aria-hidden>
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
        <rect x="1.5" y="6" width="2" height="4" rx="1" fill="rgb(var(--accent))" />
        <rect x="5.5" y="2.5" width="2" height="11" rx="1" fill="rgb(var(--accent))" />
        <rect x="9.5" y="4.5" width="2" height="7" rx="1" fill="rgb(var(--accent))" />
        <rect x="13" y="6.75" width="2" height="2.5" rx="1" fill="rgb(var(--accent))" />
      </svg>
    </span>
  );
}

export function Wordmark({ collapsed }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <Mark />
      {!collapsed && <span className="truncate text-[15px] font-semibold tracking-tight text-ink">{BRAND.name}</span>}
    </span>
  );
}
