import { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { cn } from './cn';

/** Resolve a token ("accent") to an rgb() string, re-reading on theme change. */
function useTokens(names) {
  const read = () => {
    const cs = getComputedStyle(document.documentElement);
    return Object.fromEntries(names.map((n) => [n, `rgb(${cs.getPropertyValue(`--${n}`).trim().split(/\s+/).join(',')})`]));
  };
  const [vals, setVals] = useState(read);
  useEffect(() => {
    const on = () => setVals(read());
    window.addEventListener('themechange', on);
    return () => window.removeEventListener('themechange', on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return vals;
}

function ChartTooltip({ active, payload, label, format }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-line bg-raised px-2.5 py-2 text-xs shadow-pop">
      <div className="mb-1 font-medium text-ink">{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center justify-between gap-4 text-ink-2">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm" style={{ background: p.color || p.stroke || p.fill }} />
            {p.name}
          </span>
          <span className="num text-ink">{format ? format(p.value, p.dataKey) : p.value}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * Area trend. series: [{ key, name, tone }] where tone is a token name.
 */
export function TrendChart({ data, series, height = 220, xKey = 'label', format, yFormat, stacked }) {
  const tokens = useTokens(['line', 'ink-3', ...series.map((s) => s.tone)]);
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 16, left: yFormat ? -8 : -16, bottom: 0 }}>
          <defs>
            {series.map((s) => (
              <linearGradient key={s.key} id={`g-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={tokens[s.tone]} stopOpacity={0.22} />
                <stop offset="100%" stopColor={tokens[s.tone]} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="2 4" />
          <XAxis dataKey={xKey} tickLine={false} axisLine={false} minTickGap={24} tickMargin={8} />
          <YAxis tickLine={false} axisLine={false} allowDecimals={false} width={yFormat ? 48 : 44} tickFormatter={yFormat} />
          <Tooltip content={<ChartTooltip format={format} />} cursor={{ stroke: tokens['ink-3'], strokeDasharray: '3 3' }} />
          {series.map((s) => (
            <Area
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.name}
              stackId={stacked ? '1' : undefined}
              stroke={tokens[s.tone]}
              strokeWidth={1.75}
              fill={`url(#g-${s.key})`}
              connectNulls
              dot={false}
              activeDot={{ r: 3.5, strokeWidth: 0 }}
              isAnimationActive={false}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BarsChart({ data, series, height = 220, xKey = 'label', format, layout = 'horizontal', stacked, yWidth = 110 }) {
  const tokens = useTokens(['ink-3', ...series.map((s) => s.tone)]);
  const vertical = layout === 'vertical';
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout={layout} margin={{ top: 8, right: 16, left: vertical ? 0 : -16, bottom: 0 }} barCategoryGap="28%">
          <CartesianGrid vertical={vertical} horizontal={!vertical} strokeDasharray="2 4" />
          {/* Recharts only finds axes that are direct children — no fragments. */}
          {vertical
            ? [
                <XAxis key="x" type="number" tickLine={false} axisLine={false} allowDecimals={false} tickFormatter={format} />,
                <YAxis key="y" type="category" dataKey={xKey} tickLine={false} axisLine={false} width={yWidth} />,
              ]
            : [
                <XAxis key="x" dataKey={xKey} tickLine={false} axisLine={false} minTickGap={16} tickMargin={8} />,
                <YAxis key="y" tickLine={false} axisLine={false} allowDecimals={false} width={44} />,
              ]}
          <Tooltip content={<ChartTooltip format={format} />} cursor={{ fill: 'rgb(127 127 127 / 0.08)' }} />
          {series.map((s, i) => (
            <Bar
              key={s.key}
              dataKey={s.key}
              name={s.name}
              stackId={stacked ? '1' : undefined}
              fill={tokens[s.tone]}
              radius={stacked && i < series.length - 1 ? 0 : vertical ? [0, 3, 3, 0] : [3, 3, 0, 0]}
              maxBarSize={vertical ? 18 : 28}
              isAnimationActive={false}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Minimal inline sparkline (SVG, no axes). */
export function Spark({ values, tone = 'accent', width = 72, height = 24, className }) {
  const nums = values.map((v) => (Number.isFinite(v) ? v : 0));
  if (nums.length < 2 || nums.every((v) => v === 0)) return null;
  const max = Math.max(...nums);
  const min = Math.min(...nums);
  const span = max - min || 1;
  const pts = nums.map((v, i) => [(i / (nums.length - 1)) * width, height - 2 - ((v - min) / span) * (height - 4)]);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className={cn('shrink-0 overflow-visible', className)} aria-hidden>
      <path d={d} fill="none" stroke={`rgb(var(--${tone}))`} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={pts.at(-1)[0]} cy={pts.at(-1)[1]} r="2" fill={`rgb(var(--${tone}))`} />
    </svg>
  );
}

/**
 * Proportional split bar — replaces pie charts.
 * parts: [{ key, label, value, tone }]
 */
export function SplitBar({ parts, format = (v) => v, showLegend = true }) {
  const total = parts.reduce((a, p) => a + (p.value || 0), 0);
  return (
    <div>
      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-sunken">
        {total > 0 &&
          parts.map((p) =>
            p.value > 0 ? (
              <div
                key={p.key}
                className="h-full first:rounded-l-full last:rounded-r-full [&:not(:last-child)]:mr-[2px]"
                style={{ width: `${(p.value / total) * 100}%`, background: `rgb(var(--${p.tone}))` }}
                title={`${p.label}: ${format(p.value)}`}
              />
            ) : null
          )}
      </div>
      {showLegend && (
        <ul className="mt-3 space-y-1.5">
          {parts.map((p) => (
            <li key={p.key} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-ink-2">
                <span className="h-2 w-2 rounded-sm" style={{ background: `rgb(var(--${p.tone}))` }} />
                {p.label}
              </span>
              <span className="num text-ink">
                {format(p.value)}
                <span className="ml-2 inline-block w-10 text-right text-ink-3">{total > 0 ? `${Math.round((p.value / total) * 100)}%` : '—'}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
