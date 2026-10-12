import { useState } from 'react';
import { ArrowDownLeft, ArrowRight, ArrowUpRight, LifeBuoy } from 'lucide-react';
import { TEMPLATE_INDUSTRIES, TEMPLATES } from '../../data/templates';
import { TOOLS, labelForUseCase } from '../../data/agentOptions';
import { Badge, Button, cn, Drawer, PageHeader, Select } from '../../ui';

function TemplateTile({ t, onOpen }) {
  const Dir = t.direction === 'inbound' ? ArrowDownLeft : ArrowUpRight;
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex flex-col rounded-lg border border-line bg-surface p-5 text-left shadow-panel transition-[border-color,box-shadow,transform] hover:border-line-strong hover:shadow-pop active:translate-y-px"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="eyebrow">{labelForUseCase(t.useCase)}</span>
        <span className={cn('flex items-center gap-1 text-2xs', t.direction === 'inbound' ? 'text-info' : 'text-ink-3')}>
          <Dir className="h-3 w-3" />
          {t.direction === 'inbound' ? 'Inbound' : 'Outbound'}
        </span>
      </div>
      <h3 className="text-md font-semibold tracking-tight text-ink">{t.name}</h3>
      <p className="mt-1.5 flex-1 text-sm text-ink-2">{t.summary}</p>
      <blockquote className="mt-4 border-l-2 border-accent/60 pl-3 text-sm italic text-ink-3 line-clamp-2">“{t.greeting}”</blockquote>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
        <span className="truncate text-xs text-ink-3">{t.industries.slice(0, 3).join(' · ')}</span>
        <span className="flex items-center gap-1 text-xs font-medium text-ink-2 group-hover:text-ink">
          Preview <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </button>
  );
}

export default function Templates() {
  const [industry, setIndustry] = useState('all');
  const [direction, setDirection] = useState('all');
  const [open, setOpen] = useState(null);
  const list = TEMPLATES.filter((t) => (industry === 'all' || t.industries.includes(industry)) && (direction === 'all' || t.direction === direction));
  const tpl = TEMPLATES.find((t) => t.key === open);

  return (
    <>
      <PageHeader
        title="Templates"
        description="Proven starting points for common calling jobs. Every template is fully editable once you create an agent from it."
        actions={
          <>
            <Select aria-label="Industry" value={industry} onChange={(e) => setIndustry(e.target.value)} className="w-[170px]">
              <option value="all">All industries</option>
              {TEMPLATE_INDUSTRIES.map((i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </Select>
            <Select aria-label="Direction" value={direction} onChange={(e) => setDirection(e.target.value)} className="w-[140px]">
              <option value="all">Any direction</option>
              <option value="outbound">Outbound</option>
              <option value="inbound">Inbound</option>
            </Select>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((t) => (
          <TemplateTile key={t.key} t={t} onOpen={() => setOpen(t.key)} />
        ))}
      </div>
      {list.length === 0 && <p className="py-10 text-center text-sm text-ink-3">No templates match these filters.</p>}

      <div className="mt-8 flex flex-col items-start gap-4 rounded-lg border border-dashed border-line-strong p-5 sm:flex-row sm:items-center">
        <LifeBuoy className="h-5 w-5 shrink-0 text-ink-3" strokeWidth={1.5} />
        <div className="flex-1">
          <div className="text-sm font-medium text-ink">Need something more specific?</div>
          <p className="text-sm text-ink-3">Our team can design a custom agent around your workflow and connect it to your systems.</p>
        </div>
        <Button to="/assistance">Request managed setup</Button>
      </div>

      <Drawer
        open={!!tpl}
        onClose={() => setOpen(null)}
        width="max-w-[560px]"
        title={tpl?.name}
        subtitle={tpl && `${labelForUseCase(tpl.useCase)} · ${tpl.direction === 'inbound' ? 'Inbound' : 'Outbound'}`}
        footer={
          tpl && (
            <div className="flex justify-end gap-2">
              <Button onClick={() => setOpen(null)}>Close</Button>
              <Button variant="primary" to={`/agents/new?template=${tpl.key}`} iconRight={ArrowRight}>
                Use template
              </Button>
            </div>
          )
        }
      >
        {tpl && (
          <div className="space-y-6">
            <p className="text-sm text-ink-2">{tpl.summary}</p>
            <div>
              <div className="eyebrow mb-2">Opening line</div>
              <div className="rounded-lg rounded-tl-sm border border-line bg-sunken/50 px-3 py-2 text-sm text-ink">{tpl.greeting}</div>
            </div>
            <div>
              <div className="eyebrow mb-2">Instructions</div>
              <pre className="whitespace-pre-wrap rounded-md border border-line bg-sunken/50 p-3 font-mono text-[12.5px] leading-relaxed text-ink">{tpl.instructions}</pre>
            </div>
            <div>
              <div className="eyebrow mb-2">Actions</div>
              <ul className="divide-y divide-line rounded-md border border-line">
                {TOOLS.filter((x) => tpl.tools.includes(x.key)).map((x) => (
                  <li key={x.key} className="px-3 py-2">
                    <div className="text-sm font-medium text-ink">{x.label}</div>
                    <div className="text-xs text-ink-3">{x.description}</div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="eyebrow mb-2">Works well for</div>
              <div className="flex flex-wrap gap-1.5">
                {tpl.industries.map((i) => (
                  <Badge key={i}>{i}</Badge>
                ))}
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </>
  );
}
