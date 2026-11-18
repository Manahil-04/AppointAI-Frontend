import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  AlertCircle,
  ArrowLeft,
  Bot,
  CheckCircle2,
  Copy,
  MoreHorizontal,
  PhoneCall,
  Trash2,
} from 'lucide-react';
import { agentsApi } from '../../api';
import { agentsResource } from '../../api/store';
import { useAsync } from '../../lib/useAsync';
import { TOOLS, labelForUseCase } from '../../data/agentOptions';
import {
  Button,
  cn,
  ConfirmDialog,
  EmptyState,
  ErrorState,
  IconButton,
  Kbd,
  Menu,
  Segmented,
  Skeleton,
  StatusDot,
  Tabs,
} from '../../ui';
import { AgentGlyph } from './parts';
import { blockers, checkAgent } from './readiness';
import {
  ActionsSection,
  ActivitySection,
  BasicsSection,
  ConversationSection,
  DeploySection,
  ScheduleSection,
  VoiceSection,
} from './BuilderSections';

const EDITABLE = [
  'name', 'description', 'useCase', 'templateKey', 'status', 'direction', 'runtimeName', 'language', 'timezone',
  'greeting', 'instructions', 'goals', 'guardrails', 'voice', 'tools', 'transfer', 'schedule', 'limits',
];
const pickEditable = (a) => Object.fromEntries(EDITABLE.filter((k) => a?.[k] !== undefined).map((k) => [k, a[k]]));

const SECTIONS = [
  { value: 'basics', label: 'Basics' },
  { value: 'conversation', label: 'Conversation' },
  { value: 'voice', label: 'Voice' },
  { value: 'actions', label: 'Actions' },
  { value: 'schedule', label: 'Schedule' },
  { value: 'deploy', label: 'Deploy' },
  { value: 'activity', label: 'Activity' },
];

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

export default function AgentBuilder() {
  const { agentId } = useParams();
  const { data: agent, loading, error, reload } = useAsync(() => {
    const cached = agentsResource.get().data?.find((a) => a._id === agentId);
    return cached ? Promise.resolve(cached) : agentsApi.get(agentId);
  }, [agentId]);

  if (loading && !agent) return <BuilderSkeleton />;
  if (error) {
    const notFound = /not found|valid mongo id/i.test(error.message);
    return notFound ? (
      <EmptyState
        icon={Bot}
        title="Agent not found"
        description="It may have been deleted, or the link is wrong."
        action={<Button to="/agents">Back to agents</Button>}
      />
    ) : (
      <ErrorState error={error} onRetry={reload} title="Couldn't load this agent" />
    );
  }
  return <Builder key={agent._id} agent={agent} />;
}

function Builder({ agent }) {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const section = params.get('section') || 'basics';
  const [saved, setSaved] = useState(() => pickEditable(agent));
  const [draft, setDraft] = useState(() => pickEditable(agent));
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const set = useCallback((patch) => setDraft((d) => ({ ...d, ...patch })), []);
  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(saved), [draft, saved]);
  const checks = useMemo(() => checkAgent(draft), [draft]);
  const blocking = useMemo(() => blockers(draft), [draft]);

  // Warn before closing the tab with unsaved edits.
  useEffect(() => {
    if (!dirty) return;
    const onUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onUnload);
    return () => window.removeEventListener('beforeunload', onUnload);
  }, [dirty]);

  const save = useCallback(
    async (next = draft) => {
      // Gate only the transition to live; an already-live agent can still be edited.
      if (next.status === 'live' && saved.status !== 'live' && blockers(next).length) {
        toast.error('Finish the go-live checklist before setting this agent live.');
        setParams((p) => {
          const n = new URLSearchParams(p);
          n.set('section', 'deploy');
          return n;
        });
        return;
      }
      setSaving(true);
      try {
        const updated = await agentsApi.update(agent._id, next);
        const clean = pickEditable(updated);
        setSaved(clean);
        setDraft(clean);
        agentsResource.mutate((list) => (list || []).map((a) => (a._id === updated._id ? updated : a)));
        toast.success('Changes saved');
      } catch (err) {
        toast.error(err.message);
      } finally {
        setSaving(false);
      }
    },
    [agent._id, draft, saved.status, setParams]
  );

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (dirty && !saving) save();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dirty, saving, save]);

  const setStatus = (status) => {
    if (status === 'live' && blocking.length) {
      toast.warn(`${blocking.length} checklist item${blocking.length > 1 ? 's' : ''} left before going live.`);
      setParams((p) => {
        const n = new URLSearchParams(p);
        n.set('section', 'deploy');
        return n;
      });
      return;
    }
    // Status changes save immediately — they're operational, not drafts.
    const next = { ...draft, status };
    setDraft(next);
    save(next);
  };

  const duplicate = async () => {
    try {
      const copy = await agentsApi.duplicate(agent._id);
      agentsResource.mutate((list) => [copy, ...(list || [])]);
      toast.success('Agent duplicated');
      navigate(`/agents/${copy._id}`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const remove = async () => {
    setDeleting(true);
    try {
      await agentsApi.remove(agent._id);
      agentsResource.mutate((list) => (list || []).filter((a) => a._id !== agent._id));
      toast.success('Agent deleted');
      navigate('/agents', { replace: true });
    } catch (err) {
      toast.error(err.message);
      setDeleting(false);
    }
  };

  const sectionBody = {
    basics: <BasicsSection draft={draft} set={set} />,
    conversation: <ConversationSection draft={draft} set={set} />,
    voice: <VoiceSection draft={draft} set={set} />,
    actions: <ActionsSection draft={draft} set={set} />,
    schedule: <ScheduleSection draft={draft} set={set} />,
    deploy: <DeploySection draft={draft} set={set} checks={checks} onGoLive={() => setStatus('live')} />,
    activity: <ActivitySection agent={{ ...agent, ...saved }} />,
  }[section] || <BasicsSection draft={draft} set={set} />;

  const issueCount = (key) => checks.filter((c) => c.section === key && !c.ok && c.blocking).length || null;

  return (
    <div className="-mt-6 md:-mt-8">
      {/* Console header */}
      <div className="sticky top-14 z-20 -mx-4 border-b border-line bg-canvas/90 px-4 py-3 backdrop-blur-md md:-mx-6 md:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <IconButton icon={ArrowLeft} label="Back to agents" onClick={() => navigate('/agents')} />
          <AgentGlyph name={draft.name} />
          <div className="min-w-0 flex-1">
            <input
              value={draft.name}
              onChange={(e) => set({ name: e.target.value })}
              aria-label="Agent name"
              maxLength={120}
              className="w-full max-w-md truncate rounded bg-transparent px-1 -ml-1 text-md font-semibold text-ink hover:bg-ink/[0.04] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
            <div className="flex min-w-0 items-center gap-2 whitespace-nowrap text-xs text-ink-3">
              <span className="truncate">{labelForUseCase(draft.useCase)}</span>
              <span>·</span>
              <span>{draft.direction === 'inbound' ? 'Inbound' : 'Outbound'}</span>
              {draft.runtimeName && (
                <span className="hidden items-center gap-2 sm:flex">
                  <span>·</span>
                  <code className="num">{draft.runtimeName}</code>
                </span>
              )}
            </div>
          </div>
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <Segmented
              size="sm"
              label="Agent status"
              value={saved.status}
              onChange={setStatus}
              options={[
                { value: 'draft', label: 'Draft' },
                { value: 'paused', label: 'Paused' },
                { value: 'live', label: 'Live' },
              ]}
            />
            <div className="ml-auto flex items-center gap-2 sm:ml-0">
              {dirty && (
                <Button variant="ghost" size="sm" onClick={() => setDraft(saved)} disabled={saving}>
                  Discard
                </Button>
              )}
              <Button variant={dirty ? 'primary' : 'secondary'} size="sm" onClick={() => save()} disabled={!dirty} loading={saving} title={`Save (${isMac ? '⌘' : 'Ctrl'}+S)`}>
                {dirty ? 'Save changes' : 'Saved'}
              </Button>
              <Menu
                trigger={({ toggle }) => <IconButton icon={MoreHorizontal} label="More actions" onClick={toggle} />}
                items={[
                  { label: 'Duplicate', icon: Copy, onClick: duplicate },
                  'divider',
                  { label: 'Delete agent', icon: Trash2, danger: true, onClick: () => setConfirmDelete(true) },
                ]}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-8 pt-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <Tabs
            param="section"
            tabs={SECTIONS.map((s) => ({ ...s, badge: issueCount(s.value) }))}
          />
          <div>{sectionBody}</div>
        </div>
        <TestPanel draft={draft} checks={checks} onJump={(s) => setParams({ section: s })} dirty={dirty} />
      </div>

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={remove}
        loading={deleting}
        danger
        title={`Delete “${saved.name}”?`}
        description="The agent's configuration is removed. Existing call records are kept."
        confirmLabel="Delete agent"
      />
    </div>
  );
}

function TestPanel({ draft, checks, onJump, dirty }) {
  const enabledTools = TOOLS.filter((t) => draft.tools?.includes(t.key));
  const pending = checks.filter((c) => !c.ok);
  return (
    <aside className="space-y-4 lg:sticky lg:top-[136px] lg:self-start">
      <section className="overflow-hidden rounded-lg border border-line bg-surface shadow-panel">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <h2 className="text-sm font-semibold">Call preview</h2>
          <span className="eyebrow">Script</span>
        </div>
        <div className="space-y-3 bg-sunken/40 p-4">
          <div className="flex items-center gap-2 text-2xs text-ink-3">
            <StatusDot tone={draft.status === 'live' ? 'accent' : 'neutral'} live={draft.status === 'live'} />
            {draft.direction === 'inbound' ? 'Caller dials in' : 'Agent places call'} · {draft.language}
          </div>
          <div className="max-w-[92%] rounded-lg rounded-tl-sm border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-ink">
            {draft.greeting?.trim() || <span className="text-ink-3">No opening line yet.</span>}
          </div>
          {draft.goals?.length > 0 && (
            <div>
              <div className="eyebrow mb-1">Aims to</div>
              <ul className="space-y-0.5 text-sm text-ink-2">
                {draft.goals.map((g) => (
                  <li key={g} className="flex gap-2">
                    <span className="text-ink-3">→</span>
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <div className="eyebrow mb-1">Can</div>
            {enabledTools.length ? (
              <div className="flex flex-wrap gap-1">
                {enabledTools.map((t) => (
                  <span key={t.key} className="rounded border border-line bg-surface px-1.5 py-0.5 text-2xs text-ink-2">
                    {t.label}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-ink-3">No actions enabled.</p>
            )}
          </div>
        </div>
        <div className="border-t border-line p-4">
          <Button className="w-full" icon={PhoneCall} disabled title="Not available yet">
            Place test call
          </Button>
          <p className="mt-2 text-xs text-ink-3">
            Test calls aren't connected yet — the voice runtime is started outside this app. Ask{' '}
            <Link to="/assistance" className="underline underline-offset-2 hover:text-ink">
              managed setup
            </Link>{' '}
            to run one for you.
          </p>
        </div>
      </section>

      <section className="rounded-lg border border-line bg-surface shadow-panel">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <h2 className="text-sm font-semibold">Readiness</h2>
          <span className="num text-xs text-ink-3">
            {checks.filter((c) => c.ok).length}/{checks.length}
          </span>
        </div>
        <ul className="p-2">
          {checks.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onJump(c.section)}
                className="flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-sm hover:bg-ink/[0.04]"
              >
                {c.ok ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-ok" />
                ) : (
                  <AlertCircle className={cn('h-4 w-4 shrink-0', c.blocking ? 'text-warn' : 'text-ink-3')} />
                )}
                <span className={cn('flex-1', c.ok ? 'text-ink-3' : 'text-ink')}>{c.label}</span>
              </button>
            </li>
          ))}
        </ul>
        {dirty && pending.length === 0 && (
          <p className="border-t border-line px-4 py-2.5 text-xs text-ink-3">
            All set — save your changes. <Kbd>{isMac ? '⌘' : 'Ctrl'}</Kbd> <Kbd>S</Kbd>
          </p>
        )}
      </section>
    </aside>
  );
}

function BuilderSkeleton() {
  return (
    <div aria-busy="true">
      <div className="mb-6 flex items-center gap-3">
        <Skeleton className="h-8 w-8" />
        <Skeleton className="h-6 w-56" />
        <Skeleton className="ml-auto h-7 w-48" />
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
        <Skeleton className="h-80 w-full rounded-lg" />
      </div>
    </div>
  );
}
