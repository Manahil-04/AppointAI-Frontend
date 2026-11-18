import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BarChart3, Download, FileSpreadsheet, LayoutGrid, RotateCcw } from 'lucide-react';
import { useAgents, useCalls } from '../../api/store';
import { byAgent, byDay, CALL_CSV, callsForAgent, OUTCOMES, startOfDay, summarize } from '../../lib/calls';
import { fmtDuration, fmtMoney, fmtNumber, fmtPct, safeRate } from '../../lib/metrics';
import { downloadCsv } from '../../lib/csv';
import { readPref, writePref } from '../../lib/prefs';
import { RECOVERY_USE_CASES } from '../../data/agentOptions';
import {
  BarsChart,
  Button,
  DataTable,
  EmptyState,
  ErrorState,
  Field,
  Input,
  PageHeader,
  Panel,
  Readout,
  ReadoutRow,
  Segmented,
  Skeleton,
  SplitBar,
  Tabs,
  TrendChart,
} from '../../ui';

const RANGES = [
  { value: '7', label: '7d' },
  { value: '30', label: '30d' },
  { value: '90', label: '90d' },
];

const TABS = [
  { value: 'performance', label: 'Performance' },
  { value: 'outcomes', label: 'Outcomes' },
  { value: 'recovery', label: 'Recovery' },
  { value: 'exports', label: 'Exports' },
];

const ChartEmpty = () => (
  <EmptyState compact icon={BarChart3} title="No calls in this period" description="Try a longer date range." className="min-h-[220px]" />
);

function Performance({ calls, days }) {
  const s = summarize(calls);
  const series = byDay(calls, days);
  const agents = byAgent(calls);
  const activeAgents = agents.filter((a) => a.agent !== 'Unassigned').length;
  const rateSeries = series.map((d) => ({ ...d, rate: d.handledRate === null ? null : Math.round(d.handledRate * 100) }));
  return (
    <div className="space-y-6">
      <ReadoutRow>
        <Readout label="Calls" value={fmtNumber(s.total)} sub={`${fmtNumber(s.inbound)} in · ${fmtNumber(s.outbound)} out`} />
        <Readout label="Handled rate" value={fmtPct(s.handledRate)} sub={s.total ? `${fmtNumber(s.handled)} handled` : 'No calls'} />
        <Readout label="Avg duration" value={fmtDuration(s.avgDuration)} />
        <Readout label="Agents with calls" value={fmtNumber(activeAgents)} />
      </ReadoutRow>
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Volume by direction" description="Calls per day">
          {s.total ? (
            <TrendChart
              data={series}
              stacked
              series={[
                { key: 'outbound', name: 'Outbound', tone: 'accent' },
                { key: 'inbound', name: 'Inbound', tone: 'info' },
              ]}
            />
          ) : (
            <ChartEmpty />
          )}
        </Panel>
        <Panel title="Handled rate" description="Share of calls the agent resolved, per day">
          {s.total ? (
            <TrendChart data={rateSeries} series={[{ key: 'rate', name: 'Handled', tone: 'ok' }]} format={(v) => (v === null ? '—' : `${v}%`)} yFormat={(v) => `${v}%`} />
          ) : (
            <ChartEmpty />
          )}
        </Panel>
      </div>
      <Panel title="By agent" flush>
        <DataTable
          rows={agents}
          rowKey={(r) => r.agent}
          initialSort={{ key: 'total', dir: 'desc' }}
          columns={[
            { key: 'agent', header: 'Agent', sortValue: (r) => r.agent, render: (r) => <span className="font-medium">{r.agent}</span> },
            { key: 'total', header: 'Calls', align: 'right', sortValue: (r) => r.total, render: (r) => <span className="num">{fmtNumber(r.total)}</span> },
            { key: 'rate', header: 'Handled', align: 'right', sortValue: (r) => r.handledRate, render: (r) => <span className="num">{fmtPct(r.handledRate)}</span> },
            { key: 'dur', header: 'Avg duration', align: 'right', hideBelow: 'sm', sortValue: (r) => r.avgDuration, render: (r) => <span className="num">{fmtDuration(r.avgDuration)}</span> },
            { key: 'in', header: 'In / out', align: 'right', hideBelow: 'md', render: (r) => <span className="num text-ink-2">{r.inbound} / {r.outbound}</span> },
          ]}
          empty={<EmptyState compact title="No agent activity in this period" />}
        />
      </Panel>
    </div>
  );
}

function Outcomes({ calls, days }) {
  const s = summarize(calls);
  const series = byDay(calls, days).map((d) => ({ ...d, other: d.total - d.handled }));
  const agents = byAgent(calls);
  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">
        <Panel title="Outcome mix">
          {s.total ? (
            <SplitBar
              format={fmtNumber}
              parts={[
                { key: 'handled', label: OUTCOMES.handled.label, value: s.handled, tone: 'ok' },
                { key: 'unhandled', label: OUTCOMES.unhandled.label, value: s.unhandled, tone: 'bad' },
                { key: 'silent', label: OUTCOMES.silent.label, value: s.silent, tone: 'ink-3' },
              ]}
            />
          ) : (
            <ChartEmpty />
          )}
          <p className="mt-4 border-t border-line pt-3 text-xs text-ink-3">
            <strong className="font-medium text-ink-2">Handled</strong> means the agent reported success. <strong className="font-medium text-ink-2">No conversation</strong> means the call connected but nobody spoke.
          </p>
        </Panel>
        <Panel title="Handled vs not handled" description="Per day">
          {s.total ? (
            <BarsChart
              data={series}
              stacked
              series={[
                { key: 'handled', name: 'Handled', tone: 'ok' },
                { key: 'other', name: 'Not handled', tone: 'line-strong' },
              ]}
            />
          ) : (
            <ChartEmpty />
          )}
        </Panel>
      </div>
      <Panel title="Outcomes by agent" flush>
        <DataTable
          rows={agents}
          rowKey={(r) => r.agent}
          initialSort={{ key: 'total', dir: 'desc' }}
          columns={[
            { key: 'agent', header: 'Agent', sortValue: (r) => r.agent, render: (r) => <span className="font-medium">{r.agent}</span> },
            { key: 'total', header: 'Calls', align: 'right', sortValue: (r) => r.total, render: (r) => <span className="num">{r.total}</span> },
            { key: 'handled', header: 'Handled', align: 'right', sortValue: (r) => r.handled, render: (r) => <span className="num text-ok">{r.handled}</span> },
            { key: 'unhandled', header: 'Unhandled', align: 'right', sortValue: (r) => r.unhandled, render: (r) => <span className="num text-bad">{r.unhandled}</span> },
            { key: 'silent', header: 'No conv.', align: 'right', hideBelow: 'sm', sortValue: (r) => r.silent, render: (r) => <span className="num text-ink-3">{r.silent}</span> },
            {
              key: 'bar',
              header: 'Mix',
              hideBelow: 'md',
              render: (r) => (
                <div className="w-40">
                  <SplitBar
                    showLegend={false}
                    parts={[
                      { key: 'h', label: 'Handled', value: r.handled, tone: 'ok' },
                      { key: 'u', label: 'Unhandled', value: r.unhandled, tone: 'bad' },
                      { key: 's', label: 'No conversation', value: r.silent, tone: 'ink-3' },
                    ]}
                  />
                </div>
              ),
            },
          ]}
          empty={<EmptyState compact title="No calls in this period" />}
        />
      </Panel>
    </div>
  );
}

function Recovery({ calls, agents, days }) {
  const [value, setValue] = useState(() => readPref('recovery.avgValue', ''));
  const recoveryAgents = (agents || []).filter((a) => RECOVERY_USE_CASES.includes(a.useCase));
  const recCalls = useMemo(() => {
    const ids = new Set();
    return recoveryAgents.flatMap((a) => callsForAgent(calls, a)).filter((c) => (ids.has(c._id) ? false : ids.add(c._id)));
  }, [calls, recoveryAgents]);
  const s = summarize(recCalls);
  const avg = Number(value);
  const estimate = value !== '' && Number.isFinite(avg) && avg > 0 ? s.handled * avg : null;

  if (!recoveryAgents.length) {
    return (
      <Panel>
        <EmptyState
          icon={RotateCcw}
          title="No recovery agents yet"
          description="Recovery tracks bookings won back by agents whose use case is “Rebooking & win-back”. Create one to start measuring recovered business."
          action={
            <Button variant="primary" to="/agents/new?template=rebooking">
              Create a win-back agent
            </Button>
          }
        />
      </Panel>
    );
  }

  return (
    <div className="space-y-6">
      <ReadoutRow>
        <Readout label="Recovery attempts" value={fmtNumber(s.total)} sub={`Last ${days} days`} />
        <Readout label="Bookings recovered" value={fmtNumber(s.handled)} sub="Handled win-back calls" />
        <Readout label="Recovery rate" value={fmtPct(safeRate(s.handled, s.total))} />
        <Readout label="Estimated value" value={fmtMoney(estimate)} sub={estimate === null ? 'Set an average value below' : 'Estimate · bookings × avg value'} />
      </ReadoutRow>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <Panel title="Recovered per day">
          {s.total ? <BarsChart data={byDay(recCalls, days)} series={[{ key: 'handled', name: 'Recovered', tone: 'accent' }]} /> : <ChartEmpty />}
        </Panel>
        <Panel title="Estimate settings">
          <Field label="Average value of a booking" hint="Used only to estimate recovered value on this page. Saved in this browser.">
            {({ id }) => (
              <div className="relative">
                <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-sm text-ink-3">$</span>
                <Input
                  id={id}
                  type="number"
                  min={0}
                  inputMode="decimal"
                  className="num pl-6"
                  placeholder="e.g. 120"
                  value={value}
                  onChange={(e) => {
                    setValue(e.target.value);
                    writePref('recovery.avgValue', e.target.value);
                  }}
                />
              </div>
            )}
          </Field>
          <div className="mt-4 border-t border-line pt-3">
            <div className="eyebrow mb-2">Counted agents</div>
            <ul className="space-y-1 text-sm text-ink-2">
              {recoveryAgents.map((a) => (
                <li key={a._id}>{a.name}</li>
              ))}
            </ul>
          </div>
        </Panel>
      </div>
    </div>
  );
}

function Exports({ calls, days }) {
  const stamp = new Date().toISOString().slice(0, 10);
  const items = [
    {
      title: 'Call log',
      body: 'Every call in the period with contact, agent, outcome, duration and summary.',
      count: calls.length,
      run: () => downloadCsv(`calls-${days}d-${stamp}.csv`, CALL_CSV, calls),
    },
    {
      title: 'Agent summary',
      body: 'Totals per agent: calls, handled rate, average duration, direction split.',
      count: byAgent(calls).length,
      run: () =>
        downloadCsv(
          `agents-${days}d-${stamp}.csv`,
          [
            { label: 'Agent', value: (r) => r.agent },
            { label: 'Calls', value: (r) => r.total },
            { label: 'Handled', value: (r) => r.handled },
            { label: 'Unhandled', value: (r) => r.unhandled },
            { label: 'No conversation', value: (r) => r.silent },
            { label: 'Handled rate', value: (r) => (r.handledRate === null ? '' : r.handledRate.toFixed(3)) },
            { label: 'Avg duration (s)', value: (r) => (r.avgDuration === null ? '' : Math.round(r.avgDuration)) },
            { label: 'Inbound', value: (r) => r.inbound },
            { label: 'Outbound', value: (r) => r.outbound },
          ],
          byAgent(calls)
        ),
    },
    {
      title: 'Daily summary',
      body: 'One row per day: volume, handled, direction split and average duration.',
      count: days,
      run: () =>
        downloadCsv(
          `daily-${days}d-${stamp}.csv`,
          [
            { label: 'Date', value: (r) => r.key },
            { label: 'Calls', value: (r) => r.total },
            { label: 'Handled', value: (r) => r.handled },
            { label: 'Inbound', value: (r) => r.inbound },
            { label: 'Outbound', value: (r) => r.outbound },
            { label: 'Avg duration (s)', value: (r) => (r.avgDuration === null ? '' : Math.round(r.avgDuration)) },
          ],
          byDay(calls, days)
        ),
    },
  ];
  return (
    <Panel title="Reports" description={`CSV files for the last ${days} days, generated from your call records.`} flush>
      <ul className="divide-y divide-line">
        {items.map((it) => (
          <li key={it.title} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center">
            <FileSpreadsheet className="hidden h-5 w-5 shrink-0 text-ink-3 sm:block" strokeWidth={1.5} />
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-ink">{it.title}</div>
              <div className="text-sm text-ink-3">{it.body}</div>
            </div>
            <span className="num text-xs text-ink-3">{fmtNumber(it.count)} rows</span>
            <Button icon={Download} onClick={it.run} disabled={!calls.length}>
              Download CSV
            </Button>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export default function Analytics() {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'performance';
  const range = RANGES.some((r) => r.value === params.get('range')) ? params.get('range') : '30';
  const days = Number(range);
  const { data: allCalls, loading, error, reload } = useCalls();
  const { data: agents } = useAgents();

  const calls = useMemo(() => {
    if (!allCalls) return [];
    const from = new Date(startOfDay());
    from.setDate(from.getDate() - (days - 1));
    return allCalls.filter((c) => new Date(c.createdAt) >= from);
  }, [allCalls, days]);

  const setRange = (v) => {
    const next = new URLSearchParams(params);
    next.set('range', v);
    setParams(next, { replace: true });
  };

  let body;
  if (error) body = <Panel><ErrorState error={error} onRetry={reload} title="Couldn't load analytics" /></Panel>;
  else if (loading)
    body = (
      <div className="space-y-6">
        <Skeleton className="h-[92px] w-full rounded-lg" />
        <div className="grid gap-6 xl:grid-cols-2">
          <Skeleton className="h-[300px] rounded-lg" />
          <Skeleton className="h-[300px] rounded-lg" />
        </div>
      </div>
    );
  else if (allCalls.length === 0 && tab !== 'recovery')
    body = (
      <Panel>
        <EmptyState
          icon={BarChart3}
          title="Nothing to analyse yet"
          description="Analytics are built from your call records. Once agents start calling, trends, outcomes and exports appear here."
          action={<Button icon={LayoutGrid} to="/templates">Start from a template</Button>}
        />
      </Panel>
    );
  else if (tab === 'outcomes') body = <Outcomes calls={calls} days={days} />;
  else if (tab === 'recovery') body = <Recovery calls={calls} agents={agents} days={days} />;
  else if (tab === 'exports') body = <Exports calls={calls} days={days} />;
  else body = <Performance calls={calls} days={days} />;

  return (
    <>
      <PageHeader
        title="Analytics"
        description="Trends, outcomes and recovered business across all agents."
        actions={<Segmented label="Date range" value={range} onChange={setRange} options={RANGES} />}
      />
      <Tabs param="tab" tabs={TABS} className="mb-6" />
      {body}
    </>
  );
}
