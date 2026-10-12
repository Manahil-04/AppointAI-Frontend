// Formatting helpers that never produce NaN/Infinity: a missing or
// undefined value renders as an em dash instead of a made-up number.
export const EMPTY = '—';

const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

export function safeRate(numerator, denominator) {
  if (!isNum(numerator) || !isNum(denominator) || denominator === 0) return null;
  return numerator / denominator;
}

export function safeAvg(values) {
  const nums = values.filter(isNum);
  return nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : null;
}

export function fmtPct(rate, digits = 0) {
  return isNum(rate) ? `${(rate * 100).toFixed(digits)}%` : EMPTY;
}

export function fmtNumber(n) {
  return isNum(n) ? n.toLocaleString() : EMPTY;
}

export function fmtDuration(seconds) {
  if (!isNum(seconds) || seconds < 0) return EMPTY;
  const s = Math.round(seconds);
  const m = Math.floor(s / 60);
  const rem = s % 60;
  if (m >= 60) return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
  return m ? `${m}m ${String(rem).padStart(2, '0')}s` : `${rem}s`;
}

export function fmtMoney(n, currency = 'USD') {
  if (!isNum(n)) return EMPTY;
  return n.toLocaleString(undefined, { style: 'currency', currency, maximumFractionDigits: 0 });
}

/**
 * Relative change between two periods. Returns null when the previous
 * period has no data — a delta from zero is meaningless, so we don't show one.
 */
export function delta(current, previous) {
  if (!isNum(current) || !isNum(previous) || previous === 0) return null;
  return (current - previous) / previous;
}

export function fmtDate(value, opts = { month: 'short', day: 'numeric' }) {
  if (!value) return EMPTY;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? EMPTY : d.toLocaleDateString(undefined, opts);
}

export function fmtDateTime(value) {
  if (!value) return EMPTY;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return EMPTY;
  return d.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export function fmtRelative(value) {
  if (!value) return EMPTY;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return EMPTY;
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)}d ago`;
  return fmtDate(d);
}
