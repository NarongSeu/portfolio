import { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { EDUCATION_ITEMS } from '../data/portfolioData';

const TRACK_FILTERS = [
  { id: 'all', label: 'All Milestones' },
  { id: 'current', label: 'Active' },
  { id: 'completed', label: 'Completed' },
];

function SchoolLogo({ type }) {
  if (type === 'istad') {
    return (
      <img
        src="/istad-logo.png"
        alt="ISTAD Logo"
        className="h-9 w-9 rounded-full object-contain"
      />
    );
  }

  if (type === 'western') {
    return (
      <img
        src="/western-logo.png"
        alt="Western University Logo"
        className="h-9 w-9 object-contain"
      />
    );
  }

  return <GraduationCap className="h-7 w-7 text-sky-500" aria-label="High School Icon" />;
}

function TimelineCard({ edu, index, isDark, activeId, onActivate }) {
  const cardRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const isLeft = index % 2 === 0;
  const isFocused = activeId === edu.id;
  const stepCode = String(index + 1).padStart(2, '0');

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.16 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative grid items-center pl-9 md:grid-cols-2 md:gap-14 md:pl-0"
    >
      {/* Illuminated Timeline Milestone Node */}
      <div
        className={`absolute top-8 left-3 z-10 grid h-7 w-7 -translate-x-1/2 place-items-center rounded-full border font-mono text-[10px] font-bold transition-all duration-500 sm:h-8 sm:w-8 md:left-1/2 ${
          revealed
            ? isDark
              ? isFocused
                ? 'scale-110 border-sky-300 bg-[#0b1b38] text-sky-200 shadow-[0_0_24px_rgba(56,189,248,0.75)]'
                : 'scale-100 border-sky-400/80 bg-[#081226] text-sky-300 shadow-[0_0_16px_rgba(56,189,248,0.45)]'
              : 'scale-100 border-sky-500 bg-white text-sky-600 shadow-[0_0_14px_rgba(14,165,233,0.4)]'
            : 'scale-75 border-slate-700 bg-slate-900 text-slate-500 opacity-50'
        }`}
        aria-hidden="true"
      >
        {edu.current && revealed && (
          <span className="absolute inset-0 animate-ping rounded-full bg-sky-400/30" />
        )}
        <span>{stepCode}</span>
      </div>

      {/* Horizontal Laser Connector Line from Spine to Card */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-12 hidden h-px w-10 transition-all duration-500 md:block ${
          isLeft
            ? 'right-1/2 mr-4 bg-gradient-to-l from-sky-400/80 to-transparent'
            : 'left-1/2 ml-4 bg-gradient-to-r from-sky-400/80 to-transparent'
        } ${revealed ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'} ${
          isFocused ? 'via-cyan-300 shadow-[0_0_10px_rgba(56,189,248,0.7)]' : ''
        }`}
      />

      {/* Alternating Card Wrapper */}
      <div
        style={{ transitionDelay: `${index * 80}ms` }}
        className={`min-w-0 transition-all duration-700 ease-out ${
          isLeft ? 'md:col-start-1 md:pr-4' : 'md:col-start-2 md:pl-4'
        } ${
          revealed
            ? 'translate-x-0 translate-y-0 opacity-100'
            : isLeft
              ? '-translate-x-6 translate-y-4 opacity-0 md:-translate-x-10 md:translate-y-0'
              : 'translate-x-6 translate-y-4 opacity-0 md:translate-x-10 md:translate-y-0'
        }`}
      >
        <article
          onMouseEnter={() => onActivate(edu.id)}
          onFocus={() => onActivate(edu.id)}
          className={`card-sheen group relative min-w-0 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-1 sm:p-6 ${
            isDark
              ? isFocused
                ? 'border-sky-400/60 bg-gradient-to-br from-[#0d1c38]/95 via-[#081226]/95 to-[#060b16]/95 shadow-[0_20px_50px_rgba(14,165,233,0.18)]'
                : 'border-sky-400/20 bg-gradient-to-br from-[#0a152b]/95 via-[#070f20]/95 to-[#060b16]/95 hover:border-sky-400/55 hover:shadow-[0_18px_45px_rgba(14,165,233,0.14)]'
              : 'border-slate-200 bg-white shadow-sm hover:border-sky-400/70'
          }`}
        >
          {/* Subtle Blueprint Dot Grid Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'radial-gradient(rgba(56, 189, 248, 0.16) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
              maskImage: 'linear-gradient(to bottom, black 10%, transparent 75%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 10%, transparent 75%)',
            }}
          />

          {/* Top Gradient Accent Beam + Corner Telemetry Brackets */}
          <div
            className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/80 to-transparent transition-opacity duration-300 ${
              isFocused ? 'opacity-100' : 'opacity-45 group-hover:opacity-100'
            }`}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-2.5 h-2.5 w-2.5 rounded-tl border-t border-l border-sky-400/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-2.5 h-2.5 w-2.5 rounded-tr border-t border-r border-sky-400/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 rounded-bl border-b border-l border-sky-400/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 bottom-2.5 h-2.5 w-2.5 rounded-br border-r border-b border-sky-400/35"
          />

          {/* Faint Watermark Index */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute right-5 bottom-2 font-mono text-6xl font-black select-none ${
              isDark ? 'text-sky-400/[0.04]' : 'text-sky-500/[0.06]'
            }`}
          >
            {stepCode}
          </span>

          <div className="relative z-10">
            {/* Top Bar: School Emblem + Credential Level + Status Badges */}
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white p-1.5 ring-1 ring-sky-400/35 shadow-[0_8px_22px_rgba(14,165,233,0.2)] transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12">
                  <SchoolLogo type={edu.logoType} />
                </div>

                <div className="min-w-0 flex-1">
                  {edu.level && (
                    <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-sky-400 uppercase">
                      {edu.level}
                    </p>
                  )}
                  <div className="mt-1 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-slate-400">
                    <span className="inline-flex shrink-0 items-center gap-1">
                      <MapPin className="h-3 w-3 text-sky-400/80" />
                      {edu.location}
                    </span>
                    {edu.url && (
                      <>
                        <span className="text-slate-600">·</span>
                        <a
                          href={edu.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-w-0 max-w-full items-center gap-1 text-sky-300 transition hover:text-sky-200 hover:underline"
                        >
                          <span className="truncate">{edu.shortDomain}</span>
                          <ExternalLink className="h-2.5 w-2.5 shrink-0" />
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] ${
                    isDark
                      ? 'border-sky-400/20 bg-[#060c1a]/90 text-slate-300'
                      : 'border-slate-200 bg-slate-100 text-slate-700'
                  }`}
                >
                  <Calendar className="h-3 w-3 text-sky-400" />
                  <span>{edu.period}</span>
                </span>

                {edu.current ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/12 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-400 uppercase">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Current
                  </span>
                ) : (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase ${
                      isDark
                        ? 'border-sky-400/20 bg-sky-400/10 text-sky-300'
                        : 'border-sky-200 bg-sky-50 text-sky-700'
                    }`}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    Completed
                  </span>
                )}
              </div>
            </div>

            {/* Institution Name & Executive Summary */}
            <h3 className="text-lg leading-snug font-bold tracking-tight sm:text-xl">
              {edu.institution}
            </h3>

            {edu.summary && (
              <p
                className={`mt-2 text-xs leading-relaxed sm:text-[13px] ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {edu.summary}
              </p>
            )}

            {/* Structured Program Rows */}
            <ul className="mt-4 space-y-2">
              {edu.programs.map((prog) => {
                const isInProgress = prog.includes('(In Progress)');
                const cleanTitle = prog.replace(' (In Progress)', '');
                return (
                  <li
                    key={prog}
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors sm:flex-nowrap sm:px-3.5 sm:text-sm ${
                      isDark
                        ? 'border-sky-400/15 bg-[#060c1a]/85 text-slate-200 group-hover:border-sky-400/30'
                        : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-2 sm:items-center sm:gap-2.5">
                      <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400 sm:mt-0" />
                      <span className="leading-snug">{cleanTitle}</span>
                    </div>

                    {isInProgress ? (
                      <span className="shrink-0 rounded-full border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-300 uppercase">
                        In Progress
                      </span>
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400/80" />
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </article>
      </div>
    </div>
  );
}

export default function EducationSection({ isDark }) {
  const timelineRef = useRef(null);
  const [beamProgress, setBeamProgress] = useState(18);
  const [filter, setFilter] = useState('all');
  const [activeId, setActiveId] = useState(EDUCATION_ITEMS[0]?.id ?? 'istad');

  const filteredItems = EDUCATION_ITEMS.filter((item) => {
    if (filter === 'current') return item.current;
    if (filter === 'completed') return !item.current;
    return true;
  });

  useEffect(() => {
    const updateBeam = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.65;
      const pct = Math.min(
        100,
        Math.max(12, Math.round(((viewMid - rect.top) / rect.height) * 100))
      );
      setBeamProgress(pct);
    };

    updateBeam();
    window.addEventListener('scroll', updateBeam, { passive: true });
    return () => window.removeEventListener('scroll', updateBeam);
  }, [filteredItems.length]);

  return (
    <section
      id="education"
      className={`relative overflow-hidden border-y py-16 md:py-24 ${
        isDark ? 'border-sky-400/12 bg-[#060c1a]/90' : 'border-slate-200 bg-slate-50/90'
      }`}
    >
      {/* Atmospheric Radial Depth Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-sky-500/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5">
        {/* Header Row + Interactive Filter Controls */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.22em]">
              <span className="text-sky-400">02</span>
              <span className="h-px w-10 bg-sky-400/70" aria-hidden="true" />
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
                ACADEMIC BACKGROUND
              </span>
            </div>
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Education</h2>
            <p
              className={`mt-3 max-w-xl text-sm leading-relaxed sm:text-base ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Combining formal computer science fundamentals with specialized full-stack and DevOps
              engineering training.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Filter Tabs */}
            <div
              className={`inline-flex items-center rounded-xl border p-1 font-mono text-[11px] ${
                isDark
                  ? 'border-sky-400/20 bg-[#081022]/90'
                  : 'border-slate-200 bg-white shadow-sm'
              }`}
              role="tablist"
              aria-label="Filter education milestones"
            >
              {TRACK_FILTERS.map((tab) => {
                const isSelected = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-lg px-3 py-1.5 transition ${
                      isSelected
                        ? 'bg-gradient-to-r from-sky-500 to-blue-600 font-semibold text-white shadow-[0_4px_14px_rgba(14,165,233,0.35)]'
                        : isDark
                          ? 'text-slate-400 hover:text-slate-200'
                          : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              className={`hidden items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-[11px] sm:inline-flex ${
                isDark
                  ? 'border-sky-400/20 bg-[#081022]/90 text-slate-300'
                  : 'border-slate-200 bg-white text-slate-700 shadow-sm'
              }`}
            >
              <Award className="h-3.5 w-3.5 text-sky-400" />
              <span>2017 – 2026</span>
            </div>
          </div>
        </div>

        {/* Alternating Center Vertical Timeline with Scroll-Driven Laser Beam */}
        <div ref={timelineRef} className="relative">
          {/* Static Background Spine Track */}
          <div
            className={`absolute top-2 bottom-2 left-3 w-px md:left-1/2 md:-translate-x-1/2 ${
              isDark ? 'bg-sky-400/15' : 'bg-slate-300'
            }`}
            aria-hidden="true"
          />

          {/* Active Scroll-Driven Laser Beam + Traveling Spark */}
          <div
            style={{ height: `${beamProgress}%` }}
            className="pointer-events-none absolute top-2 left-3 w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-500 via-sky-400 to-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.8)] transition-[height] duration-150 md:left-1/2"
            aria-hidden="true"
          >
            <span className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-cyan-200 shadow-[0_0_14px_#38bdf8]" />
          </div>

          <div className="space-y-10 md:space-y-12">
            {filteredItems.map((edu, index) => (
              <TimelineCard
                key={edu.id}
                edu={edu}
                index={index}
                isDark={isDark}
                activeId={activeId}
                onActivate={setActiveId}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
