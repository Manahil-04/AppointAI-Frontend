import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { CheckCircle2, Inbox } from 'lucide-react';
import { assistanceApi } from '../../api';
import { useAsync } from '../../lib/useAsync';
import { fmtDate } from '../../lib/metrics';
import { Badge, Button, EmptyState, ErrorState, Field, Input, PageHeader, Panel, Segmented, Select, Skeleton, Textarea } from '../../ui';

const KINDS = [
  { value: 'setup', label: 'Agent setup' },
  { value: 'integration', label: 'Integration' },
  { value: 'other', label: 'Something else' },
];

const STATUS = {
  received: { label: 'Received', tone: 'neutral' },
  in_review: { label: 'In review', tone: 'info' },
  scheduled: { label: 'Scheduled', tone: 'accent' },
  closed: { label: 'Closed', tone: 'ok' },
};

const OFFER = [
  ['Design', 'We map your call flows and write agent instructions with you.'],
  ['Connect', 'We integrate calendars, CRMs and phone numbers you already use.'],
  ['Launch', 'We test with real scenarios, go live, and tune from early calls.'],
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Assistance() {
  const user = useSelector((s) => s.user.user);
  const [params] = useSearchParams();
  const initialKind = KINDS.some((k) => k.value === params.get('kind')) ? params.get('kind') : 'setup';
  const blank = () => ({
    kind: initialKind,
    company: '',
    contactName: user?.name || '',
    contactEmail: user?.email || '',
    contactPhone: user?.phone || '',
    useCase: '',
    monthlyVolume: '',
    systems: '',
    details: '',
  });
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const history = useAsync(() => assistanceApi.list(), []);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.company.trim()) errs.company = 'Tell us your company name.';
    if (!EMAIL.test(form.contactEmail)) errs.contactEmail = 'Enter a valid email address.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSending(true);
    try {
      const created = await assistanceApi.create(form);
      history.setData([created, ...(history.data || [])]);
      setSent(true);
      toast.success('Request sent');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Managed setup"
        description="Prefer not to build it yourself? Our team can design, connect and launch your agents for you."
      />

      <div className="mb-6 grid overflow-hidden rounded-lg border border-line bg-surface shadow-panel md:grid-cols-3 md:divide-x md:divide-line">
        {OFFER.map(([t, b], i) => (
          <div key={t} className="border-b border-line p-4 last:border-b-0 md:border-b-0">
            <div className="num mb-2 text-xs text-accent-ink">0{i + 1}</div>
            <div className="text-sm font-semibold text-ink">{t}</div>
            <p className="mt-1 text-sm text-ink-3">{b}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <Panel title="Request help">
          {sent ? (
            <div className="flex flex-col items-center py-10 text-center">
              <CheckCircle2 className="mb-3 h-8 w-8 text-ok" strokeWidth={1.5} />
              <h3 className="text-md font-semibold">Request received</h3>
              <p className="mt-1 max-w-sm text-sm text-ink-3">
                We'll reply to <span className="text-ink">{form.contactEmail}</span> to schedule a call. You can track it on the right.
              </p>
              <Button
                className="mt-5"
                onClick={() => {
                  setForm(blank());
                  setSent(false);
                }}
              >
                Send another request
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5" noValidate>
              <Field label="What do you need help with?">
                <Segmented label="Request type" value={form.kind} onChange={(kind) => setForm((f) => ({ ...f, kind }))} options={KINDS} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Company" required error={errors.company}>
                  {({ id, invalid }) => <Input id={id} aria-invalid={invalid} value={form.company} onChange={set('company')} autoComplete="organization" />}
                </Field>
                <Field label="Your name">
                  {({ id }) => <Input id={id} value={form.contactName} onChange={set('contactName')} autoComplete="name" />}
                </Field>
                <Field label="Email" required error={errors.contactEmail}>
                  {({ id, invalid }) => <Input id={id} type="email" aria-invalid={invalid} value={form.contactEmail} onChange={set('contactEmail')} autoComplete="email" />}
                </Field>
                <Field label="Phone">
                  {({ id }) => <Input id={id} type="tel" value={form.contactPhone} onChange={set('contactPhone')} autoComplete="tel" />}
                </Field>
                <Field label="What should the agent do?">
                  {({ id }) => <Input id={id} value={form.useCase} onChange={set('useCase')} placeholder="e.g. Confirm next-day bookings" />}
                </Field>
                <Field label="Expected calls per month">
                  {({ id }) => (
                    <Select id={id} value={form.monthlyVolume} onChange={set('monthlyVolume')}>
                      <option value="">Not sure</option>
                      <option value="<500">Under 500</option>
                      <option value="500-2000">500 – 2,000</option>
                      <option value="2000-10000">2,000 – 10,000</option>
                      <option value="10000+">10,000+</option>
                    </Select>
                  )}
                </Field>
              </div>
              <Field label="Systems to connect" hint="Calendars, CRMs, booking or practice software, phone provider…">
                {({ id }) => <Input id={id} value={form.systems} onChange={set('systems')} />}
              </Field>
              <Field label="Anything else?">
                {({ id }) => <Textarea id={id} rows={4} value={form.details} onChange={set('details')} />}
              </Field>
              <div className="flex justify-end border-t border-line pt-4">
                <Button type="submit" variant="primary" loading={sending}>
                  Send request
                </Button>
              </div>
            </form>
          )}
        </Panel>

        <Panel title="Your requests" flush>
          {history.error ? (
            <ErrorState compact error={history.error} onRetry={history.reload} />
          ) : history.loading ? (
            <div className="space-y-3 p-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : !history.data?.length ? (
            <EmptyState compact icon={Inbox} title="No requests yet" description="Requests you send appear here with their status." />
          ) : (
            <ul className="divide-y divide-line">
              {history.data.map((r) => (
                <li key={r._id} className="px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-medium text-ink">{r.useCase || KINDS.find((k) => k.value === r.kind)?.label}</span>
                    <Badge tone={STATUS[r.status]?.tone}>{STATUS[r.status]?.label || r.status}</Badge>
                  </div>
                  <div className="mt-0.5 text-xs text-ink-3">
                    {r.company} · {fmtDate(r.createdAt)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}
