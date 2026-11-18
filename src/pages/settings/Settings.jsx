import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { KeyRound, Monitor, Moon, Sun, Users } from 'lucide-react';
import { usersApi } from '../../api';
import { fetchCurrentUser } from '../../redux/actions/userAction';
import { useTheme } from '../../app/theme';
import { Button, cn, EmptyState, Field, Input, PageHeader, Panel, Skeleton, Tabs } from '../../ui';

const TABS = [
  { value: 'profile', label: 'Profile' },
  { value: 'security', label: 'Security' },
  { value: 'appearance', label: 'Appearance' },
  { value: 'team', label: 'Team' },
];

const ADDRESS = [
  ['street1', 'Street'],
  ['city', 'City'],
  ['state', 'State / region'],
  ['zipcode', 'Postal code'],
  ['country', 'Country'],
];

const fromUser = (u) => ({
  name: u?.name || '',
  phone: u?.phone || '',
  address: Object.fromEntries(ADDRESS.map(([k]) => [k, u?.address?.[k] || ''])),
});

function Profile() {
  const user = useSelector((s) => s.user.user);
  const dispatch = useDispatch();
  const [form, setForm] = useState(() => fromUser(user));
  const [saving, setSaving] = useState(false);

  useEffect(() => setForm(fromUser(user)), [user]);

  if (!user) {
    return (
      <Panel>
        <div className="space-y-4">
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-2/3" />
        </div>
      </Panel>
    );
  }

  const dirty = JSON.stringify(form) !== JSON.stringify(fromUser(user));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await usersApi.update(user._id, { name: form.name.trim(), phone: form.phone.trim(), address: { ...(user.address || {}), ...form.address } });
      // Re-read through /me so only the safe profile projection lands in the store.
      await dispatch(fetchCurrentUser());
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save}>
      <Panel flush>
        <div className="divide-y divide-line px-4">
          <Field inline label="Email" hint="Used to sign in. Contact support to change it.">
            {({ id }) => <Input id={id} value={user.email || ''} disabled />}
          </Field>
          <Field inline label="Full name">
            {({ id }) => <Input id={id} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />}
          </Field>
          <Field inline label="Phone">
            {({ id }) => <Input id={id} type="tel" className="num" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" />}
          </Field>
          <Field inline label="Business address">
            <div className="grid gap-2 sm:grid-cols-2">
              {ADDRESS.map(([k, label]) => (
                <Input
                  key={k}
                  aria-label={label}
                  placeholder={label}
                  className={k === 'street1' ? 'sm:col-span-2' : ''}
                  value={form.address[k]}
                  onChange={(e) => setForm({ ...form, address: { ...form.address, [k]: e.target.value } })}
                />
              ))}
            </div>
          </Field>
        </div>
        <div className="flex justify-end gap-2 border-t border-line bg-sunken/40 px-4 py-3">
          {dirty && (
            <Button variant="ghost" onClick={() => setForm(fromUser(user))}>
              Discard
            </Button>
          )}
          <Button type="submit" variant="primary" disabled={!dirty} loading={saving}>
            Save profile
          </Button>
        </div>
      </Panel>
    </form>
  );
}

function Appearance() {
  const { pref, setPref } = useTheme();
  const options = [
    { value: 'system', label: 'System', icon: Monitor, body: 'Match your device setting.' },
    { value: 'light', label: 'Light', icon: Sun, body: 'Warm paper tones.' },
    { value: 'dark', label: 'Dark', icon: Moon, body: 'Low-glare graphite.' },
  ];
  return (
    <Panel title="Theme" description="Saved in this browser.">
      <div role="radiogroup" aria-label="Theme" className="grid gap-3 sm:grid-cols-3">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={pref === o.value}
            onClick={() => setPref(o.value)}
            className={cn(
              'flex items-start gap-3 rounded-lg border p-4 text-left transition-[border-color,box-shadow] active:translate-y-px',
              pref === o.value ? 'border-accent shadow-[0_0_0_3px_rgb(var(--accent)/0.14)]' : 'border-line hover:border-line-strong'
            )}
          >
            <o.icon className="mt-0.5 h-4 w-4 text-ink-2" />
            <span>
              <span className="block text-sm font-medium text-ink">{o.label}</span>
              <span className="block text-xs text-ink-3">{o.body}</span>
            </span>
          </button>
        ))}
      </div>
    </Panel>
  );
}

export default function Settings() {
  const [params] = useSearchParams();
  const tab = params.get('tab') || 'profile';
  return (
    <div className="max-w-4xl">
      <PageHeader title="Settings" description="Your account and preferences." />
      <Tabs param="tab" tabs={TABS} className="mb-6" />
      {tab === 'profile' && <Profile />}
      {tab === 'appearance' && <Appearance />}
      {tab === 'security' && (
        <Panel>
          <EmptyState
            icon={KeyRound}
            title="Password changes aren't available here yet"
            description="Self-serve password changes need a secure server endpoint that doesn't exist yet. Contact your administrator or managed setup to reset your password."
            action={<Button to="/assistance">Contact managed setup</Button>}
          />
        </Panel>
      )}
      {tab === 'team' && (
        <Panel>
          <EmptyState
            icon={Users}
            title="Teams are coming"
            description="Today every account is a single user. Inviting teammates and assigning roles will appear here once role-based access is supported."
          />
        </Panel>
      )}
    </div>
  );
}
