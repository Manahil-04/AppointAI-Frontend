import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AlertTriangle, ArrowRight, Bot, Check, PauseCircle, Phone, PhoneMissed, Plug, Plus } from 'lucide-react';
import { useAgents, useCalls } from '../../api/store';
import { byDay, callId, callsForAgent, contactName, outcomeOf, startOfDay, summarize, windows } from '../../lib/calls';
import { delta, fmtDateTime, fmtDuration, fmtNumber, fmtPct, fmtRelative } from '../../lib/metrics';
import { labelForUseCase } from '../../data/agentOptions';
import {
  Button,
  cn,
  DataTable,
  EmptyState,
  ErrorState,
  PageHeader,
  Panel,
  Readout,
  ReadoutRow,
  Skeleton,
  Spark,
  StatusDot,
  TrendChart,
} from '../../ui';
import { OutcomeBadge } from '../calls/OutcomeBadge';
import { AgentStatus } from '../agents/parts';
import { blockers } from '../agents/readiness';

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}

/** Actionable issues derived from real data only. */
function useIssues(calls, agents) {
  return useMemo(() => {
    if (!calls || !agents) return [];
    const issues = [];
    const today = calls.filter((c) => new Date(c.createdAt) >= startOfDay());
    const unhandled = today.filter((c) => outcomeOf(c) === 'unhandled').length;
    if (unhandled) {
      issues.push({
        id: 'unhandled',
        tone: 'bad',
        icon: PhoneMissed,
        text: `${unhandled} unhandled call${unhandled > 1 ? 's' : ''} today`,
        to: '/calls?outcome=unhandled&range=7',
        cta: 'Review',
      });
    }
    const week = windows(calls, 7).current;
    agents
      .filter((a) => a.status === 'live' && blockers(a).length)
      .forEach((a) =>
        issues.push({ id: `setup-${a._id}`, tone: 'warn', icon: AlertTriangle, text: `${a.name} is live with unfinished setup`, to: `/agents/${a._id}?section=deploy`, cta: 'Fix' })
      );
    agents
      .filter((a) => a.status === 'paused')
      .forEach((a) =>
        issues.push({ id: `paused-${a._id}`, tone: 'warn', icon: PauseCircle, text: `${a.name} is paused`, to: `/agents/${a._id}`, cta: 'Open' })
      );
    agents
      .filter((a) => a.status === 'live' && a.direction !== 'inbound' && callsForAgent(week, a).length === 0)
      .forEach((a) =>
        issues.push({ id: `quiet-${a._id}`, tone: 'warn', icon: AlertTriangle, text: `${a.name} is live but has no calls in 7 days`, to: `/agents/${a._id}?section=deploy`, cta: 'Check' })
      );
    return issues.slice(0, 5);
  }, [calls, agents]);
}

function GettingStarted({ agents, calls }) {
  const steps = [
    { done: (agents?.length || 0) > 0, title: 'Create an agent', body: 'Start from a template or build one from scratch.', to: '/agents/new', cta: 'New agent', icon: Bot },
    { done: agents?.some((a) => a.status === 'live'), title: 'Set an agent live', body: 'Finish the go-live checklist and switch it on.', to: '/agents', cta: 'Open agents', icon: Check },
    { done: false, title: 'Connect your phone line', body: 'Point a number at your agents, or let us set it up.', to: '/integrations', cta: 'Integrations', icon: Plug },
    { done: (calls?.length || 0) > 0, title: 'Review your first call', body: 'Outcomes and summaries appear in Calls.', to: '/calls', cta: 'Open calls', icon: Phone },
  ];
  const doneCount = steps.filter((s) => s.done).length;
  return (
    <Panel title="Get set up" actions={<span className="num text-xs text-ink-3">{doneCount}/{steps.length} done</span>} flush className="mb-6">
      <ol className="grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x [&>li]:border-line sm:[&>li:nth-child(-n+2)]:border-b lg:[&>li:nth-child(-n+2)]:border-b-0 sm:[&>li:nth-child(odd)]:border-r lg:[&>li:nth-child(odd)]:border-r-0">
        {steps.map((s, i) => (
          <li key={s.title} className="flex flex-col p-4">
            <div className="mb-2 flex items-center gap-2">
              <span
                className={cn(
                  'flex h-5 w-5 items-center justify-center rounded-full border text-2xs font-semibold',
                  s.done ? 'border-ok bg-ok text-white' : 'border-line-strong text-ink-3'
                )}
              >
                {s.done ? <Check className="h-3 w-3" strokeWidth={3} /> : i + 1}
              </span>
              <span className={cn('text-sm font-medium', s.done ? 'text-ink-3 line-through decoration-ink-3/40' : 'text-ink')}>{s.title}</span>
            </div>
            <p className="flex-1 text-sm text-ink-3">{s.body}</p>
            {!s.done && (
              <Link to={s.to} className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent-ink hover:underline">
                {s.cta} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </li>
        ))}
      </ol>
    </Panel>
  );
}

export default function Overview() {
  const navigate = useNavigate();
  const user = useSelector((s) => s.user.user);
  const { data: calls, loading: callsLoading, error: callsError, reload: reloadCalls } = useCalls();
  const { data: agents, loading: agentsLoading, error: agentsError, reload: reloadAgents } = useAgents();
  const issues = useIssues(calls, agents);

  const stats = useMemo(() => {
    if (!calls) return null;
    const w = windows(calls, 7);
    const cur = summarize(w.current);
    const prev = summarize(w.previous);
    const days = byDay(calls, 14);
    const last7 = days.slice(-7);
    return {
      cur,
      prev,
      days,
      hasPrev: prev.total > 0,
      spark: last7.map((d) => d.total),
      rateSpark: last7.map((d) => d.handledRate ?? 0),
    };
  }, [calls]);

  const agentRows = useMemo(() => {
    if (!agents) return [];
    const week = calls ? windows(calls, 7).current : [];
    const order = { live: 0, paused: 1, draft: 2 };
    return agents
      .map((a) => ({ ...a, _week: calls ? callsForAgent(week, a).length : null, _last: calls ? callsForAgent(calls, a)[0]?.createdAt : null }))
      .sort((a, b) => (order[a.status] ?? 3) - (order[b.status] ?? 3) || (b._week || 0) - (a._week || 0));
  }, [agents, calls]);

  const noCalls = !callsLoading && !callsError && calls?.length === 0;
  const firstName = user?.name?.split(' ')[0];

  return (
    <>
      <PageHeader
        eyebrow={new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
        title={firstName ? `${greeting()}, ${firstName}` : greeting()}
        description={
          agents && calls
            ? `${agents.filter((a) => a.status === 'live').length} agent${agents.filter((a) => a.status === 'live').length === 1 ? '' : 's'} live · ${fmtNumber(stats?.cur.total ?? 0)} calls in the last 7 days`
            : undefined
        }
        actions={
          <Button variant="primary" icon={Plus} to="/agents/new">
            New agent
          </Button>
        }
      />

      {/* Attention strip */}
      {issues.length > 0 && (
        <section aria-label="Needs attention" className="mb-6 overflow-hidden rounded-lg border border-line bg-surface shadow-panel">
          <div className="flex items-center gap-2 border-b border-line bg-sunken/40 px-4 py-2">
            <span className="eyebrow">Needs attention</span>
            <span className="num rounded bg-ink/[0.06] px-1 text-2xs text-ink-2">{issues.length}</span>
          </div>
          <ul className="divide-y divide-line">
            {issues.map((it) => (
              <li key={it.id}>
                <Link to={it.to} className="group flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-ink/[0.025]">
                  <it.icon className={cn('h-4 w-4 shrink-0', it.tone === 'bad' ? 'text-bad' : 'text-warn')} strokeWidth={1.75} />
                  <span className="flex-1 text-ink">{it.text}</span>
                  <span className="flex items-center gap-1 text-xs text-ink-3 group-hover:text-ink">
                    {it.cta} <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(noCalls || (agents && agents.length === 0)) && <GettingStarted agents={agents} calls={calls} />}

      {/* Readouts */}
      {callsError ? (
        <Panel className="mb-6">
          <ErrorState compact error={callsError} onRetry={reloadCalls} title="Couldn't load call metrics" />
        </Panel>
      ) : (
        <ReadoutRow className="mb-6">
          <Readout
            label="Calls · 7 days"
            loading={callsLoading}
            value={fmtNumber(stats?.cur.total)}
            delta={stats?.hasPrev ? delta(stats.cur.total, stats.prev.total) : null}
            sub={stats?.hasPrev ? 'vs prior 7 days' : 'No prior period'}
            spark={stats && <Spark values={stats.spark} />}
          />
          <Readout
            label="Handled rate"
            loading={callsLoading}
            value={fmtPct(stats?.cur.handledRate)}
            delta={stats?.hasPrev && stats.cur.handledRate !== null && stats.prev.handledRate ? delta(stats.cur.handledRate, stats.prev.handledRate) : null}
            sub={stats?.cur.total ? `${fmtNumber(stats.cur.handled)} of ${fmtNumber(stats.cur.total)}` : 'No calls yet'}
            spark={stats && <Spark values={stats.rateSpark} tone="ok" />}
          />
          <Readout
            label="Avg duration"
            loading={callsLoading}
            value={fmtDuration(stats?.cur.avgDuration)}
            sub={stats?.prev.avgDuration ? `${fmtDuration(stats.prev.avgDuration)} prior` : undefined}
          />
          <Readout
            label="Inbound / outbound"
            loading={callsLoading}
            value={
              stats ? (
                <>
                  {fmtNumber(stats.cur.inbound)}
                  <span className="text-ink-3"> / </span>
                  {fmtNumber(stats.cur.outbound)}
                </>
              ) : (
                '—'
              )
            }
            sub={stats?.cur.unhandled ? `${fmtNumber(stats.cur.unhandled)} unhandled` : undefined}
          />
        </ReadoutRow>
      )}

      <div className="mb-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <Panel
          title="Call volume"
          description="Last 14 days"
          actions={
            <div className="flex items-center gap-3 text-xs text-ink-3">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-sm bg-accent" /> All calls
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-sm bg-ok" /> Handled
              </span>
            </div>
          }
        >
          {callsLoading ? (
            <Skeleton className="h-[240px] w-full" />
          ) : callsError ? (
            <ErrorState compact error={callsError} onRetry={reloadCalls} />
          ) : stats?.days.some((d) => d.total) ? (
            <TrendChart
              height={240}
              data={stats.days}
              series={[
                { key: 'total', name: 'All calls', tone: 'accent' },
                { key: 'handled', name: 'Handled', tone: 'ok' },
              ]}
            />
          ) : (
            <EmptyState compact icon={Phone} title="No calls in the last 14 days" description="The chart fills in as your agents make and take calls." className="h-[240px]" />
          )}
        </Panel>

        <Panel title="Agents" actions={<Button size="sm" variant="ghost" to="/agents" iconRight={ArrowRight}>All</Button>} flush>
          {agentsError ? (
            <ErrorState compact error={agentsError} onRetry={reloadAgents} />
          ) : agentsLoading ? (
            <div className="space-y-3 p-4">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : agentRows.length === 0 ? (
            <EmptyState compact icon={Bot} title="No agents yet" action={<Button size="sm" variant="primary" to="/agents/new">Create agent</Button>} />
          ) : (
            <ul className="max-h-[300px] divide-y divide-line overflow-y-auto">
              {agentRows.slice(0, 8).map((a) => (
                <li key={a._id}>
                  <Link to={`/agents/${a._id}`} className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-ink/[0.025]">
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-ink">{a.name}</div>
                      <div className="truncate text-xs text-ink-3">
                        {labelForUseCase(a.useCase)} · {a._last ? `last call ${fmtRelative(a._last)}` : 'no calls yet'}
                      </div>
                    </div>
                    <div className="text-right">
                      <AgentStatus status={a.status} />
                      <div className="num text-2xs text-ink-3">{a._week === null ? '—' : `${a._week} this week`}</div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <Panel title="Recent calls" actions={<Button size="sm" variant="ghost" to="/calls" iconRight={ArrowRight}>View all</Button>} flush>
        {callsError ? (
          <ErrorState compact error={callsError} onRetry={reloadCalls} />
        ) : (
          <DataTable
            loading={callsLoading}
            skeletonRows={5}
            rows={(calls || []).slice(0, 8)}
            rowKey={callId}
            onRowClick={(c) => navigate(`/calls/${callId(c)}`)}
            columns={[
              {
                key: 'contact',
                header: 'Contact',
                render: (c) => (
                  <span className="flex items-center gap-2">
                    <StatusDot tone={c.type === 'Inbound' ? 'info' : 'neutral'} />
                    <span className="font-medium">{contactName(c)}</span>
                  </span>
                ),
              },
              { key: 'agent', header: 'Agent', hideBelow: 'sm', render: (c) => <span className="text-ink-2">{c.agent || '—'}</span> },
              { key: 'when', header: 'When', hideBelow: 'md', render: (c) => <span className="text-ink-2">{fmtDateTime(c.createdAt)}</span> },
              { key: 'dur', header: 'Duration', align: 'right', hideBelow: 'md', render: (c) => <span className="num">{fmtDuration(c.duration)}</span> },
              { key: 'outcome', header: 'Outcome', align: 'right', render: (c) => <OutcomeBadge call={c} /> },
            ]}
            empty={<EmptyState compact icon={Phone} title="No calls yet" description="Calls appear here as soon as they're recorded." />}
          />
        )}
      </Panel>
    </>
  );
}
