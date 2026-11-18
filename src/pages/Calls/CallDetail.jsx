import { FileAudio } from 'lucide-react';
import { cn } from '../../ui/cn';

// Stage labels for latency the voice runtime reports, in pipeline order.
const LATENCY_ROWS = [
  { key: 'e2e', label: 'Response time', hint: 'Caller stops talking → agent starts talking' },
  { key: 'endOfTurn', label: 'Turn detection', hint: 'Deciding the caller has finished' },
  { key: 'stt', label: 'Speech-to-text', hint: 'Final transcript after speech ends' },
  { key: 'llmTtft', label: 'LLM first token', hint: 'Model starts answering' },
  { key: 'ttsTtfb', label: 'Voice first audio', hint: 'Speech synthesis starts' },
];

const fmtSec = (v) => (Number.isFinite(v) ? `${v < 10 ? v.toFixed(2) : v.toFixed(1)}s` : '—');

const fmtClock = (iso) => {
  const d = iso ? new Date(iso) : null;
  return d && !Number.isNaN(d.getTime()) ? d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit', second: '2-digit' }) : '';
};

export function CallLatency({ latency }) {
  const rows = LATENCY_ROWS.filter((r) => latency?.[r.key]?.n);
  if (!rows.length) return null;
  return (
    <div>
      <div className="eyebrow mb-2">Latency</div>
      <div className="overflow-hidden rounded-md border border-line">
        <table className="w-full text-sm">
          <thead className="bg-sunken/60 text-2xs uppercase tracking-wide text-ink-3">
            <tr>
              <th className="px-3 py-1.5 text-left font-medium">Stage</th>
              <th className="px-2 py-1.5 text-right font-medium">Avg</th>
              <th className="px-2 py-1.5 text-right font-medium">p95</th>
              <th className="px-3 py-1.5 text-right font-medium">Max</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => {
              const s = latency[r.key];
              return (
                <tr key={r.key}>
                  <td className="px-3 py-2">
                    <div className={cn('text-ink', r.key === 'e2e' && 'font-medium')}>{r.label}</div>
                    <div className="text-2xs text-ink-3">{r.hint}</div>
                  </td>
                  <td className="num px-2 py-2 text-right text-ink">{fmtSec(s.avg)}</td>
                  <td className="num px-2 py-2 text-right text-ink-2">{fmtSec(s.p95)}</td>
                  <td className="num px-3 py-2 text-right text-ink-2">{fmtSec(s.max)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-1.5 text-2xs text-ink-3">Measured over {latency.e2e?.n ?? latency[rows[0].key].n} turns.</p>
    </div>
  );
}

export function CallTranscript({ transcript }) {
  if (!transcript?.length) {
    return (
      <div className="flex items-start gap-3 rounded-md border border-dashed border-line-strong p-3 text-sm text-ink-3">
        <FileAudio className="mt-0.5 h-4 w-4 shrink-0" />
        <p>No transcript was captured for this call. Recordings aren't stored.</p>
      </div>
    );
  }
  return (
    <div>
      <div className="eyebrow mb-2">Transcript</div>
      <ol className="space-y-2.5">
        {transcript.map((t, i) => {
          const agent = t.role === 'agent';
          return (
            <li key={i} className={cn('flex flex-col', agent ? 'items-start' : 'items-end')}>
              <div className="mb-0.5 flex items-center gap-2 px-1 text-2xs text-ink-3">
                <span className="font-medium">{agent ? 'Agent' : 'Contact'}</span>
                {t.at && <span className="num">{fmtClock(t.at)}</span>}
                {agent && Number.isFinite(t.latency?.e2e) && (
                  <span className="num" title="Response time for this turn">
                    · {fmtSec(t.latency.e2e)}
                  </span>
                )}
                {t.interrupted && <span>· interrupted</span>}
              </div>
              <p
                className={cn(
                  'max-w-[88%] whitespace-pre-wrap rounded-lg border px-3 py-2 text-sm leading-relaxed',
                  agent ? 'border-line bg-sunken/50 text-ink' : 'border-accent/25 bg-accent/10 text-ink'
                )}
              >
                {t.text}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
