import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Phone, X } from 'lucide-react';
import {
  DAY_LABEL,
  LANGUAGES,
  TIMEZONES,
  TOOL_GROUPS,
  TOOLS,
  USE_CASES,
  VOICES,
  defaultSchedule,
} from '../../data/agentOptions';
import { useCalls } from '../../api/store';
import { callId, callsForAgent, contactName, OUTCOMES, outcomeOf, summarize } from '../../lib/calls';
import { fmtDateTime, fmtDuration, fmtNumber, fmtPct } from '../../lib/metrics';
import { isValidPhone } from './readiness';
import {
  Badge,
  Button,
  Checkbox,
  cn,
  DataTable,
  EmptyState,
  ErrorState,
  Field,
  Input,
  Readout,
  ReadoutRow,
  Segmented,
  Select,
  Switch,
  Textarea,
} from '../../ui';

/** Section wrapper: title + description on the left rail, fields on the right. */
export function Section({ title, description, children }) {
  return (
    <section className="border-b border-line py-6 last:border-b-0">
      <div className="mb-1">
        <h3 className="text-sm font-semibold text-ink">{title}</h3>
        {description && <p className="mt-0.5 text-sm text-ink-3">{description}</p>}
      </div>
      <div className="divide-y divide-line">{children}</div>
    </section>
  );
}

export function BasicsSection({ draft, set }) {
  return (
    <>
      <Section title="Identity" description="How this agent appears to your team.">
        <Field inline label="Name" required>
          {({ id }) => <Input id={id} value={draft.name} maxLength={120} onChange={(e) => set({ name: e.target.value })} />}
        </Field>
        <Field inline label="Description" hint="A sentence about what this agent is for.">
          {({ id }) => (
            <Textarea id={id} rows={2} className="min-h-[60px]" maxLength={1000} value={draft.description} onChange={(e) => set({ description: e.target.value })} />
          )}
        </Field>
        <Field inline label="Use case" hint="Used to group reporting. Rebooking agents count toward recovery analytics.">
          {({ id }) => (
            <Select id={id} value={draft.useCase} onChange={(e) => set({ useCase: e.target.value })}>
              {USE_CASES.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </Select>
          )}
        </Field>
      </Section>
      <Section title="Calling" description="Where and how this agent talks to people.">
        <Field inline label="Direction">
          <Segmented
            label="Direction"
            value={draft.direction}
            onChange={(direction) => set({ direction })}
            options={[
              { value: 'outbound', label: 'Outbound — places calls' },
              { value: 'inbound', label: 'Inbound — answers calls' },
            ]}
          />
        </Field>
        <Field inline label="Language">
          {({ id }) => (
            <Select id={id} value={draft.language} onChange={(e) => set({ language: e.target.value })}>
              {LANGUAGES.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Field inline label="Time zone" hint="Calling hours are interpreted in this time zone.">
          {({ id }) => (
            <Select id={id} value={draft.timezone} onChange={(e) => set({ timezone: e.target.value })}>
              {[...new Set([draft.timezone, ...TIMEZONES])].filter(Boolean).map((tz) => (
                <option key={tz} value={tz}>
                  {tz.replace('_', ' ')}
                </option>
              ))}
            </Select>
          )}
        </Field>
      </Section>
    </>
  );
}

function GoalsInput({ value, onChange }) {
  const [text, setText] = useState('');
  const add = () => {
    const v = text.trim();
    if (v && !value.includes(v) && value.length < 20) onChange([...value, v]);
    setText('');
  };
  return (
    <div className="flex min-h-8 flex-wrap items-center gap-1.5 rounded-md border border-line-strong bg-surface px-1.5 py-1 focus-within:border-accent focus-within:ring-[3px] focus-within:ring-accent/15">
      {value.map((g) => (
        <span key={g} className="inline-flex h-6 items-center gap-1 rounded border border-line bg-sunken pl-2 pr-1 text-xs text-ink">
          {g}
          <button type="button" className="rounded p-0.5 text-ink-3 hover:bg-ink/[0.06] hover:text-ink" aria-label={`Remove ${g}`} onClick={() => onChange(value.filter((x) => x !== g))}>
            <X className="h-3 w-3" />
          </button>
        </span>
      ))}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            add();
          } else if (e.key === 'Backspace' && !text && value.length) {
            onChange(value.slice(0, -1));
          }
        }}
        onBlur={add}
        placeholder={value.length ? '' : 'Type a goal and press Enter'}
        aria-label="Add goal"
        className="h-6 min-w-[140px] flex-1 bg-transparent px-1 text-sm text-ink placeholder:text-ink-3 focus:outline-none"
      />
    </div>
  );
}

export function ConversationSection({ draft, set }) {
  const len = draft.instructions?.length || 0;
  return (
    <>
      <Section title="Opening" description="The first thing callers hear. Keep it short and say why you're calling.">
        <div className="py-4">
          <Textarea
            aria-label="Opening line"
            rows={2}
            className="min-h-[64px] text-[15px]"
            maxLength={2000}
            value={draft.greeting}
            onChange={(e) => set({ greeting: e.target.value })}
            placeholder="Hi, this is the scheduling assistant calling about your upcoming appointment."
          />
        </div>
      </Section>
      <Section title="Instructions" description="What the agent should do, step by step. Write it like a briefing for a new team member.">
        <div className="py-4">
          <Textarea
            aria-label="Instructions"
            mono
            rows={14}
            className="min-h-[280px]"
            maxLength={20000}
            value={draft.instructions}
            onChange={(e) => set({ instructions: e.target.value })}
            placeholder={'1. Greet the caller and confirm who you are speaking with.\n2. …'}
          />
          <div className="mt-1.5 flex justify-between text-xs text-ink-3">
            <span>Plain language works best. Numbered steps help the agent stay on track.</span>
            <span className="num">{len.toLocaleString()} / 20,000</span>
          </div>
        </div>
      </Section>
      <Section title="Goals & guardrails">
        <Field inline label="Goals" hint="Outcomes that count as success. Used in reporting.">
          <GoalsInput value={draft.goals || []} onChange={(goals) => set({ goals })} />
        </Field>
        <Field inline label="Guardrails" hint="Things the agent must never do or say.">
          {({ id }) => (
            <Textarea
              id={id}
              rows={3}
              maxLength={5000}
              value={draft.guardrails}
              onChange={(e) => set({ guardrails: e.target.value })}
              placeholder="Never share account details before verifying identity. Don't give medical, legal or financial advice."
            />
          )}
        </Field>
      </Section>
    </>
  );
}

export function VoiceSection({ draft, set }) {
  const voice = draft.voice || {};
  const rate = Number(voice.rate) || 1;
  return (
    <>
      <Section title="Voice" description="How the agent sounds on the phone.">
        <Field inline label="Voice">
          {({ id }) => (
            <Select id={id} value={voice.voiceId} onChange={(e) => set({ voice: { ...voice, provider: 'elevenlabs', voiceId: e.target.value } })}>
              {!VOICES.some((v) => v.value === voice.voiceId) && <option value={voice.voiceId || ''}>{voice.voiceId || 'Runtime default'}</option>}
              {VOICES.map((v) => (
                <option key={v.value} value={v.value}>
                  {v.label}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Field inline label="Speaking rate" hint="1.0× is natural pace.">
          {({ id }) => (
            <div className="flex items-center gap-3 pt-1">
              <input
                id={id}
                type="range"
                min={0.5}
                max={2}
                step={0.05}
                value={rate}
                onChange={(e) => set({ voice: { ...voice, rate: Number(e.target.value) } })}
                className="h-1 flex-1 cursor-pointer accent-[rgb(var(--accent))]"
              />
              <span className="num w-12 text-right text-sm text-ink">{rate.toFixed(2)}×</span>
            </div>
          )}
        </Field>
      </Section>
      <Section title="Speech stack" description="Managed by the platform. Contact managed setup to change providers.">
        {[
          ['Speech to text', 'Deepgram'],
          ['Language model', 'Google Gemini'],
          ['Text to speech', 'ElevenLabs'],
          ['Noise cancellation', 'Krisp (telephony)'],
        ].map(([k, v]) => (
          <div key={k} className="grid gap-2 py-3 text-sm sm:grid-cols-[220px_1fr] sm:gap-8">
            <span className="text-ink-2">{k}</span>
            <span className="text-ink">{v}</span>
          </div>
        ))}
      </Section>
    </>
  );
}

export function ActionsSection({ draft, set }) {
  const tools = draft.tools || [];
  const toggle = (key, on) => set({ tools: on ? [...new Set([...tools, key])] : tools.filter((t) => t !== key) });
  const transferOn = tools.includes('transfer_call');
  const number = draft.transfer?.number || '';
  const numberError = transferOn && number && !isValidPhone(number) ? 'Enter a phone number like +1 555 123 4567.' : null;

  return (
    <>
      {TOOL_GROUPS.map((group) => (
        <Section key={group} title={group}>
          {TOOLS.filter((t) => t.group === group).map((t) => (
            <div key={t.key} className="flex items-start justify-between gap-6 py-3.5">
              <div className="min-w-0">
                <div className="text-sm font-medium text-ink">{t.label}</div>
                <div className="mt-0.5 text-sm text-ink-3">{t.description}</div>
                {t.key === 'transfer_call' && transferOn && (
                  <div className="mt-3 max-w-xs">
                    <Field label="Transfer to" error={numberError} required>
                      {({ id, invalid }) => (
                        <Input
                          id={id}
                          type="tel"
                          className="num"
                          aria-invalid={invalid}
                          placeholder="+1 555 123 4567"
                          value={number}
                          onChange={(e) => set({ transfer: { enabled: true, number: e.target.value } })}
                        />
                      )}
                    </Field>
                  </div>
                )}
              </div>
              <Switch
                label={t.label}
                checked={tools.includes(t.key)}
                onChange={(on) => {
                  toggle(t.key, on);
                  if (t.key === 'transfer_call') set({ transfer: { ...(draft.transfer || {}), enabled: on } });
                }}
              />
            </div>
          ))}
        </Section>
      ))}
    </>
  );
}

export function ScheduleSection({ draft, set }) {
  const days = draft.schedule?.days?.length ? draft.schedule.days : defaultSchedule();
  const update = (i, patch) => set({ schedule: { days: days.map((d, j) => (j === i ? { ...d, ...patch } : d)) } });
  const limits = draft.limits || {};
  return (
    <>
      <Section
        title="Calling hours"
        description={
          draft.direction === 'inbound'
            ? 'Inbound agents answer whenever they are live; hours here are informational.'
            : `Outbound calls are only placed within these hours (${draft.timezone?.replace('_', ' ')}).`
        }
      >
        <div className="py-2">
          {days.map((d, i) => {
            const bad = d.enabled && d.start >= d.end;
            return (
              <div key={d.day} className="flex flex-wrap items-center gap-3 py-2">
                <div className="w-24">
                  <Checkbox checked={d.enabled} onChange={(enabled) => update(i, { enabled })} label={DAY_LABEL[d.day]} />
                </div>
                {d.enabled ? (
                  <div className="flex items-center gap-2">
                    <Input type="time" size="sm" className="num w-[110px]" value={d.start} aria-label={`${DAY_LABEL[d.day]} start`} onChange={(e) => update(i, { start: e.target.value })} />
                    <span className="text-ink-3">–</span>
                    <Input type="time" size="sm" className="num w-[110px]" value={d.end} aria-invalid={bad} aria-label={`${DAY_LABEL[d.day]} end`} onChange={(e) => update(i, { end: e.target.value })} />
                    {bad && <span className="text-xs text-bad">End must be after start</span>}
                  </div>
                ) : (
                  <span className="text-sm text-ink-3">No calls</span>
                )}
              </div>
            );
          })}
        </div>
      </Section>
      <Section title="Limits">
        <Field inline label="Max call length" hint="The agent wraps up and ends the call at this limit.">
          {({ id }) => (
            <div className="flex items-center gap-2">
              <Input
                id={id}
                type="number"
                min={1}
                max={60}
                className="num w-24"
                value={Math.round((limits.maxDurationSec || 300) / 60)}
                onChange={(e) => set({ limits: { ...limits, maxDurationSec: Math.min(60, Math.max(1, Number(e.target.value) || 1)) * 60 } })}
              />
              <span className="text-sm text-ink-3">minutes</span>
            </div>
          )}
        </Field>
        {draft.direction !== 'inbound' && (
          <Field inline label="Retry attempts" hint="How many times to try again if nobody answers.">
            {({ id }) => (
              <Select id={id} className="w-24" value={limits.retries ?? 1} onChange={(e) => set({ limits: { ...limits, retries: Number(e.target.value) } })}>
                {[0, 1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </Select>
            )}
          </Field>
        )}
      </Section>
    </>
  );
}

export function DeploySection({ draft, set, checks, onGoLive }) {
  const blocking = checks.filter((c) => c.blocking && !c.ok);
  return (
    <>
      <Section title="Runtime" description="Agents run on the voice runtime as named workers. Calls are attributed to the agent by this name.">
        <Field inline label="Worker name" hint="Must match the agent name registered by the runtime, e.g. confirm-agent.">
          {({ id }) => (
            <Input
              id={id}
              className="num"
              value={draft.runtimeName}
              maxLength={120}
              placeholder="my-agent"
              onChange={(e) => set({ runtimeName: e.target.value.replace(/\s+/g, '-').toLowerCase() })}
            />
          )}
        </Field>
      </Section>
      <Section title="Go-live checklist">
        <ul className="py-2">
          {checks.map((c) => (
            <li key={c.id} className="flex items-start gap-2.5 py-2 text-sm">
              {c.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ok" /> : <AlertCircle className={cn('mt-0.5 h-4 w-4 shrink-0', c.blocking ? 'text-warn' : 'text-ink-3')} />}
              <div>
                <span className={c.ok ? 'text-ink-2' : 'text-ink'}>{c.label}</span>
                {!c.ok && c.hint && <div className="text-xs text-ink-3">{c.hint}</div>}
              </div>
              {!c.blocking && <Badge className="ml-auto">Optional</Badge>}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-3 py-4">
          <p className="text-sm text-ink-3">
            {draft.status === 'live'
              ? 'This agent is live.'
              : blocking.length
                ? `${blocking.length} item${blocking.length > 1 ? 's' : ''} to finish before going live.`
                : 'Ready to go live.'}
          </p>
          {draft.status !== 'live' && (
            <Button variant="primary" disabled={blocking.length > 0} onClick={onGoLive}>
              Set live
            </Button>
          )}
        </div>
      </Section>
    </>
  );
}

export function ActivitySection({ agent }) {
  const { data: calls, loading, error, reload } = useCalls();
  const mine = useMemo(() => (calls ? callsForAgent(calls, agent) : []), [calls, agent]);
  const s = summarize(mine);
  if (error) return <ErrorState error={error} onRetry={reload} title="Couldn't load calls" />;
  return (
    <div className="space-y-4 py-6">
      <ReadoutRow>
        <Readout label="Calls" value={fmtNumber(s.total)} loading={loading} />
        <Readout label="Handled" value={fmtPct(s.handledRate)} loading={loading} />
        <Readout label="Avg duration" value={fmtDuration(s.avgDuration)} loading={loading} />
        <Readout label="Unhandled" value={fmtNumber(s.unhandled)} loading={loading} />
      </ReadoutRow>
      <div className="overflow-hidden rounded-lg border border-line">
        <DataTable
          loading={loading}
          rows={mine}
          rowKey={callId}
          pageSize={10}
          columns={[
            { key: 'contact', header: 'Contact', render: (c) => <span className="font-medium">{contactName(c)}</span> },
            { key: 'when', header: 'When', render: (c) => <span className="text-ink-2">{fmtDateTime(c.createdAt)}</span> },
            { key: 'dur', header: 'Duration', align: 'right', hideBelow: 'sm', render: (c) => <span className="num">{fmtDuration(c.duration)}</span> },
            {
              key: 'outcome',
              header: 'Outcome',
              align: 'right',
              render: (c) => {
                const o = OUTCOMES[outcomeOf(c)];
                return <Badge tone={o.tone} dot>{o.label}</Badge>;
              },
            },
            {
              key: 'open',
              header: '',
              align: 'right',
              render: (c) => (
                <Link to={`/calls/${callId(c)}`} className="text-xs text-ink-3 hover:text-ink">
                  Open
                </Link>
              ),
            },
          ]}
          empty={
            <EmptyState
              compact
              icon={Phone}
              title="No calls yet"
              description={
                agent.runtimeName
                  ? `Calls recorded under “${agent.runtimeName}” or “${agent.name}” will appear here.`
                  : 'Link this agent to a runtime worker on the Deploy tab so its calls can be attributed.'
              }
            />
          }
        />
      </div>
    </div>
  );
}
