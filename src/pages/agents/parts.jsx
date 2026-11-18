import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { STATUS_META } from '../../data/agentOptions';
import { Badge, StatusDot } from '../../ui';

export function AgentStatus({ status }) {
  const meta = STATUS_META[status] || STATUS_META.draft;
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-ink-2">
      <StatusDot tone={meta.tone} live={status === 'live'} />
      {meta.label}
    </span>
  );
}

export function DirectionBadge({ direction }) {
  const inbound = direction === 'inbound';
  const Icon = inbound ? ArrowDownLeft : ArrowUpRight;
  return (
    <Badge tone={inbound ? 'info' : 'neutral'}>
      <Icon className="h-3 w-3" />
      {inbound ? 'Inbound' : 'Outbound'}
    </Badge>
  );
}

/** Deterministic monogram tile for an agent — avoids random emoji/illustration. */
export function AgentGlyph({ name = '', size = 'md' }) {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');
  const dim = size === 'lg' ? 'h-10 w-10 text-sm' : 'h-8 w-8 text-xs';
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-md border border-line-strong bg-sunken font-mono font-semibold text-ink-2 ${dim}`}>
      {letters || '·'}
    </span>
  );
}
