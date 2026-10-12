import { ArrowRight, AudioLines, Brain, CalendarDays, Database, Mic, Phone, Radio, Webhook } from 'lucide-react';
import { Badge, Button, PageHeader, Panel } from '../../ui';

// The voice stack the platform actually runs on. Status isn't shown because
// it can't be verified from the browser — these are configured server-side.
const STACK = [
  { name: 'LiveKit', role: 'Agent runtime', icon: Radio, body: 'Hosts agent workers and real-time audio rooms for every call.' },
  { name: 'Twilio SIP', role: 'Telephony', icon: Phone, body: 'Outbound trunk used to dial customers and transfer calls to your team.' },
  { name: 'Deepgram', role: 'Speech to text', icon: Mic, body: 'Transcribes the caller in real time so the agent can respond.' },
  { name: 'ElevenLabs', role: 'Voice', icon: AudioLines, body: 'Generates the natural-sounding voice your callers hear.' },
  { name: 'Google Gemini', role: 'Language model', icon: Brain, body: 'Reasons over the conversation and decides which actions to take.' },
];

const REQUESTABLE = [
  { name: 'Calendars & booking systems', icon: CalendarDays, body: 'Read real availability and write bookings back — Google Calendar, Outlook, practice-management or booking software.' },
  { name: 'CRMs & customer records', icon: Database, body: 'Pull contact context into calls and log outcomes against the right record.' },
  { name: 'Webhooks & custom APIs', icon: Webhook, body: 'Trigger calls from your systems and receive call results as they happen.' },
];

export default function Integrations() {
  return (
    <>
      <PageHeader title="Integrations" description="The services your agents run on, and the business systems they can connect to." />

      <Panel title="Voice platform" description="Managed by the platform and shared by every agent." flush className="mb-6">
        <ul className="divide-y divide-line">
          {STACK.map((s) => (
            <li key={s.name} className="flex items-start gap-4 px-4 py-3.5">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-sunken text-ink-2">
                <s.icon className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-ink">{s.name}</span>
                  <span className="text-xs text-ink-3">{s.role}</span>
                </div>
                <p className="mt-0.5 text-sm text-ink-3">{s.body}</p>
              </div>
              <Badge className="hidden sm:inline-flex">Platform-managed</Badge>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel
        title="Business systems"
        description="Connected for you by our team during managed setup."
        actions={
          <Button size="sm" variant="primary" to="/assistance?kind=integration" iconRight={ArrowRight}>
            Request an integration
          </Button>
        }
        flush
      >
        <ul className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {REQUESTABLE.map((r) => (
            <li key={r.name} className="p-4">
              <r.icon className="mb-3 h-5 w-5 text-ink-3" strokeWidth={1.5} />
              <div className="text-sm font-medium text-ink">{r.name}</div>
              <p className="mt-1 text-sm text-ink-3">{r.body}</p>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
