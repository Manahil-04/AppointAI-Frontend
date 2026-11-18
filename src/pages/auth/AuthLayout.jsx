import { Wordmark } from '../../app/Logo';
import { BRAND } from '../../config/brand';

const POINTS = [
  ['Build', 'Describe the job in plain language, pick the actions your agent can take, and choose how it sounds.'],
  ['Go live', 'Set calling hours and a hand-off number. Agents confirm, rebook and onboard customers by phone.'],
  ['Review', 'Every call is logged with its outcome and summary, so you can see what worked and tune from there.'],
];

export function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen bg-canvas lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Wordmark />
        <div className="flex flex-1 items-center">
          <div className="mx-auto w-full max-w-[360px] py-12">
            <h1 className="text-xl font-semibold tracking-tight text-ink">{title}</h1>
            {subtitle && <p className="mt-1.5 text-sm text-ink-2">{subtitle}</p>}
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-6 text-sm text-ink-3">{footer}</div>}
          </div>
        </div>
        <p className="text-xs text-ink-3">© {new Date().getFullYear()} {BRAND.name}</p>
      </div>

      <aside className="relative hidden overflow-hidden border-l border-line bg-sunken lg:block">
        <div className="grid-dots absolute inset-0 opacity-60" aria-hidden />
        <div className="relative flex h-full flex-col justify-center px-14 py-16">
          <div className="eyebrow mb-4">{BRAND.descriptor}</div>
          <p className="max-w-md text-[28px] font-medium leading-[34px] tracking-tight text-ink">
            Phone agents that handle the calls your team doesn't have time for.
          </p>
          <ol className="mt-12 max-w-md space-y-0 border-t border-line-strong">
            {POINTS.map(([t, b], i) => (
              <li key={t} className="grid grid-cols-[40px_1fr] gap-2 border-b border-line-strong py-4">
                <span className="num pt-0.5 text-xs text-accent-ink">0{i + 1}</span>
                <div>
                  <div className="text-sm font-semibold text-ink">{t}</div>
                  <p className="mt-0.5 text-sm text-ink-2">{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </aside>
    </div>
  );
}
