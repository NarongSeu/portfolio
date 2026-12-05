import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { MERMAID_BLUEPRINT, PIPELINE_STAGES, UNDER_THE_HOOD } from '../data/portfolioData';

export default function PipelineBlueprint({ isDark }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedMermaid, setCopiedMermaid] = useState(false);

  const activeStage = PIPELINE_STAGES[activeIndex];

  const handleCopyMermaid = async () => {
    try {
      await navigator.clipboard.writeText(MERMAID_BLUEPRINT);
      setCopiedMermaid(true);
      setTimeout(() => setCopiedMermaid(false), 1800);
    } catch {
      setCopiedMermaid(false);
    }
  };

  return (
    <section
      id="pipeline"
      className={`border-y py-16 md:py-20 ${
        isDark
          ? 'border-sky-400/12 bg-[#081022]/85'
          : 'border-slate-200 bg-slate-50/90'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-2.5 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.22em]">
              <span className="text-sky-400">05</span>
              <span className="h-px w-10 bg-sky-400/70" aria-hidden="true" />
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
                CI/CD &amp; INFRASTRUCTURE BLUEPRINT
              </span>
            </div>
            <h2 className="mb-2 text-2xl font-bold tracking-tight sm:text-3xl">
              From <span className="font-mono text-sky-400">git push</span> to Verified Production
            </h2>
            <p className={`text-sm sm:text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Select any pipeline stage below to inspect build gates, immutable artifact tagging, and Draw.io / Mermaid node labels.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyMermaid}
            className={`inline-flex w-fit items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs transition ${
              isDark
                ? 'border-sky-400/20 bg-[#0a1326] text-slate-300 hover:border-sky-400/50 hover:text-sky-300'
                : 'border-slate-300 bg-white text-slate-700 hover:border-sky-400'
            }`}
          >
            {copiedMermaid ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied Mermaid</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-sky-400" />
                <span>Copy Mermaid Diagram</span>
              </>
            )}
          </button>
        </div>

        <div
          className="mb-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
          role="tablist"
          aria-label="CI/CD Pipeline Stages"
        >
          {PIPELINE_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.num}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-xl border p-3.5 text-left transition ${
                  isActive
                    ? isDark
                      ? 'border-sky-400 bg-[#0f1f3d] shadow-[0_0_0_1px_rgba(56,189,248,0.3)]'
                      : 'border-sky-500 bg-sky-50'
                    : isDark
                      ? 'border-sky-400/15 bg-[#0a1326] hover:-translate-y-0.5 hover:border-sky-400/45'
                      : 'border-slate-200 bg-white hover:-translate-y-0.5 hover:border-sky-400'
                }`}
              >
                <span className="mb-1 block font-mono text-[11px] text-sky-400">
                  STAGE {stage.num}
                </span>
                <span className="mb-0.5 block text-sm font-bold">{stage.name}</span>
                <span className={`block font-mono text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {stage.tool}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className={`mb-8 grid gap-6 rounded-2xl border p-6 lg:grid-cols-[1.2fr_0.8fr] ${
            isDark
              ? 'border-sky-400/40 bg-[#0a1326]'
              : 'border-sky-300 bg-white shadow-sm'
          }`}
          role="tabpanel"
        >
          <div>
            <span className="mb-1 block font-mono text-xs text-sky-400">
              STAGE {activeStage.num} // {activeStage.tool.toUpperCase()}
            </span>
            <h3 className="mb-2 text-xl font-bold">{activeStage.title}</h3>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {activeStage.description}
            </p>
          </div>
          <div
            className={`rounded-xl border p-4 font-mono text-xs ${
              isDark ? 'border-sky-400/15 bg-[#060c1a]' : 'border-slate-200 bg-slate-900'
            }`}
          >
            <span className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-500">
              DIAGRAM NODE LABEL (DRAW.IO / MERMAID)
            </span>
            <span className="text-sky-300">{activeStage.diagramLabel}</span>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {UNDER_THE_HOOD.map((item) => (
            <article
              key={item.index}
              className={`rounded-2xl border p-5 ${
                isDark ? 'border-sky-400/15 bg-[#0a1326]/85' : 'border-slate-200 bg-white'
              }`}
            >
              <span className="mb-1.5 block font-mono text-[11px] font-semibold text-sky-400">
                {item.index}
              </span>
              <h3 className="mb-1.5 text-base font-bold">{item.title}</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
