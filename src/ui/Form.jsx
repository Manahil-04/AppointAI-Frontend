import { forwardRef, useId, useState } from 'react';
import { ChevronDown, Eye, EyeOff } from 'lucide-react';
import { cn } from './cn';

const control =
  'w-full rounded-md border border-line-strong bg-surface text-ink placeholder:text-ink-3 ' +
  'shadow-[inset_0_1px_1px_rgb(var(--shadow)/0.04)] transition-[border-color,box-shadow] ' +
  'hover:border-ink-3/50 focus:outline-none focus:border-accent focus:ring-[3px] focus:ring-accent/15 ' +
  'disabled:cursor-not-allowed disabled:bg-sunken disabled:text-ink-3 aria-[invalid=true]:border-bad';

export const Input = forwardRef(function Input({ className, size = 'md', ...props }, ref) {
  return <input ref={ref} className={cn(control, size === 'sm' ? 'h-7 px-2 text-xs' : 'h-8 px-2.5 text-sm', className)} {...props} />;
});

export const PasswordInput = forwardRef(function PasswordInput({ className, ...props }, ref) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input ref={ref} type={show ? 'text' : 'password'} className={cn('pr-9', className)} {...props} />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        className="absolute inset-y-0 right-0 flex w-8 items-center justify-center text-ink-3 hover:text-ink"
        aria-label={show ? 'Hide password' : 'Show password'}
      >
        {show ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
});

export const Textarea = forwardRef(function Textarea({ className, mono, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(control, 'min-h-[84px] resize-y px-2.5 py-2 text-sm leading-relaxed', mono && 'font-mono text-[12.5px]', className)}
      {...props}
    />
  );
});

export const Select = forwardRef(function Select({ className, children, size = 'md', ...props }, ref) {
  return (
    <div className="relative">
      <select
        ref={ref}
        className={cn(control, 'appearance-none pr-8', size === 'sm' ? 'h-7 pl-2 text-xs' : 'h-8 pl-2.5 text-sm', className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-3" aria-hidden />
    </div>
  );
});

/** Label + control + hint/error. `inline` lays label in a left column (settings-style). */
export function Field({ label, hint, error, required, inline, children, className, htmlFor }) {
  const auto = useId();
  const id = htmlFor || auto;
  const body = (
    <div className="min-w-0 flex-1">
      {typeof children === 'function' ? children({ id, invalid: !!error }) : children}
      {error ? (
        <p className="mt-1.5 text-xs text-bad" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-ink-3">{hint}</p>
      ) : null}
    </div>
  );
  if (inline) {
    return (
      <div className={cn('grid gap-2 py-4 sm:grid-cols-[220px_1fr] sm:gap-8', className)}>
        <label htmlFor={id} className="pt-1.5 text-sm font-medium text-ink">
          {label}
          {required && <span className="ml-0.5 text-accent-ink">*</span>}
        </label>
        {body}
      </div>
    );
  }
  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <label htmlFor={id} className="block text-xs font-medium text-ink-2">
          {label}
          {required && <span className="ml-0.5 text-accent-ink">*</span>}
        </label>
      )}
      {body}
    </div>
  );
}

export function Switch({ checked, onChange, label, disabled, size = 'md', id }) {
  const w = size === 'sm' ? 'h-4 w-7' : 'h-5 w-9';
  const k = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4';
  const shift = size === 'sm' ? 'translate-x-3' : 'translate-x-4';
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={!!checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex shrink-0 items-center rounded-full border transition-colors disabled:opacity-50',
        w,
        checked ? 'border-accent bg-accent' : 'border-line-strong bg-sunken'
      )}
    >
      <span
        className={cn(
          'ml-[1px] rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.25)] transition-transform duration-150',
          k,
          checked && shift
        )}
      />
    </button>
  );
}

export function Checkbox({ checked, onChange, label, description, disabled }) {
  return (
    <label className={cn('group flex cursor-pointer items-start gap-2.5', disabled && 'cursor-not-allowed opacity-60')}>
      <input
        type="checkbox"
        className="peer sr-only"
        checked={!!checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span
        aria-hidden
        className={cn(
          'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors',
          'peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-canvas',
          checked ? 'border-accent bg-accent text-on-accent' : 'border-line-strong bg-surface group-hover:border-ink-3'
        )}
      >
        {checked && (
          <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M2.5 6.5l2.2 2.2L9.5 3.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <span className="min-w-0">
        <span className="block text-sm text-ink">{label}</span>
        {description && <span className="mt-0.5 block text-xs text-ink-3">{description}</span>}
      </span>
    </label>
  );
}

/** Pill-free segmented control — a recessed track with a raised thumb. */
export function Segmented({ value, onChange, options, size = 'md', label }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-md border border-line bg-sunken p-0.5">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-[5px] font-medium transition-[background-color,color,box-shadow]',
              size === 'sm' ? 'h-6 px-2 text-xs' : 'h-7 px-2.5 text-sm',
              active ? 'bg-surface text-ink shadow-key' : 'text-ink-3 hover:text-ink'
            )}
          >
            {o.icon && <o.icon className="h-3.5 w-3.5" aria-hidden />}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
