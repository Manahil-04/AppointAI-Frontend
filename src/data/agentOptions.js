// Option catalogs for the agent builder. Tool keys mirror the function tools
// implemented by the voice runtime (backend/outbound/*.py).

export const USE_CASES = [
  { value: 'confirmation', label: 'Appointment confirmation' },
  { value: 'rebooking', label: 'Rebooking & win-back' },
  { value: 'intake', label: 'Intake & onboarding' },
  { value: 'scheduling', label: 'Scheduling' },
  { value: 'notification', label: 'Status notification' },
  { value: 'custom', label: 'Custom' },
];

export const labelForUseCase = (v) => USE_CASES.find((u) => u.value === v)?.label || 'Custom';

// Use cases whose handled calls count toward "recovered" business.
export const RECOVERY_USE_CASES = ['rebooking'];

export const LANGUAGES = [
  { value: 'en-US', label: 'English (US)' },
  { value: 'en-GB', label: 'English (UK)' },
  { value: 'es-US', label: 'Spanish (US)' },
  { value: 'fr-FR', label: 'French' },
  { value: 'de-DE', label: 'German' },
];

export const TIMEZONES = [
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Berlin',
  'Asia/Karachi',
  'Asia/Dubai',
  'Australia/Sydney',
];

export const TOOLS = [
  { key: 'transfer_call', label: 'Transfer to a person', group: 'Call control', description: 'Hands the caller to your team over SIP transfer. Requires a transfer number.' },
  { key: 'end_call', label: 'End call', group: 'Call control', description: 'Lets the agent hang up politely once the conversation is complete.' },
  { key: 'check_available_slots', label: 'Check availability', group: 'Scheduling', description: 'Looks up open time slots to offer the caller.' },
  { key: 'confirm_appointment', label: 'Confirm booking', group: 'Scheduling', description: 'Marks an existing booking as confirmed.' },
  { key: 'reschedule_appointment', label: 'Reschedule booking', group: 'Scheduling', description: 'Moves a booking to a slot the caller chooses.' },
  { key: 'cancel_appointment', label: 'Cancel booking', group: 'Scheduling', description: 'Cancels a booking and offers to rebook.' },
  { key: 'get_contact_preferences', label: 'Read contact preferences', group: 'Context', description: 'Uses stored preferences (days, times, provider) to tailor offers.' },
  { key: 'record_miss_reason', label: 'Record reason for no-show', group: 'Context', description: 'Captures why a booking was missed for reporting.' },
  { key: 'check_form_status', label: 'Check form status', group: 'Intake', description: 'Sees which onboarding forms are incomplete.' },
  { key: 'provide_portal_link', label: 'Resend portal link', group: 'Intake', description: 'Re-sends the secure link to complete forms.' },
  { key: 'explain_form_sections', label: 'Explain form sections', group: 'Intake', description: 'Walks the caller through what each section needs.' },
  { key: 'collect_information_verbally', label: 'Collect details by voice', group: 'Intake', description: 'Captures required details during the call instead of the form.' },
  { key: 'schedule_follow_up', label: 'Schedule a follow-up', group: 'Intake', description: 'Books a callback at a time that suits the caller.' },
  { key: 'update_contact_status', label: 'Update contact status', group: 'Intake', description: 'Writes the outcome back to the contact record.' },
];

export const TOOL_GROUPS = [...new Set(TOOLS.map((t) => t.group))];

export const VOICES = [
  { value: 'elevenlabs:rachel', label: 'Rachel — warm, measured' },
  { value: 'elevenlabs:adam', label: 'Adam — calm, low' },
  { value: 'elevenlabs:bella', label: 'Bella — bright, friendly' },
  { value: 'elevenlabs:antoni', label: 'Antoni — clear, professional' },
];

export const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
export const DAY_LABEL = { mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' };

export const defaultSchedule = () =>
  DAYS.map((day) => ({ day, enabled: !['sat', 'sun'].includes(day), start: '09:00', end: '17:00' }));

export const STATUS_META = {
  live: { label: 'Live', tone: 'accent' },
  paused: { label: 'Paused', tone: 'warn' },
  draft: { label: 'Draft', tone: 'neutral' },
};

export function blankAgent() {
  return {
    name: 'Untitled agent',
    description: '',
    useCase: 'custom',
    templateKey: '',
    status: 'draft',
    direction: 'outbound',
    runtimeName: '',
    language: 'en-US',
    timezone: 'America/New_York',
    greeting: '',
    instructions: '',
    goals: [],
    guardrails: '',
    voice: { provider: 'elevenlabs', voiceId: 'elevenlabs:rachel', rate: 1 },
    tools: ['end_call'],
    transfer: { enabled: false, number: '' },
    schedule: { days: defaultSchedule() },
    limits: { maxDurationSec: 300, retries: 1 },
  };
}
