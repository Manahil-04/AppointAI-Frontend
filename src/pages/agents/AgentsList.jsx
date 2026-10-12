import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, LayoutGrid, Plus, Search } from 'lucide-react';
import { useAgents, useCalls } from '../../api/store';
import { callsForAgent, summarize, windows } from '../../lib/calls';
import { fmtNumber, fmtPct, fmtRelative } from '../../lib/metrics';
import { labelForUseCase } from '../../data/agentOptions';
import { Button, DataTable, EmptyState, ErrorState, Input, PageHeader, Panel, Segmented } from '../../ui';
import { AgentGlyph, AgentStatus, DirectionBadge } from './parts';

export default function AgentsList() {
  const navigate = useNavigate();
  const { data: agents, loading, error, reload } = useAgents();
  const { data: calls } = useCalls();
  const [status, setStatus] = useState('all');
  const [q, setQ] = useState('');

  const rows = useMemo(() => {
    const recent = calls ? windows(calls, 7).current : null;
    return (agents || []).map((a) => {
      const all = calls ? callsForAgent(calls, a) : null;
      const week = recent ? callsForAgent(recent, a) : null;
      return {
        ...a,
        _week: week ? week.length : null,
        _rate: all ? summarize(all).handledRate : null,
        _last: all?.[0]?.createdAt || null,
      };
    });
  }, [agents, calls]);

  const counts = useMemo(() => {
    const c = { all: rows.length, live: 0, paused: 0, draft: 0 };
    rows.forEach((r) => (c[r.status] = (c[r.status] || 0) + 1));
    return c;
  }, [rows]);

  const filtered = rows.filter(
    (r) =>
      (status === 'all' || r.status === status) &&
      (!q || `${r.name} ${r.description} ${r.runtimeName}`.toLowerCase().includes(q.toLowerCase()))
  );

  const columns = [
    {
      key: 'name',
      header: 'Agent',
      sortValue: (r) => r.name.toLowerCase(),
      render: (r) => (
        <div className="flex min-w-[220px] items-center gap-3 py-1.5">
          <AgentGlyph name={r.name} />
          <div className="min-w-0">
            <div className="truncate font-medium text-ink">{r.name}</div>
            <div className="truncate text-xs text-ink-3">{labelForUseCase(r.useCase)}</div>
          </div>
        </div>
      ),
    },
    { key: 'status', header: 'Status', sortValue: (r) => r.status, render: (r) => <AgentStatus status={r.status} /> },
    { key: 'direction', header: 'Direction', hideBelow: 'md', render: (r) => <DirectionBadge direction={r.direction} /> },
    {
      key: 'runtime',
      header: 'Runtime',
      hideBelow: 'lg',
      render: (r) => (r.runtimeName ? <code className="num text-xs text-ink-2">{r.runtimeName}</code> : <span className="text-xs text-ink-3">Not linked</span>),
    },
    { key: 'week', header: 'Calls · 7d', align: 'right', sortValue: (r) => r._week, render: (r) => <span className="num">{fmtNumber(r._week)}</span> },
    { key: 'rate', header: 'Handled', align: 'right', hideBelow: 'sm', sortValue: (r) => r._rate, render: (r) => <span className="num">{fmtPct(r._rate)}</span> },
    { key: 'last', header: 'Last call', align: 'right', hideBelow: 'md', sortValue: (r) => r._last, render: (r) => <span className="text-ink-2">{r._last ? fmtRelative(r._last) : '—'}</span> },
  ];

  const hasAgents = !loading && !error && rows.length > 0;

  return (
    <>
      <PageHeader
        title="Agents"
        description="Voice agents that place and answer calls for your business. Configure behaviour, actions and schedule, then set them live."
        actions={
          <>
            <Button icon={LayoutGrid} to="/templates">
              Browse templates
            </Button>
            <Button variant="primary" icon={Plus} to="/agents/new">
              New agent
            </Button>
          </>
        }
      />

      {(hasAgents || loading) && (
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <Segmented
            label="Filter by status"
            value={status}
            onChange={setStatus}
            options={[
              { value: 'all', label: `All ${counts.all || ''}`.trim() },
              { value: 'live', label: `Live ${counts.live || ''}`.trim() },
              { value: 'paused', label: `Paused ${counts.paused || ''}`.trim() },
              { value: 'draft', label: `Draft ${counts.draft || ''}`.trim() },
            ]}
          />
          <div className="relative sm:w-64">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-3" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search agents" className="pl-8" aria-label="Search agents" />
          </div>
        </div>
      )}

      <Panel flush>
        {error ? (
          <ErrorState error={error} onRetry={reload} title="Couldn't load agents" />
        ) : !loading && rows.length === 0 ? (
          <EmptyState
            icon={Bot}
            title="No agents yet"
            description="Start from a template for common jobs like confirmations and win-back calls, or build one from scratch."
            action={
              <>
                <Button to="/templates">Browse templates</Button>
                <Button variant="primary" icon={Plus} to="/agents/new">
                  New agent
                </Button>
              </>
            }
          />
        ) : (
          <DataTable
            columns={columns}
            rows={filtered}
            rowKey={(r) => r._id}
            loading={loading}
            onRowClick={(r) => navigate(`/agents/${r._id}`)}
            empty={<EmptyState compact icon={Search} title="No matching agents" description="Try a different filter or search term." />}
          />
        )}
      </Panel>
    </>
  );
}
