import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from './cn';
import { Button, IconButton } from './Button';

function useEscape(open, onClose) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
}

function useFocusReturn(open, panelRef) {
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    const t = setTimeout(() => {
      const el = panelRef.current?.querySelector('[data-autofocus]') || panelRef.current;
      el?.focus({ preventScroll: true });
    }, 0);
    return () => {
      clearTimeout(t);
      prev?.focus?.({ preventScroll: true });
    };
  }, [open, panelRef]);
}

/** Right-hand sheet for record details. */
export function Drawer({ open, onClose, title, subtitle, actions, children, footer, width = 'max-w-[480px]' }) {
  const ref = useRef(null);
  useEscape(open, onClose);
  useFocusReturn(open, ref);
  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-80">
      <div className="absolute inset-0 animate-fade-in bg-black/30 backdrop-blur-[1px]" onClick={onClose} />
      <aside
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : undefined}
        className={cn(
          'absolute inset-y-0 right-0 flex w-full animate-slide-in flex-col border-l border-line bg-surface shadow-pop outline-none',
          width
        )}
      >
        <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
          <div className="min-w-0">
            <h2 className="truncate text-md font-semibold text-ink">{title}</h2>
            {subtitle && <div className="mt-0.5 text-sm text-ink-3">{subtitle}</div>}
          </div>
          <div className="flex items-center gap-1">
            {actions}
            <IconButton icon={X} label="Close" onClick={onClose} />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && <div className="border-t border-line px-5 py-3">{footer}</div>}
      </aside>
    </div>,
    document.body
  );
}

export function Dialog({ open, onClose, title, description, children, footer, size = 'max-w-md' }) {
  const ref = useRef(null);
  useEscape(open, onClose);
  useFocusReturn(open, ref);
  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-90 flex items-start justify-center p-4 pt-[12vh]">
      <div className="absolute inset-0 animate-fade-in bg-black/35 backdrop-blur-[1px]" onClick={onClose} />
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn('relative w-full animate-pop-in rounded-lg border border-line bg-raised shadow-pop outline-none', size)}
      >
        {title && (
          <div className="px-5 pt-5">
            <h2 className="text-md font-semibold text-ink">{title}</h2>
            {description && <p className="mt-1 text-sm text-ink-2">{description}</p>}
          </div>
        )}
        {children && <div className="px-5 py-4">{children}</div>}
        {footer && <div className="flex justify-end gap-2 border-t border-line bg-sunken/50 px-5 py-3">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}

/** Small anchored dropdown menu. `items`: { label, icon, onClick, danger } | 'divider'. */
export function Menu({ trigger, items, align = 'right', side = 'bottom', className }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => !wrap.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDoc);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={wrap} className={cn('relative', className)}>
      {trigger({ open, toggle: () => setOpen((o) => !o) })}
      {open && (
        <div
          role="menu"
          className={cn(
            'absolute z-70 min-w-[184px] animate-pop-in rounded-lg border border-line bg-raised p-1 shadow-pop',
            align === 'right' ? 'right-0' : 'left-0',
            side === 'top' ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
          )}
        >
          {items.map((it, i) =>
            it === 'divider' ? (
              <div key={i} className="my-1 h-px bg-line" />
            ) : it.header ? (
              <div key={i} className="px-2 pb-1.5 pt-1">
                {it.header}
              </div>
            ) : (
              <button
                key={i}
                role="menuitem"
                type="button"
                onClick={() => {
                  setOpen(false);
                  it.onClick?.();
                }}
                className={cn(
                  'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors',
                  it.danger ? 'text-bad hover:bg-bad/10' : 'text-ink hover:bg-ink/[0.05]'
                )}
              >
                {it.icon && <it.icon className="h-3.5 w-3.5 text-current opacity-70" aria-hidden />}
                {it.label}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}

export function ConfirmDialog({ open, onClose, onConfirm, title, description, confirmLabel = 'Confirm', danger, loading, children }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      description={description}
      footer={
        <>
          <ButtonLike onClick={onClose}>Cancel</ButtonLike>
          <ButtonLike primary danger={danger} onClick={onConfirm} loading={loading} autoFocus>
            {confirmLabel}
          </ButtonLike>
        </>
      }
    >
      {children}
    </Dialog>
  );
}

function ButtonLike({ primary, danger, ...props }) {
  return <Button variant={danger ? 'danger' : primary ? 'primary' : 'secondary'} {...props} />;
}
