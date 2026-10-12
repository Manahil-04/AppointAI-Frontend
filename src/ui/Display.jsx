import { useLayoutEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, ArrowDownRight, ArrowUpRight, RotateCw } from 'lucide-react';
import { cn } from './cn';
import { Button } from './Button';

const tones = {
  neutral: 'text-ink-2 bg-ink/[0.05] border-line',
  accent: 'text-accent-ink bg-accent/10 border-accent/25',
  ok: 'text-ok bg-ok/10 border-ok/20',
  warn: 'text-warn bg-warn/10 border-warn/25',
  bad: 'text-bad bg-bad/10 border-bad/20',
  info: 'text-info bg-info/10 border-info/20',
};

const dotTones = {
  neutral: 'bg-ink-3',
  accent: 'bg-accent',
  ok: 'bg-ok',
  warn: 'bg-warn',
  bad: 'bg-bad',
  info: 'bg-info',
};

export function Badge({ tone = 'neutral', children, className, dot }) {
  return (
    <span
      className={cn(
        'inline-flex h-5 items-center gap-1.5 whitespace-nowrap rounded-[4px] border px-1.5 text-2xs font-medium',
        tones[tone],
        className
      )}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', dotTones[tone])} />}
      {children}
    </span>
  );
}

/** A status dot; `live` adds the pulsing ring used for on-air state. */
export function StatusDot({ tone = 'neutral', live, className }) {
  return (
    <span
      aria-hidden
      className={cn('inline-block h-2 w-2 shrink-0 rounded-full', dotTones[tone], live && 'animate-pulse-ring', className)}
    />
  );
}

export function Kbd({ children }) {
  return (
    <kbd className="inline-flex h-5 min-w-[20px] items-center justify-center rounded border border-line-strong bg-surface px-1 font-mono text-[10.5px] text-ink-3 shadow-[0_1px_0_rgb(var(--line-strong))]">
      {children}
    </kbd>
  );
}

export function PageHeader({ title, description, actions, eyebrow, children }) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow && <div className="eyebrow mb-1.5">{eyebrow}</div>}
        <h1 className="text-lg font-semibold tracking-tight text-ink sm:text-[22px] sm:leading-7">{title}</h1>
        {description && <p className="mt-1 max-w-2xl text-sm text-ink-2">{description}</p>}
        {children}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

/** Hairline panel: a titled region, not a floating card. */
export function Panel({ title, description, actions, children, className, bodyClassName, flush }) {
  return (
    <section className={cn('rounded-lg border border-line bg-surface shadow-panel', className)}>
      {(title || actions) && (
        <div className="flex min-h-[44px] items-center justify-between gap-3 border-b border-line px-4 py-2.5">
          <div className="min-w-0">
            {title && <h2 className="text-sm font-semibold text-ink">{title}</h2>}
            {description && <p className="text-xs text-ink-3">{description}</p>}
          </div>
          {actions && <div className="flex shrink-0 items-center gap-1.5">{actions}</div>}
        </div>
      )}
      <div className={cn(!flush && 'p-4', bodyClassName)}>{children}</div>
    </section>
  );
}

/** Metric readout: mono numeral, label, optional delta and spark. */
export function Readout({ label, value, sub, delta, invertDelta, spark, loading, className }) {
  const up = typeof delta === 'number' && delta > 0;
  const good = invertDelta ? !up : up;
  return (
    <div className={cn('min-w-0 px-4 py-3.5', className)}>
      <div className="eyebrow truncate">{label}</div>
      {loading ? (
        <div className="skeleton mt-2 h-7 w-20" />
      ) : (
        <div className="mt-1.5 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="num truncate text-[26px] font-medium leading-8 tracking-tight text-ink">{value}</div>
            <div className="mt-0.5 flex items-center gap-2 text-xs text-ink-3">
              {typeof delta === 'number' && Number.isFinite(delta) && (
                <span className={cn('num inline-flex items-center', delta === 0 ? 'text-ink-3' : good ? 'text-ok' : 'text-bad')}>
                  {delta !== 0 && (up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />)}
                  {Math.abs(delta * 100).toFixed(0)}%
                </span>
              )}
              {sub && <span className="truncate">{sub}</span>}
            </div>
          </div>
          {spark && <div className="hidden sm:block">{spark}</div>}
        </div>
      )}
    </div>
  );
}

/** Horizontal strip of readouts separated by hairlines. */
export function ReadoutRow({ children, className }) {
  return (
    <div
      className={cn(
        'grid grid-cols-2 divide-line overflow-hidden rounded-lg border border-line bg-surface shadow-panel lg:grid-cols-4',
        '[&>*]:border-line [&>*:nth-child(odd)]:border-r lg:[&>*]:border-r lg:[&>*:last-child]:border-r-0 [&>*:nth-child(-n+2)]:border-b lg:[&>*:nth-child(-n+2)]:border-b-0',
        className
      )}
    >
      {children}
    </div>
  );
}

export function Skeleton({ className }) {
  return <div className={cn('skeleton', className)} />;
}

export function EmptyState({ icon: Icon, title, description, action, className, compact }) {
  return (
    <div className={cn('flex flex-col items-center justify-center text-center', compact ? 'px-4 py-8' : 'px-6 py-14', className)}>
      {Icon && (
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-sunken text-ink-3">
          <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
        </div>
      )}
      <h3 className="text-sm font-semibold text-ink">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-ink-3">{description}</p>}
      {action && <div className="mt-4 flex flex-wrap justify-center gap-2">{action}</div>}
    </div>
  );
}

export function ErrorState({ error, onRetry, title = "Couldn't load this", compact }) {
  return (
    <div className={cn('flex flex-col items-center justify-center text-center', compact ? 'px-4 py-8' : 'px-6 py-14')}>
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-bad/20 bg-bad/10 text-bad">
        <AlertTriangle className="h-[18px] w-[18px]" strokeWidth={1.75} />
      </div>
      <h3 className="text-sm font-semibold text-ink">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-ink-3">{error?.message || 'Something went wrong.'}</p>
      {onRetry && (
        <Button className="mt-4" icon={RotateCw} onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}

/**
 * Underline tabs with a sliding indicator. If `param` is given, the active tab
 * is synced to that URL search param so tabs are linkable.
 */
export function Tabs({ tabs, value, onChange, param, className }) {
  const [params, setParams] = useSearchParams();
  const active = param ? params.get(param) || tabs[0].value : value;
  const select = (v) => {
    if (param) {
      const next = new URLSearchParams(params);
      next.set(param, v);
      setParams(next, { replace: true });
    }
    onChange?.(v);
  };
  const refs = useRef({});
  const [bar, setBar] = useState({ left: 0, width: 0 });
  useLayoutEffect(() => {
    const el = refs.current[active];
    if (el) setBar({ left: el.offsetLeft, width: el.offsetWidth });
  }, [active, tabs]);

  return (
    <div className={cn('relative -mx-1 overflow-x-auto', className)}>
      <div role="tablist" className="relative flex gap-1 border-b border-line px-1">
        {tabs.map((t) => (
          <button
            key={t.value}
            ref={(el) => (refs.current[t.value] = el)}
            role="tab"
            type="button"
            aria-selected={active === t.value}
            onClick={() => select(t.value)}
            className={cn(
              'relative flex h-9 shrink-0 items-center gap-1.5 rounded-t px-2.5 text-sm font-medium transition-colors',
              active === t.value ? 'text-ink' : 'text-ink-3 hover:text-ink'
            )}
          >
            {t.icon && <t.icon className="h-3.5 w-3.5" aria-hidden />}
            {t.label}
            {t.badge !== undefined && t.badge !== null && (
              <span className="num rounded bg-ink/[0.06] px-1 text-2xs text-ink-3">{t.badge}</span>
            )}
          </button>
        ))}
        <span
          aria-hidden
          className="absolute -bottom-px h-[2px] rounded-full bg-accent transition-[left,width] duration-200"
          style={{ left: bar.left, width: bar.width }}
        />
      </div>
    </div>
  );
}

export function TextLink({ to, children, className }) {
  return (
    <Link to={to} className={cn('font-medium text-ink underline decoration-line-strong underline-offset-[3px] hover:decoration-accent', className)}>
      {children}
    </Link>
  );
}

/** Label/value list used in drawers and side panels. */
export function DefinitionList({ items }) {
  return (
    <dl className="divide-y divide-line">
      {items.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[120px_1fr] gap-4 py-2.5 text-sm">
          <dt className="text-ink-3">{k}</dt>
          <dd className="min-w-0 break-words text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
