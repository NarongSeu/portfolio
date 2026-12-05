import { useState } from 'react';
import { Server, ArrowRight, Github, ArrowUpRight } from 'lucide-react';
import { LAB_EXPERIENCE, LAB_GALLERY } from '../data/portfolioData';
import CloudTopologyMap from './CloudTopologyMap';

export default function LabExperience({ isDark }) {
  const [selectedShot, setSelectedShot] = useState(LAB_GALLERY[0]);

  return (
    <section
      id="gallery"
      className={`border-y py-16 md:py-20 ${
        isDark
          ? 'border-sky-400/12 bg-[#081022]/85'
          : 'border-slate-200 bg-slate-50/90'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-9 max-w-2xl">
          <div className="mb-2.5 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.22em]">
            <span className="text-sky-400">07</span>
            <span className="h-px w-10 bg-sky-400/70" aria-hidden="true" />
            <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
              LAB GALLERY &amp; INFRASTRUCTURE
            </span>
          </div>
          <h2 className="mb-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Hands-On Infrastructure &amp; Architecture Gallery
          </h2>
          <p className={`text-sm sm:text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Explore live topology blueprints from my AWS sandbox, self-hosted Ubuntu/Docker homelab, and production delivery work.
          </p>
        </div>

        {/* Interactive Isometric Cloud Architecture Mesh */}
        <CloudTopologyMap isDark={isDark} />

        {/* Interactive Infrastructure Gallery Showcase */}
        <div
          className={`mb-10 grid gap-6 rounded-2xl border p-6 lg:grid-cols-[0.9fr_1.1fr] ${
            isDark
              ? 'border-sky-400/30 bg-[#0a1326]'
              : 'border-slate-200 bg-white shadow-sm'
          }`}
        >
          <div className="space-y-3">
            <span className="block font-mono text-[11px] font-semibold tracking-widest text-slate-400">
              SELECT ARCHITECTURE SNAPSHOT
            </span>
            {LAB_GALLERY.map((item) => {
              const active = item.id === selectedShot.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedShot(item)}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    active
                      ? isDark
                        ? 'border-sky-400 bg-[#0f1f3d]'
                        : 'border-sky-500 bg-sky-50'
                      : isDark
                        ? 'border-sky-400/15 bg-[#060c1a] hover:border-sky-400/45'
                        : 'border-slate-200 bg-slate-50 hover:border-sky-400'
                  }`}
                >
                  <span className="block font-mono text-[10px] font-semibold text-sky-400">
                    {item.tag}
                  </span>
                  <span className="mt-1 block text-sm font-bold">{item.title}</span>
                  <span
                    className={`mt-1 block text-xs ${
                      isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {item.caption}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className={`flex flex-col justify-between rounded-xl border p-5 ${
              isDark ? 'border-sky-400/15 bg-[#060c1a]' : 'border-slate-200 bg-slate-950 text-slate-100'
            }`}
          >
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-sky-400/15 pb-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-sky-400">
                  <Server className="h-4 w-4" />
                  {selectedShot.title}
                </span>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-400">
                  VERIFIED TOPOLOGY
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {selectedShot.diagram.map((hop, idx) => (
                  <div
                    key={hop.node}
                    className="relative rounded-lg border border-sky-400/15 bg-[#0a1326] p-3.5"
                  >
                    <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-sky-400">
                      <span>HOP 0{idx + 1}</span>
                      {idx < selectedShot.diagram.length - 1 && (
                        <ArrowRight className="h-3 w-3 text-slate-500" />
                      )}
                    </div>
                    <p className="font-mono text-xs font-bold text-slate-100">{hop.node}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{hop.role}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-sky-400/15 pt-3.5 font-mono text-[11px]">
              {selectedShot.specs.map((spec) => (
                <span
                  key={spec}
                  className="rounded-md border border-sky-400/15 bg-sky-400/5 px-2.5 py-1 text-slate-300"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Lab & Experience Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {LAB_EXPERIENCE.map((item) => (
            <article
              key={item.title}
              className={`flex flex-col rounded-2xl border p-6 transition hover:border-sky-400/45 ${
                isDark ? 'border-sky-400/15 bg-[#0a1326]' : 'border-slate-200 bg-white shadow-sm'
              }`}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="font-semibold text-sky-400">{item.badge}</span>
                <span className="text-slate-500">{item.period}</span>
              </div>
              <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
              <p className={`mb-4 text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {item.summary}
              </p>
              <ul
                className={`mb-4 list-disc space-y-2 pl-4 text-xs leading-relaxed sm:text-sm ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              {item.repos?.length > 0 && (
                <div
                  className={`mt-auto flex flex-wrap gap-2.5 border-t pt-4 ${
                    isDark ? 'border-sky-400/12' : 'border-slate-200'
                  }`}
                >
                  {item.repos.map((repo) => (
                    <a
                      key={repo.url}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition ${
                        isDark
                          ? 'border-sky-400/20 bg-[#060c1a] text-sky-300 hover:border-sky-400/55 hover:bg-sky-400/10'
                          : 'border-slate-300 bg-slate-50 text-slate-700 hover:border-sky-400'
                      }`}
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>{repo.label}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
