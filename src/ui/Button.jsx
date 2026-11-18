import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { cn } from './cn';

const base =
  'relative inline-flex select-none items-center justify-center gap-1.5 whitespace-nowrap font-medium ' +
  'transition-[background-color,box-shadow,transform,color,border-color] duration-100 ' +
  'disabled:pointer-events-none disabled:opacity-50 active:translate-y-px';

const variants = {
  // Tactile keys: highlight on top, crisp edge below, flattened when pressed.
  primary: 'bg-accent text-on-accent shadow-key-accent hover:brightness-[1.06] active:shadow-none',
  secondary:
    'bg-surface text-ink border border-line-strong shadow-key hover:bg-sunken/60 hover:border-ink-3/40 active:shadow-none active:bg-sunken',
  ghost: 'text-ink-2 hover:text-ink hover:bg-ink/[0.05] active:bg-ink/[0.08]',
  danger: 'bg-surface text-bad border border-bad/30 shadow-key hover:bg-bad/[0.06] active:shadow-none',
  ink: 'bg-ink text-canvas shadow-key hover:bg-ink/90 active:shadow-none',
};

const sizes = {
  sm: 'h-7 px-2.5 text-xs rounded-md',
  md: 'h-8 px-3 text-sm rounded-md',
  lg: 'h-10 px-4 text-base rounded-md',
};

export const Button = forwardRef(function Button(
  { variant = 'secondary', size = 'md', loading = false, icon: Icon, iconRight: IconRight, to, href, className, children, disabled, ...props },
  ref
) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : Icon ? <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden /> : null}
      {children}
      {IconRight ? <IconRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden /> : null}
    </>
  );
  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button ref={ref} type="button" className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
      {content}
    </button>
  );
});

export const IconButton = forwardRef(function IconButton({ icon, label, size = 'md', variant = 'ghost', className, ...props }, ref) {
  const Icon = icon;
  const dim = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';
  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      title={label}
      className={cn(base, variants[variant], 'rounded-md', dim, className)}
      {...props}
    >
      <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
    </button>
  );
});
