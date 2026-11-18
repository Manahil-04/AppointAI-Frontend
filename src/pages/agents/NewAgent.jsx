import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ArrowLeft, ArrowRight, Check, FilePlus2 } from 'lucide-react';
import { agentsApi } from '../../api';
import { agentsResource } from '../../api/store';
import { TEMPLATES, templateByKey } from '../../data/templates';
import { blankAgent, labelForUseCase } from '../../data/agentOptions';
import { Badge, Button, cn, Field, Input, PageHeader, Segmented } from '../../ui';

function buildFromTemplate(tpl) {
  const base = blankAgent();
  if (!tpl) return base;
  return {
    ...base,
    name: tpl.name,
    description: tpl.summary,
    useCase: tpl.useCase,
    templateKey: tpl.key,
    direction: tpl.direction,
    greeting: tpl.greeting,
    instructions: tpl.instructions,
    goals: tpl.goals,
    tools: tpl.tools,
    transfer: { enabled: !!tpl.transfer, number: '' },
  };
}

function Option({ selected, onSelect, title, meta, description, children }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        'group relative flex w-full flex-col rounded-lg border bg-surface p-4 text-left transition-[border-color,box-shadow,transform] active:translate-y-px',
        selected ? 'border-accent shadow-[0_0_0_3px_rgb(var(--accent)/0.14)]' : 'border-line shadow-panel hover:border-line-strong'
      )}
    >
      <span
        className={cn(
          'absolute right-3 top-3 flex h-4 w-4 items-center justify-center rounded-full border transition-colors',
          selected ? 'border-accent bg-accent text-on-accent' : 'border-line-strong'
        )}
        aria-hidden
      >
        {selected && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
      </span>
      <span className="pr-6 text-sm font-semibold text-ink">{title}</span>
      {meta && <span className="mt-1 flex flex-wrap gap-1.5">{meta}</span>}
      {description && <span className="mt-2 line-clamp-3 text-sm text-ink-3">{description}</span>}
      {children}
    </button>
  );
}

export default function NewAgent() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const preset = params.get('template');
  const [choice, setChoice] = useState(templateByKey(preset) ? preset : null);
  const [step, setStep] = useState(templateByKey(preset) ? 2 : 1);
  const [draft, setDraft] = useState(() => buildFromTemplate(templateByKey(preset)));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const pick = (key) => {
    setChoice(key);
    setDraft(buildFromTemplate(key === 'blank' ? null : templateByKey(key)));
  };

  const create = async (e) => {
    e.preventDefault();
    if (!draft.name.trim()) {
      setError('Give your agent a name.');
      return;
    }
    setSaving(true);
    try {
      const agent = await agentsApi.create(draft);
      agentsResource.mutate((list) => [agent, ...(list || [])]);
      toast.success('Agent created');
      navigate(`/agents/${agent._id}`, { replace: true });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        eyebrow={`Step ${step} of 2`}
        title={step === 1 ? 'How do you want to start?' : 'Name your agent'}
        description={
          step === 1
            ? 'Templates come pre-configured with instructions, actions and a greeting you can change later.'
            : 'You can change everything after creating it. New agents start as drafts and never place calls until you set them live.'
        }
      />

      {/* Step rail */}
      <ol className="mb-6 flex items-center gap-2 text-xs">
        {['Choose a starting point', 'Name & create'].map((label, i) => {
          const n = i + 1;
          const done = step > n;
          return (
            <li key={label} className="flex items-center gap-2">
              {i > 0 && <span className="h-px w-8 bg-line-strong" />}
              <span
                className={cn(
                  'flex h-5 w-5 items-center justify-center rounded-full border text-2xs font-semibold',
                  step === n ? 'border-accent bg-accent text-on-accent' : done ? 'border-ink bg-ink text-canvas' : 'border-line-strong text-ink-3'
                )}
              >
                {done ? <Check className="h-3 w-3" /> : n}
              </span>
              <span className={step === n ? 'font-medium text-ink' : 'text-ink-3'}>{label}</span>
            </li>
          );
        })}
      </ol>

      {step === 1 ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Option
              selected={choice === 'blank'}
              onSelect={() => pick('blank')}
              title="Start from scratch"
              description="An empty agent with only the end-call action enabled."
            >
              <FilePlus2 className="mt-4 h-5 w-5 text-ink-3" strokeWidth={1.5} />
            </Option>
            {TEMPLATES.map((t) => (
              <Option
                key={t.key}
                selected={choice === t.key}
                onSelect={() => pick(t.key)}
                title={t.name}
                description={t.summary}
                meta={
                  <>
                    <Badge>{labelForUseCase(t.useCase)}</Badge>
                    <Badge tone={t.direction === 'inbound' ? 'info' : 'neutral'}>{t.direction === 'inbound' ? 'Inbound' : 'Outbound'}</Badge>
                  </>
                }
              />
            ))}
          </div>
          <div className="mt-6 flex justify-between border-t border-line pt-4">
            <Button variant="ghost" icon={ArrowLeft} onClick={() => navigate(-1)}>
              Cancel
            </Button>
            <Button variant="primary" iconRight={ArrowRight} disabled={!choice} onClick={() => setStep(2)}>
              Continue
            </Button>
          </div>
        </>
      ) : (
        <form onSubmit={create} className="rounded-lg border border-line bg-surface shadow-panel">
          <div className="divide-y divide-line px-5">
            <Field inline label="Agent name" required error={error} hint="Shown to your team, not to callers.">
              {({ id }) => (
                <Input
                  id={id}
                  data-autofocus
                  autoFocus
                  value={draft.name}
                  maxLength={120}
                  onChange={(e) => {
                    setDraft({ ...draft, name: e.target.value });
                    setError(null);
                  }}
                />
              )}
            </Field>
            <Field inline label="Call direction" hint="Outbound agents place calls; inbound agents answer them.">
              <Segmented
                label="Call direction"
                value={draft.direction}
                onChange={(direction) => setDraft({ ...draft, direction })}
                options={[
                  { value: 'outbound', label: 'Outbound' },
                  { value: 'inbound', label: 'Inbound' },
                ]}
              />
            </Field>
            <Field inline label="Starting point">
              <div className="flex items-center gap-2 pt-1.5 text-sm text-ink-2">
                {choice === 'blank' || !choice ? 'Blank agent' : templateByKey(choice)?.name}
                <button type="button" className="text-xs text-ink-3 underline underline-offset-2 hover:text-ink" onClick={() => setStep(1)}>
                  Change
                </button>
              </div>
            </Field>
          </div>
          <div className="flex justify-between border-t border-line bg-sunken/40 px-5 py-3">
            <Button variant="ghost" icon={ArrowLeft} onClick={() => setStep(1)}>
              Back
            </Button>
            <Button type="submit" variant="primary" loading={saving}>
              Create draft agent
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
