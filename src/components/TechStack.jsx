import { useEffect, useState } from 'react';
import { Cloud, Database, LayoutTemplate, Server, Sparkles } from 'lucide-react';
import { TECH_STACK_TERMINAL } from '../data/portfolioData';

function CategoryIcon({ id }) {
  switch (id) {
    case 'frontend':
      return <LayoutTemplate className="h-4 w-4" />;
    case 'backend':
      return <Server className="h-4 w-4" />;
    case 'databases':
      return <Database className="h-4 w-4" />;
    case 'devops':
      return <Cloud className="h-4 w-4" />;
    case 'tools':
    default:
      return <Sparkles className="h-4 w-4" />;
  }
}

function StackIcon({ id }) {
  switch (id) {
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#09090b" />
          <path d="M8.5 16V8l7.5 9.5M15.5 8v5" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="#0ea5e9" />
          <ellipse cx="12" cy="12" rx="9" ry="3.4" stroke="#0ea5e9" strokeWidth="1.3" fill="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.4" transform="rotate(60 12 12)" stroke="#0ea5e9" strokeWidth="1.3" fill="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.4" transform="rotate(120 12 12)" stroke="#0ea5e9" strokeWidth="1.3" fill="none" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178c6" />
          <text x="13" y="17" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">
            TS
          </text>
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path
            d="M12 6c-2.8 0-4.5 1.4-5.2 4.2 1-1.4 2.2-1.9 3.6-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.5 2.1 2.8 0 4.5-1.4 5.2-4.2-1 1.4-2.2 1.9-3.6 1.5-.8-.2-1.3-.8-1.9-1.4C15.5 7.1 14.4 6 12 6zM6.8 12.2C4 12.2 2.3 13.6 1.6 16.4c1-1.4 2.2-1.9 3.6-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.5 2.1 2.8 0 4.5-1.4 5.2-4.2-1 1.4-2.2 1.9-3.6 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.5-2.1z"
            fill="#06b6d4"
          />
        </svg>
      );
    case 'uiux':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#0f172a" />
          <circle cx="9.5" cy="9.5" r="2.2" fill="#f43f5e" />
          <circle cx="14.5" cy="9.5" r="2.2" fill="#a855f7" />
          <circle cx="9.5" cy="14.5" r="2.2" fill="#38bdf8" />
        </svg>
      );
    case 'spring':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#6db33f" />
          <path d="M8 16c4-.8 7.5-4.2 8.5-8.5-3.5.8-7 4.2-8.5 8.5z" fill="#fff" />
        </svg>
      );
    case 'redis':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <polygon points="12,4 20.5,8 12,12 3.5,8" fill="#ef4444" />
          <polygon points="3.5,12 12,16 20.5,12 18,10.8 12,13.6 6,10.8" fill="#dc2626" />
          <polygon points="3.5,16 12,20 20.5,16 18,14.8 12,17.6 6,14.8" fill="#b91c1c" />
        </svg>
      );
    case 'websocket':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#0f172a" />
          <path
            d="M7 9.5h8.5l-2.2-2.2M17 14.5H8.5l2.2 2.2"
            stroke="#38bdf8"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    case 'postgres':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path
            d="M12 3.5c-4.5 0-7.5 2.8-7.5 6.8 0 2.8 1.4 5 3.4 6l-.4 3.2 2.5-1.4c.6.1 1.3.2 2 .2 4.5 0 7.5-2.8 7.5-6.8S16.5 3.5 12 3.5z"
            fill="#336791"
          />
          <circle cx="9.8" cy="10" r="1.1" fill="#fff" />
          <circle cx="14.2" cy="10" r="1.1" fill="#fff" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path d="M5 16c2-5.5 6.5-9 11.5-8.5-2 1.2-3 2.8-2.5 4.5 1.8.3 3.4 1.5 4.2 3.5-3.2-.5-5.5.4-7.2 2.5-1.8-1.6-3.8-2.2-6-2z" fill="#00758f" />
        </svg>
      );
    case 'docker':
    case 'dockerhub':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <rect x="6" y="9" width="2.8" height="2.4" fill="#0db7ed" />
          <rect x="9.4" y="9" width="2.8" height="2.4" fill="#0db7ed" />
          <rect x="12.8" y="9" width="2.8" height="2.4" fill="#0db7ed" />
          <rect x="9.4" y="6" width="2.8" height="2.4" fill="#0db7ed" />
          <path d="M3.5 12.5h16.5c-.7 4-3.5 6.5-8.2 6.5-4.8 0-7.8-2.5-8.3-6.5z" fill="#0db7ed" />
        </svg>
      );
    case 'kubernetes':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <polygon points="12,2.5 20,6.5 21.5,15 16,21.5 8,21.5 2.5,15 4,6.5" fill="#326ce5" />
          <circle cx="12" cy="12" r="3" stroke="#fff" strokeWidth="1.4" fill="none" />
        </svg>
      );
    case 'jenkins':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#d33833" />
          <circle cx="12" cy="10" r="4" fill="#f3d4b8" />
          <path d="M8 18c1.2-2.5 6.8-2.5 8 0" fill="#1e293b" />
        </svg>
      );
    case 'github-actions':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-zinc-900" fill="currentColor" aria-hidden="true">
          <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.6 3 8.6 7.2 10 .5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.2-3.5-1.2-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.6 1.1 1.6 1.1 1 1.6 2.5 1.1 3.1.9.1-.7.4-1.1.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.3.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.3 0c2-1.4 2.9-1.1 2.9-1.1.6 1.5.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 2v2.9c0 .3.2.6.7.5A10.5 10.5 0 0 0 22.5 12C22.5 6.2 17.8 1.5 12 1.5z" />
        </svg>
      );
    case 'argocd':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#ef7b4d" />
          <circle cx="9.8" cy="10.5" r="1.5" fill="#fff" />
          <circle cx="14.2" cy="10.5" r="1.5" fill="#fff" />
          <path d="M8.5 15c1.8 1.8 5.2 1.8 7 0" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'terraform':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <polygon points="5,4 10,6.8 10,12.4 5,9.6" fill="#7b42bc" />
          <polygon points="11,7.4 16,10.2 16,15.8 11,13" fill="#7b42bc" />
          <polygon points="17,10.2 22,7.4 22,13 17,15.8" fill="#5c4ee5" />
          <polygon points="11,14 16,16.8 16,22.4 11,19.6" fill="#7b42bc" />
        </svg>
      );
    case 'ansible':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#18181b" />
          <path d="M12 6.5L7.5 17.5h2l1.4-3.5 4.4 3.5h1.7L12 6.5z" fill="#fff" />
        </svg>
      );
    case 'sonarqube':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#4e9bcd" />
          <path d="M7 15c3-4.5 7-6 11-5" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'trivy':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path d="M12 3l8 3.5v5.5c0 4.8-3.4 8.2-8 9.5-4.6-1.3-8-4.7-8-9.5V6.5L12 3z" fill="#1904da" />
          <path d="M8.5 11.5l2.5 2.5 4.5-4.5" stroke="#38bdf8" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'linux':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#facc15" />
          <ellipse cx="12" cy="13.5" rx="4.8" ry="5.5" fill="#18181b" />
          <ellipse cx="12" cy="14" rx="3" ry="3.8" fill="#fff" />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <text x="12" y="12.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#0f172a" fontFamily="Inter, sans-serif">
            aws
          </text>
          <path d="M5 16c4 3 10 3 14-.5" stroke="#f97316" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'gcp':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="none" stroke="#4285f4" strokeWidth="3" />
          <path d="M12 3.5a8.5 8.5 0 0 1 7.3 4.2" stroke="#ea4335" strokeWidth="3" fill="none" />
          <path d="M4.7 16.2a8.5 8.5 0 0 1 0-8.4" stroke="#fbbc05" strokeWidth="3" fill="none" />
        </svg>
      );
    case 'digitalocean':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="none" stroke="#0080ff" strokeWidth="3" strokeDasharray="38 14" />
          <rect x="8.5" y="14.5" width="3" height="3" fill="#0080ff" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <rect x="5" y="5" width="14" height="14" rx="2.5" transform="rotate(45 12 12)" fill="#f05032" />
          <path d="M9.5 7.5l5 5M12 10v6.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'postman':
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#ff6c37" />
          <path d="M8.5 14.5l7-5-2.5 5.5-4.5-.5z" fill="#fff" />
        </svg>
      );
  }
}

export default function TechStack({ isDark }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [clock, setClock] = useState(() => new Date().toTimeString().slice(0, 8));

  useEffect(() => {
    const id = setInterval(() => {
      setClock(new Date().toTimeString().slice(0, 8));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const activeCategory = TECH_STACK_TERMINAL[activeIndex];
  const countStr = String(activeCategory.items.length).padStart(2, '0');
  const catPos = `${String(activeIndex + 1).padStart(2, '0')} / ${String(
    TECH_STACK_TERMINAL.length
  ).padStart(2, '0')}`;

  return (
    <section id="stack" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        {/* Header matching 03 —— WHAT I WORK WITH */}
        <div className="mb-12">
          <div className="mb-3 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.22em]">
            <span className="text-sky-400">03</span>
            <span className="h-px w-10 bg-sky-400/70" aria-hidden="true" />
            <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>WHAT I WORK WITH</span>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">My Tech Stack</h2>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[205px_1fr]">
          {/* Left Category Tabs */}
          <div className="flex flex-wrap gap-2 lg:flex-col">
            {TECH_STACK_TERMINAL.map((cat, idx) => {
              const isActive = idx === activeIndex;
              const pkgCount = String(cat.items.length).padStart(2, '0');

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative flex shrink-0 items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left font-mono text-[12px] transition lg:w-full ${
                    isActive
                      ? isDark
                        ? 'border-sky-400/50 bg-sky-500/14 text-sky-300 shadow-[0_8px_24px_rgba(14,165,233,0.18)]'
                        : 'border-sky-500 bg-sky-50 text-sky-700'
                      : isDark
                        ? 'border-sky-400/12 bg-[#0a1326]/90 text-slate-400 hover:border-sky-400/35 hover:text-slate-200'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-sky-400'
                  }`}
                >
                  {isActive && (
                    <span
                      className="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-sky-400"
                      aria-hidden="true"
                    />
                  )}
                  <span className="inline-flex items-center gap-2">
                    <CategoryIcon id={cat.id} />
                    <span className="font-medium">{cat.label}</span>
                  </span>
                  <span className="text-[10px] opacity-75">{pkgCount}</span>
                </button>
              );
            })}
          </div>

          {/* Right Interactive Terminal Window */}
          <div
            className={`min-w-0 overflow-hidden rounded-2xl border shadow-2xl ${
              isDark
                ? 'border-sky-400/20 bg-[#070e1d]/95 text-slate-100'
                : 'border-slate-300 bg-[#0a1326] text-slate-100'
            }`}
          >
            {/* Titlebar */}
            <div className="flex items-center justify-between border-b border-sky-400/15 bg-[#0a1326] px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>

              <span className="max-w-[140px] truncate rounded-md border border-sky-400/15 bg-[#060b16] px-2.5 py-0.5 font-mono text-[10px] text-slate-400 sm:max-w-none">
                {activeCategory.path}
              </span>

              <span className="font-mono text-[10px] text-slate-500">{clock}</span>
            </div>

            {/* CRT Scanline Body */}
            <div
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to bottom, rgba(56,189,248,0.025) 0px, rgba(56,189,248,0.025) 1px, transparent 1px, transparent 4px)',
              }}
              className="px-4 py-4 sm:px-6 sm:py-5"
            >
              {/* Command Prompt Header */}
              <div className="mb-3 border-b border-sky-400/12 pb-2.5 font-mono text-[12px]">
                <span className="mr-2 text-sky-400">$</span>
                <span className="font-semibold text-slate-100">ls {activeCategory.path}</span>
                <span className="ml-2 text-slate-500">— {countStr} packages</span>
              </div>

              {/* Package Rows */}
              <div key={activeCategory.id} className="divide-y divide-sky-400/10">
                {activeCategory.items.map((item, rowIdx) => (
                  <div
                    key={item.name}
                    style={{ animationDelay: `${rowIdx * 30}ms` }}
                    className="animate-row-enter group flex flex-wrap items-center justify-between gap-3 rounded-md border border-transparent px-2.5 py-1.5 transition-all duration-150 hover:border-sky-400/25 hover:bg-sky-500/12"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-[5px] bg-white p-0.5 shadow-sm transition-transform duration-200 group-hover:scale-110">
                        <StackIcon id={item.id} />
                      </span>
                      <span className="font-mono text-[12px] font-medium text-slate-200 transition-colors group-hover:text-sky-300">
                        {item.name}
                      </span>
                    </div>

                    <div className="ml-auto flex items-center gap-2 sm:gap-4">
                      {/* 10-Segment Level Bar */}
                      <div className="flex items-center gap-[2.5px] sm:gap-[3px]" aria-label={`${item.segments} out of 10`}>
                        {Array.from({ length: 10 }, (_, idx) => {
                          const filled = idx < item.segments;
                          return (
                            <span
                              key={idx}
                              className={`h-2 w-[3.5px] rounded-[1.5px] transition-all duration-150 sm:h-2.5 sm:w-[5px] ${
                                filled
                                  ? 'bg-gradient-to-t from-blue-500 to-sky-400 shadow-[0_0_5px_rgba(56,189,248,0.45)] group-hover:from-sky-400 group-hover:to-cyan-300 group-hover:shadow-[0_0_9px_rgba(56,189,248,0.8)]'
                                  : 'bg-slate-800/90 group-hover:bg-slate-700'
                              }`}
                            />
                          );
                        })}
                      </div>

                      <span className="w-16 text-right font-mono text-[9px] tracking-widest text-slate-500 transition-colors group-hover:text-slate-300 sm:w-20 sm:text-[9.5px]">
                        {item.level}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Inner Terminal Status Footer */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-sky-400/12 pt-3 font-mono text-[10px] text-slate-500">
                <span className="inline-flex items-center gap-2 text-slate-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  all systems nominal
                </span>
                <span>— last sync 2026-12-04</span>
              </div>

              <div className="mt-2 font-mono text-[11px] text-sky-400">
                <span>$ </span>
                <span className="animate-cursor inline-block h-3 w-1.5 bg-sky-400 align-middle" />
              </div>
            </div>

            {/* Bottom Frame Status Strip */}
            <div className="flex items-center justify-between border-t border-sky-400/15 bg-[#060b16] px-4 py-2 font-mono text-[10px] text-slate-500">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                online
              </span>
              <span>cat {catPos}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
