import { useMemo } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowDownLeft, ArrowUpRight, Download, FileAudio, Phone, Search, X } from 'lucide-react';
import { useAgents, useCalls } from '../../api/store';
import { CALL_CSV, callId, callsForAgent, contactName, contactPhone, OUTCOMES, outcomeOf, startOfDay, summarize } from '../../lib/calls';
import { OutcomeBadge } from './OutcomeBadge';
import { fmtDateTime, fmtDuration, fmtNumber, fmtPct } from '../../lib/metrics';
import { downloadCsv } from '../../lib/csv';
import {
  Badge,
  Button,
  DataTable,
  DefinitionList,
  Drawer,
  EmptyState,
  ErrorState,
  Input,
  PageHeader,
  Panel,
  Select,
} from '../../ui';

const RANGES = [
  { value: '7', label: 'Last 7 days' },
  { value: '30', label: 'Last 30 days' },
  { value: '90', label: 'Last 90 days' },
  { value: 'all', label: 'All time' },
];

function DirectionIcon({ type }) {
  const inbound = type === 'Inbound';
  const Icon = inbound ? ArrowDownLeft : ArrowUpRight;
  return (
    <span title={type} className={`inline-flex h-6 w-6 items-center justify-center rounded border border-line ${inbound ? 'text-info' : 'text-ink-3'}`}>
      <Icon className="h-3.5 w-3.5" />
    </span>
  );
}

export default function Calls() {
  const { callId: openId } = useParams();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const { data: calls, loading, error, reload } = useCalls();
  const { data: agents } = useAgents();

  const f = {
    q: params.get('q') || '',
    type: params.get('type') || 'all',
    agent: params.get('agent') || 'all',
    outcome: params.get('outcome') || 'all',
    range: params.get('range') || '30',
  };
  const setF = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'all' || (key === 'range' && value === '30')) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };
  const anyFilter = f.q || f.type !== 'all' || f.agent !== 'all' || f.outcome !== 'all' || f.range !== '30';

  const agentOptions = useMemo(() => [...new Set((calls || []).map((c) => c.agent).filter(Boolean))].sort(), [calls]);

  const filtered = useMemo(() => {
    if (!calls) return [];
    const from = f.range === 'all' ? null : new Date(startOfDay().getTime() - (Number(f.range) - 1) * 86400000);
    const q = f.q.toLowerCase();
    return calls.filter(
      (c) =>
        (!from || new Date(c.createdAt) >= from) &&
        (f.type === 'all' || c.type === f.type) &&
        (f.agent === 'all' || c.agent === f.agent) &&
        (f.outcome === 'all' || outcomeOf(c) === f.outcome) &&
        (!q || `${contactName(c)} ${contactPhone(c)} ${c.purpose || ''} ${c.summary || ''}`.toLowerCase().includes(q))
    );
  }, [calls, f.range, f.type, f.agent, f.outcome, f.q]);

  const s = summarize(filtered);
  const open = openId && calls ? calls.find((c) => callId(c) === openId) : null;
  const openAgent = open && agents ? agents.find((a) => callsForAgent([open], a).length) : null;
  const closeDrawer = () => navigate({ pathname: '/calls', search: params.toString() }, { replace: true });

  const columns = [
    {
      key: 'contact',
      header: 'Contact',
      sortValue: (c) => contactName(c).toLowerCase(),
      render: (c) => (
        <div className="flex min-w-[180px] items-center gap-3">
          <DirectionIcon type={c.type} />
          <div className="min-w-0">
            <div className="truncate font-medium">{contactName(c)}</div>
            <div className="num truncate text-xs text-ink-3">{contactPhone(c) || '—'}</div>
          </div>
        </div>
      ),
    },
    { key: 'agent', header: 'Agent', hideBelow: 'lg', sortValue: (c) => c.agent, render: (c) => <span className="whitespace-nowrap text-ink-2">{c.agent || '—'}</span> },
    { key: 'purpose', header: 'Purpose', hideBelow: 'xl', render: (c) => <span className="line-clamp-1 max-w-[240px] text-ink-2">{c.purpose || '—'}</span> },
    { key: 'when', header: 'When', sortValue: (c) => c.createdAt, render: (c) => <span className="whitespace-nowrap text-ink-2">{fmtDateTime(c.createdAt)}</span> },
    { key: 'duration', header: 'Duration', align: 'right', hideBelow: 'sm', sortValue: (c) => c.duration, render: (c) => <span className="num">{fmtDuration(c.duration)}</span> },
    { key: 'outcome', header: 'Outcome', align: 'right', sortValue: (c) => outcomeOf(c), render: (c) => <OutcomeBadge call={c} /> },
  ];

  return (
    <>
      <PageHeader
        title="Calls"
        description="Every conversation your agents have had, with outcomes and summaries."
        actions={
          <Button icon={Download} disabled={!filtered.length} onClick={() => downloadCsv(`calls-${new Date().toISOString().slice(0, 10)}.csv`, CALL_CSV, filtered)}>
            Export CSV
          </Button>
        }
      />

      {/* Filter bar */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-3" />
          <Input value={f.q} onChange={(e) => setF('q', e.target.value)} placeholder="Search name, phone, summary" className="pl-8" aria-label="Search calls" />
        </div>
        <Select aria-label="Date range" value={f.range} onChange={(e) => setF('range', e.target.value)} className="w-[140px]">
          {RANGES.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </Select>
        <Select aria-label="Direction" value={f.type} onChange={(e) => setF('type', e.target.value)} className="w-[130px]">
          <option value="all">Any direction</option>
          <option value="Inbound">Inbound</option>
          <option value="Outbound">Outbound</option>
        </Select>
        <Select aria-label="Agent" value={f.agent} onChange={(e) => setF('agent', e.target.value)} className="w-[160px]">
          <option value="all">All agents</option>
          {agentOptions.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </Select>
        <Select aria-label="Outcome" value={f.outcome} onChange={(e) => setF('outcome', e.target.value)} className="w-[160px]">
          <option value="all">Any outcome</option>
          {Object.values(OUTCOMES).map((o) => (
            <option key={o.key} value={o.key}>
              {o.label}
            </option>
          ))}
        </Select>
        {anyFilter && (
          <Button variant="ghost" icon={X} onClick={() => setParams({}, { replace: true })}>
            Clear
          </Button>
        )}
      </div>

      {/* Inline summary of the filtered set */}
      {!loading && !error && calls?.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-x-6 gap-y-1 px-1 text-xs text-ink-3">
          <span>
            <span className="num text-ink">{fmtNumber(s.total)}</span> calls
          </span>
          <span>
            <span className="num text-ink">{fmtPct(s.handledRate)}</span> handled
          </span>
          <span>
            <span className="num text-ink">{fmtDuration(s.avgDuration)}</span> avg duration
          </span>
          <span>
            <span className="num text-ink">{fmtNumber(s.inbound)}</span> in · <span className="num text-ink">{fmtNumber(s.outbound)}</span> out
          </span>
        </div>
      )}

      <Panel flush>
        {error ? (
          <ErrorState error={error} onRetry={reload} title="Couldn't load calls" />
        ) : !loading && calls?.length === 0 ? (
          <EmptyState
            icon={Phone}
            title="No calls recorded yet"
            description="Once an agent is live and the voice runtime reports calls, they'll show up here with outcomes and summaries."
            action={<Button to="/agents">Go to agents</Button>}
          />
        ) : (
          <DataTable
            columns={columns}
            rows={filtered}
            rowKey={callId}
            loading={loading}
            pageSize={25}
            skeletonRows={10}
            activeKey={openId}
            initialSort={{ key: 'when', dir: 'desc' }}
            onRowClick={(c) => navigate({ pathname: `/calls/${callId(c)}`, search: params.toString() })}
            empty={
              <EmptyState
                compact
                icon={Search}
                title="No calls match these filters"
                action={
                  <Button variant="ghost" onClick={() => setParams({}, { replace: true })}>
                    Clear filters
                  </Button>
                }
              />
            }
          />
        )}
      </Panel>

      <Drawer
        open={!!openId && !loading}
        onClose={closeDrawer}
        title={open ? contactName(open) : 'Call not found'}
        subtitle={open ? <span className="num">{contactPhone(open)}</span> : null}
      >
        {open ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <OutcomeBadge call={open} />
              <Badge tone={open.type === 'Inbound' ? 'info' : 'neutral'}>{open.type}</Badge>
            </div>
            <DefinitionList
              items={[
                ['When', fmtDateTime(open.createdAt)],
                ['Duration', <span key="d" className="num">{fmtDuration(open.duration)}</span>],
                [
                  'Agent',
                  openAgent ? (
                    <Link key="a" to={`/agents/${openAgent._id}`} className="underline decoration-line-strong underline-offset-2 hover:decoration-accent">
                      {openAgent.name}
                    </Link>
                  ) : (
                    open.agent || '—'
                  ),
                ],
                ['Purpose', open.purpose || '—'],
              ]}
            />
            <div>
              <div className="eyebrow mb-2">Summary</div>
              <p className="whitespace-pre-wrap rounded-md border border-line bg-sunken/50 p-3 text-sm leading-relaxed text-ink">{open.summary || 'No summary recorded.'}</p>
            </div>
            <div className="flex items-start gap-3 rounded-md border border-dashed border-line-strong p-3 text-sm text-ink-3">
              <FileAudio className="mt-0.5 h-4 w-4 shrink-0" />
              <p>Transcripts and recordings aren't captured for calls yet. Only the summary above is stored.</p>
            </div>
          </div>
        ) : (
          <EmptyState compact title="This call doesn't exist" description="It may have been removed, or the link is wrong." />
        )}
      </Drawer>
    </>
  );
}
