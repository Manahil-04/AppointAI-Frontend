// Readiness checks shown in the builder's side panel and enforced before an
// agent can be set live. `blocking` checks must pass to go live.
import { defaultSchedule } from '../../data/agentOptions';

const PHONE = /^\+?[0-9\s\-().]{7,20}$/;

export function checkAgent(a) {
  const transferOn = a.tools?.includes('transfer_call');
  const checks = [
    { id: 'name', section: 'basics', label: 'Has a name', ok: !!a.name?.trim(), blocking: true },
    { id: 'greeting', section: 'conversation', label: 'Opening line written', ok: !!a.greeting?.trim(), blocking: true },
    {
      id: 'instructions',
      section: 'conversation',
      label: 'Instructions describe the job',
      hint: 'At least a couple of sentences.',
      ok: (a.instructions?.trim().length || 0) >= 40,
      blocking: true,
    },
    { id: 'end', section: 'actions', label: 'Can end the call', ok: !!a.tools?.includes('end_call'), blocking: false },
    {
      id: 'transfer',
      section: 'actions',
      label: 'Transfer number is valid',
      hint: 'Required when “Transfer to a person” is on.',
      ok: !transferOn || PHONE.test(a.transfer?.number || ''),
      blocking: true,
      hidden: !transferOn,
    },
    {
      id: 'hours',
      section: 'schedule',
      label: 'Calling hours set',
      // An empty schedule means the editor's defaults (weekdays 9–5) apply.
      ok: a.direction === 'inbound' || (a.schedule?.days?.length ? a.schedule.days : defaultSchedule()).some((d) => d.enabled && d.start < d.end),
      blocking: a.direction !== 'inbound',
    },
    {
      id: 'runtime',
      section: 'deploy',
      label: 'Linked to a runtime worker',
      hint: 'The worker name your voice runtime registers.',
      ok: !!a.runtimeName?.trim(),
      blocking: true,
    },
  ];
  return checks.filter((c) => !c.hidden);
}

export const blockers = (a) => checkAgent(a).filter((c) => c.blocking && !c.ok);

export const isValidPhone = (v) => PHONE.test(v || '');
