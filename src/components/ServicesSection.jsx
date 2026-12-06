import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Boxes,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Radio,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const SERVICE_ICONS = {
  '01': Code2,
  '02': GitBranch,
  '03': Boxes,
  '04': Cloud,
  '05': Radio,
  '06': Database,
  '07': Activity,
  '08': ShieldCheck,
  '09': Sparkles,
};

export default function ServicesSection({ isDark }) {
  const [activeCode, setActiveCode] = useState('01');

  return (
    <section id="services" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        {/* Clean Header */}
        <div className="mb-10 max-w-2xl">
          <div className="mb-2.5 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.22em]">
            <span className="text-sky-400">06</span>
            <span className="h-px w-10 bg-sky-400/70" aria-hidden="true" />
            <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
              CORE CAPABILITIES
            </span>
          </div>
          <h2 className="mb-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Specializations
          </h2>
          <p className={`text-sm sm:text-base ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Clear, production-tested capabilities across full-stack delivery, DevOps automation,
            cloud infrastructure, and platform security.
          </p>
        </div>

        {/* High-Contrast 3x3 Numbered Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const isHighlighted = activeCode === service.code;
            const Icon = SERVICE_ICONS[service.code] || Code2;
            return (
              <article
                key={service.code}
                onMouseEnter={() => setActiveCode(service.code)}
                onFocus={() => setActiveCode(service.code)}
                className={`card-sheen group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? isHighlighted
                      ? 'border-sky-400/55 bg-gradient-to-br from-[#0b1830] to-[#070f20] shadow-[0_18px_42px_rgba(14,165,233,0.16)]'
                      : 'border-sky-400/20 bg-gradient-to-br from-[#0a1326]/95 to-[#060c1a]/95 hover:border-sky-400/50'
                    : isHighlighted
                      ? 'border-sky-400 bg-white shadow-md'
                      : 'border-slate-200 bg-white shadow-sm hover:border-sky-300'
                }`}
              >
                {/* Top Illuminated Accent Line */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-500 transition-opacity duration-300 ${
                    isHighlighted ? 'opacity-100' : 'opacity-30 group-hover:opacity-100'
                  }`}
                />

                {/* Top Header: High-Contrast Number + Hairline + Domain Icon Badge */}
                <div className="mb-4 flex items-center gap-3">
                  <span
                    className={`font-mono text-2xl font-bold tracking-tight transition-colors duration-300 ${
                      isHighlighted
                        ? 'text-sky-400'
                        : isDark
                          ? 'text-sky-400/75 group-hover:text-sky-300'
                          : 'text-sky-600'
                    }`}
                  >
                    {service.code}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-px flex-1 transition-colors duration-300 ${
                      isHighlighted
                        ? 'bg-sky-400/40'
                        : isDark
                          ? 'bg-sky-400/18 group-hover:bg-sky-400/35'
                          : 'bg-slate-200'
                    }`}
                  />
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-colors ${
                      isHighlighted
                        ? 'border-sky-400/45 bg-sky-400/15 text-sky-300'
                        : isDark
                          ? 'border-sky-400/20 bg-[#060c1a] text-sky-400 group-hover:border-sky-400/45'
                          : 'border-sky-200 bg-sky-50 text-sky-600'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                {/* Title & Crisp Readable Description */}
                <h3 className="mb-2 text-lg font-bold tracking-tight">{service.title}</h3>
                <p
                  className={`mb-5 text-xs leading-relaxed sm:text-sm ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {service.description}
                </p>

                {/* Crisp Bordered Stack Pills */}
                <div
                  className={`mt-auto border-t pt-4 ${
                    isDark ? 'border-sky-400/15' : 'border-slate-200'
                  }`}
                >
                  <span className="mb-2.5 block font-mono text-[10px] font-semibold tracking-[0.2em] text-slate-400 uppercase">
                    CORE STACK
                  </span>
                  <ul className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    {service.stack.map((tech) => (
                      <li
                        key={tech}
                        className={`rounded-md border px-2.5 py-1 transition-colors ${
                          isDark
                            ? 'border-sky-400/20 bg-[#060c1a] text-sky-200 group-hover:border-sky-400/35'
                            : 'border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Sleek Bottom Contact Callout Bar */}
        <div className="mt-10 flex justify-center">
          <a
            href="#contact"
            className={`group inline-flex flex-wrap items-center justify-center gap-3 rounded-full border px-5 py-2.5 font-mono text-xs transition ${
              isDark
                ? 'border-sky-400/20 bg-[#081022]/90 text-slate-300 hover:border-sky-400/55 hover:text-white'
                : 'border-slate-200 bg-white text-slate-700 shadow-sm hover:border-sky-400'
            }`}
          >
            <span className="tracking-wider uppercase">
              Have a project that doesn&apos;t fit a box?
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-sky-400 group-hover:text-sky-300">
              <span>LET&apos;S TALK</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
