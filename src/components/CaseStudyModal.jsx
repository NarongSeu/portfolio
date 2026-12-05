import { useEffect } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-sky-400/40 bg-[#0a1326] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-sky-400/15 bg-[#070e1d] px-6 py-4">
          <div>
            <span className="font-mono text-xs font-semibold text-sky-400">
              {project.env} // {project.impact}
            </span>
            <h3 id="case-study-title" className="mt-1 text-xl font-bold text-slate-100">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 rounded-md border border-sky-400/20 px-2.5 py-1.5 font-mono text-xs text-slate-300 transition hover:border-sky-400/60 hover:text-white"
            aria-label="Close case study"
          >
            <span>ESC</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="space-y-6 p-6 text-sm">
          {project.repos?.length > 0 && (
            <div className="flex flex-wrap gap-2.5">
              {project.repos.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-sky-400/30 bg-[#060c1a] px-3.5 py-2 font-mono text-xs text-sky-300 transition hover:border-sky-400/60 hover:bg-sky-400/10"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>{repo.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          )}

          <div>
            <h4 className="mb-1.5 font-mono text-xs font-semibold text-sky-400">
              01 // EXECUTIVE SUMMARY
            </h4>
            <p className="leading-relaxed text-slate-300">{project.caseStudy.summary}</p>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-xs font-semibold text-sky-400">
              02 // BOTTLENECKS &amp; OPERATIONAL RISKS (BEFORE)
            </h4>
            <ul className="list-disc space-y-1.5 pl-5 text-slate-300">
              {project.caseStudy.bottlenecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-xs font-semibold text-sky-400">
              03 // PIPELINE &amp; INFRASTRUCTURE FLOW (AFTER)
            </h4>
            <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-sky-400/15 bg-[#060c1a] p-4 font-mono text-xs leading-relaxed text-sky-200">
              {project.caseStudy.flow}
            </pre>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-xs font-semibold text-sky-400">
              04 // SECURITY, RELIABILITY &amp; TRADE-OFFS
            </h4>
            <ul className="list-disc space-y-1.5 pl-5 text-slate-300">
              {project.caseStudy.tradeoffs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-xs font-semibold text-sky-400">
              05 // KEY METRICS &amp; OUTCOMES
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 font-mono text-xs text-slate-500">
                    <th className="py-2 pr-3">Metric</th>
                    <th className="py-2 pr-3">Before</th>
                    <th className="py-2 pr-3">After</th>
                    <th className="py-2">Outcome</th>
                  </tr>
                </thead>
                <tbody>
                  {project.caseStudy.metrics.map((row) => (
                    <tr key={row.label} className="border-b border-slate-800/70">
                      <td className="py-2.5 pr-3 font-medium text-slate-200">{row.label}</td>
                      <td className="py-2.5 pr-3 text-slate-400">{row.before}</td>
                      <td className="py-2.5 pr-3 text-slate-200">{row.after}</td>
                      <td className="py-2.5 font-mono font-semibold text-emerald-300">{row.delta}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
