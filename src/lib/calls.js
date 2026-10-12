import { safeAvg, safeRate } from './metrics';

// Outcome classification — same rules the old dashboard used, centralised.
export const OUTCOMES = {
  handled: { key: 'handled', label: 'Handled', tone: 'ok' },
  unhandled: { key: 'unhandled', label: 'Unhandled', tone: 'bad' },
  silent: { key: 'silent', label: 'No conversation', tone: 'neutral' },
};

export function outcomeOf(call) {
  if (String(call?.success).toLowerCase() === 'true') return 'handled';
  if (String(call?.summary || '').toLowerCase().includes('empty')) return 'silent';
  return 'unhandled';
}

export const contactName = (call) => call?.patient?.name || 'Unknown contact';
export const contactPhone = (call) => call?.patient?.phone || '';

const DAY = 86400000;

export const startOfDay = (d = new Date()) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
};

export function inRange(call, from, to) {
  const t = new Date(call.createdAt).getTime();
  return (!from || t >= from.getTime()) && (!to || t < to.getTime());
}

/** Calls within the last `days` days (ending now), and the window before it. */
export function windows(calls, days) {
  const end = new Date(startOfDay().getTime() + DAY);
  const start = new Date(end.getTime() - days * DAY);
  const prevStart = new Date(start.getTime() - days * DAY);
  return {
    current: calls.filter((c) => inRange(c, start, end)),
    previous: calls.filter((c) => inRange(c, prevStart, start)),
    start,
    end,
  };
}

export function summarize(calls) {
  const total = calls.length;
  const handled = calls.filter((c) => outcomeOf(c) === 'handled').length;
  const unhandled = calls.filter((c) => outcomeOf(c) === 'unhandled').length;
  const silent = total - handled - unhandled;
  const inbound = calls.filter((c) => c.type === 'Inbound').length;
  return {
    total,
    handled,
    unhandled,
    silent,
    inbound,
    outbound: total - inbound,
    handledRate: safeRate(handled, total),
    avgDuration: safeAvg(calls.map((c) => c.duration)),
  };
}

/** One bucket per day for the last `days` days, oldest first. */
export function byDay(calls, days) {
  const today = startOfDay();
  const buckets = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    buckets.push({
      key: localKey(d),
      date: d,
      label: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      total: 0,
      handled: 0,
      inbound: 0,
      outbound: 0,
      _dur: [],
    });
  }
  const index = new Map(buckets.map((b) => [b.key, b]));
  for (const c of calls) {
    const b = index.get(localKey(new Date(c.createdAt)));
    if (!b) continue;
    b.total++;
    if (outcomeOf(c) === 'handled') b.handled++;
    if (c.type === 'Inbound') b.inbound++;
    else b.outbound++;
    b._dur.push(c.duration);
  }
  return buckets.map(({ _dur, ...b }) => ({
    ...b,
    handledRate: safeRate(b.handled, b.total),
    avgDuration: safeAvg(_dur),
  }));
}

function localKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Group calls by agent label → summary. */
export function byAgent(calls) {
  const groups = new Map();
  for (const c of calls) {
    const k = c.agent || 'Unassigned';
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(c);
  }
  return [...groups.entries()]
    .map(([agent, list]) => ({ agent, ...summarize(list), lastCallAt: list[0]?.createdAt }))
    .sort((a, b) => b.total - a.total);
}

/** Calls belonging to an agent record: matches runtime name or display name. */
export function callsForAgent(calls, agent) {
  if (!agent) return [];
  const keys = [agent.runtimeName, agent.name].filter(Boolean).map((s) => s.toLowerCase());
  return calls.filter((c) => keys.includes(String(c.agent || '').toLowerCase()));
}

export const callId = (call) => call?._id || call?.id;

/** CSV columns for call exports. */
export const CALL_CSV = [
  { label: 'Date', value: (c) => c.createdAt },
  { label: 'Contact', value: (c) => c.patient?.name },
  { label: 'Phone', value: (c) => c.patient?.phone },
  { label: 'Direction', value: (c) => c.type },
  { label: 'Agent', value: (c) => c.agent },
  { label: 'Purpose', value: (c) => c.purpose },
  { label: 'Outcome', value: (c) => OUTCOMES[outcomeOf(c)].label },
  { label: 'Duration (s)', value: (c) => c.duration },
  { label: 'Summary', value: (c) => c.summary },
];
