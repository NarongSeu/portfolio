import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  FileText,
  Github,
  Globe,
  Lock,
  Sparkles,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

function ProjectEmblem({ project }) {
  const isDarkLogo = project.logoTheme === 'dark';

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Ambient Radial Glow */}
      <div
        className={`pointer-events-none absolute h-40 w-64 rounded-full blur-3xl ${
          isDarkLogo ? 'bg-lime-400/20' : 'bg-sky-500/25'
        }`}
      />

      <div
        className={`relative z-10 overflow-hidden rounded-2xl border transition-transform duration-300 hover:scale-105 ${
          isDarkLogo
            ? 'border-lime-400/35 bg-black p-4 shadow-[0_18px_50px_rgba(163,230,53,0.2)]'
            : 'border-sky-200/70 bg-white/95 px-7 py-5 shadow-[0_18px_50px_rgba(14,165,233,0.3)]'
        }`}
      >
        <img
          src={project.logo || '/devsolve-logo.png'}
          alt={`${project.title} Logo`}
          className={`w-auto object-contain ${isDarkLogo ? 'h-28 rounded-xl sm:h-32' : 'h-24 sm:h-28'}`}
        />
      </div>
    </div>
  );
}

function MultiRepoMenu({ repos, isDark, buttonLabel = 'View Repo', buttonClassName }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={buttonClassName(open)}
      >
        <Github className="h-3.5 w-3.5" />
        <span>{buttonLabel}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className={`absolute bottom-full left-0 z-30 mb-2 w-64 max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-xl border p-1.5 shadow-2xl backdrop-blur-xl sm:w-72 ${
            isDark
              ? 'border-sky-400/35 bg-[#0a1326]/95 text-slate-100'
              : 'border-slate-200 bg-white text-slate-900'
          }`}
        >
          {repos.map((repo) => (
            <a
              key={repo.url}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 transition ${
                isDark ? 'hover:bg-sky-400/12' : 'hover:bg-sky-50'
              }`}
            >
              <div className="min-w-0">
                <span className="block font-mono text-xs font-semibold text-sky-400">
                  {repo.label}
                </span>
                <span
                  className={`block truncate font-mono text-[10px] ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {repo.name}
                </span>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-sky-400" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectsSection({ isDark, onSelectProject }) {
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        {/* Eyebrow + Big Heading matching 05 —— SELECTED WORK */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.22em]">
              <span className="text-sky-400">05</span>
              <span className="h-px w-10 bg-sky-400/70" aria-hidden="true" />
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>SELECTED WORK</span>
            </div>
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Featured Projects</h2>
            <p className={`mt-2.5 max-w-xl text-sm sm:text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Flagship full-stack applications and collaborative team engineering platforms.
            </p>
          </div>

          <div
            className={`inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] ${
              isDark
                ? 'border-sky-400/20 bg-[#060c1a]/90 text-slate-300'
                : 'border-slate-200 bg-white text-slate-700 shadow-sm'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            <span>{featuredProjects.length} FEATURED PROJECTS</span>
          </div>
        </div>

        {/* Flagship Featured Cards */}
        <div className="space-y-8">
          {featuredProjects.map((featuredProject, idx) => (
            <article
              key={featuredProject.id}
              className={`card-sheen group relative overflow-hidden rounded-3xl border p-6 shadow-2xl transition hover:border-sky-400/50 sm:p-8 ${
                isDark
                  ? 'border-sky-400/20 bg-gradient-to-br from-[#0a1326]/95 to-[#060c1a]/95'
                  : 'border-slate-200 bg-white'
              }`}
            >
              {/* Subtle Top Accent Bar */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/65 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr]">
                {/* Left Details */}
                <div className="min-w-0">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-500">
                        0{idx + 1} //
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-500/12 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-sky-300">
                        <Sparkles className="h-3 w-3" />
                        FEATURED
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/12 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-400">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                        {featuredProject.liveStatus || 'Live'}
                      </span>
                    </div>

                    {featuredProject.impact && (
                      <span
                        className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                          isDark
                            ? 'border-sky-400/20 bg-[#070e1d] text-sky-300'
                            : 'border-sky-200 bg-sky-50 text-sky-700'
                        }`}
                      >
                        {featuredProject.impact}
                      </span>
                    )}
                  </div>

                  <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                    {featuredProject.title}
                  </h3>

                  <p className="mt-1.5 font-mono text-xs font-medium text-sky-400 sm:text-sm">
                    {featuredProject.tagline}
                  </p>

                  <p
                    className={`mt-3.5 text-sm leading-relaxed sm:text-[15px] ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {featuredProject.subtitle}
                  </p>

                  {/* Clean Checkmark Key Capabilities */}
                  {featuredProject.highlights && (
                    <ul className="mt-4 space-y-2">
                      {featuredProject.highlights.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2.5 text-xs leading-relaxed sm:text-[13px] ${
                            isDark ? 'text-slate-300' : 'text-slate-700'
                          }`}
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Rounded Tech Stack Pills */}
                  <ul className="mt-5 flex flex-wrap gap-2 font-mono text-[11px]">
                    {featuredProject.stack.map((tech) => (
                      <li
                        key={tech}
                        className={`rounded-full border px-3 py-1 ${
                          isDark
                            ? 'border-sky-400/15 bg-sky-400/5 text-slate-300'
                            : 'border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {featuredProject.liveUrl && (
                      <a
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 font-mono text-xs font-bold text-white shadow-[0_10px_24px_rgba(14,165,233,0.35)] transition hover:-translate-y-0.5 hover:from-sky-400 hover:to-blue-500"
                      >
                        <Globe className="h-4 w-4" />
                        <span>Visit Live</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}

                    {featuredProject.repos?.length ? (
                      <MultiRepoMenu
                        repos={featuredProject.repos}
                        isDark={isDark}
                        buttonLabel="View Repo"
                        buttonClassName={(open) =>
                          !featuredProject.liveUrl
                            ? `inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 font-mono text-xs font-bold text-white shadow-[0_10px_24px_rgba(14,165,233,0.35)] transition hover:-translate-y-0.5 hover:from-sky-400 hover:to-blue-500 ${
                                open ? 'ring-2 ring-sky-300/70' : ''
                              }`
                            : `inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 font-mono text-xs font-semibold transition ${
                                open
                                  ? 'border-sky-400 bg-sky-500/15 text-sky-300'
                                  : isDark
                                    ? 'border-sky-400/20 bg-[#070e1d] text-slate-200 hover:border-sky-400/55 hover:text-white'
                                    : 'border-slate-300 bg-slate-50 text-slate-800 hover:border-sky-400'
                              }`
                        }
                      />
                    ) : (
                      <a
                        href={featuredProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 font-mono text-xs font-semibold transition ${
                          isDark
                            ? 'border-sky-400/20 bg-[#070e1d] text-slate-200 hover:border-sky-400/55 hover:text-white'
                            : 'border-slate-300 bg-slate-50 text-slate-800 hover:border-sky-400'
                        }`}
                      >
                        <Github className="h-4 w-4" />
                        <span>View Repo</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => onSelectProject(featuredProject)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 font-mono text-xs font-semibold transition ${
                        isDark
                          ? 'border-sky-400/20 bg-sky-400/8 text-sky-300 hover:border-sky-400/50'
                          : 'border-sky-200 bg-sky-50 text-sky-700'
                      }`}
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Case Study</span>
                    </button>
                  </div>
                </div>

                {/* Right: macOS Browser Preview Window */}
                <div className="min-w-0 overflow-hidden rounded-2xl border border-sky-400/25 bg-[#070d1c] shadow-2xl">
                  <div className="flex items-center justify-between gap-2 border-b border-sky-400/15 bg-[#0a1326] px-4 py-2.5">
                    <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <a
                      href={featuredProject.liveUrl || featuredProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-w-0 items-center gap-1.5 rounded-md border border-sky-400/15 bg-[#060b16] px-2.5 py-1 font-mono text-[10.5px] text-slate-300 transition hover:border-sky-400/45 hover:text-sky-300 sm:px-3 sm:text-[11px]"
                    >
                      <Lock className="h-3 w-3 shrink-0 text-emerald-400" />
                      <span className="truncate">{featuredProject.domainLabel}</span>
                    </a>
                    <span className="hidden w-8 sm:block" aria-hidden="true" />
                  </div>

                  <div className="bg-square-grid relative flex min-h-[210px] flex-col items-center justify-center p-6 sm:min-h-[280px] sm:p-8">
                    <ProjectEmblem project={featuredProject} />
                  </div>

                  {/* Preview Window Footer with Terminal Path & Direct Repo Quick Links */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sky-400/15 bg-[#060b16]/90 px-4 py-2.5 font-mono text-[11px]">
                    <span className="text-slate-500">{featuredProject.terminalPath}</span>
                    {featuredProject.repos?.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2">
                        {featuredProject.repos.map((repo) => (
                          <a
                            key={repo.url}
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded border border-sky-400/20 bg-sky-400/8 px-2 py-0.5 text-[10px] text-sky-300 transition hover:border-sky-400/50 hover:text-white"
                          >
                            <Github className="h-2.5 w-2.5" />
                            <span>{repo.label.replace(' Repo', '')}</span>
                            <ArrowUpRight className="h-2.5 w-2.5" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
