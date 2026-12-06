import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Expand,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function CertificationsSection({ isDark }) {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const handleEsc = (event) => {
      if (event.key === 'Escape') setSelectedCert(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className={`border-y py-16 md:py-24 ${
        isDark ? 'border-sky-400/12 bg-[#081022]/85' : 'border-slate-200 bg-slate-50/90'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5">
        {/* Eyebrow + Title + Verified Count Pill */}
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.22em]">
              <span className="text-sky-400">04</span>
              <span className="h-px w-10 bg-sky-400/70" aria-hidden="true" />
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
                VERIFIED CREDENTIALS
              </span>
            </div>
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Certifications</h2>
            <p
              className={`mt-2.5 max-w-xl text-sm leading-relaxed sm:text-base ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Official completion certificates validating full-stack development, Keycloak
              security, container deployment, and CI/CD engineering.
            </p>
          </div>

          <div
            className={`inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] ${
              isDark
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-emerald-200 bg-emerald-50 text-emerald-700'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            <span>{CERTIFICATIONS.length} VERIFIED CREDENTIALS</span>
          </div>
        </div>

        {/* 2-Column Flagship Certificate Cards */}
        <div className="grid gap-7 lg:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className={`card-sheen group relative flex min-w-0 flex-col overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/55 hover:shadow-[0_20px_50px_rgba(14,165,233,0.16)] ${
                isDark
                  ? 'border-sky-400/20 bg-gradient-to-br from-[#0a1428]/95 to-[#060c1a]/95'
                  : 'border-slate-200 bg-white shadow-sm'
              }`}
            >
              {/* Top Illuminated Gradient Strip */}
              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] bg-gradient-to-r from-transparent via-sky-400/75 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Clickable Certificate Preview Frame */}
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="relative block w-full overflow-hidden border-b border-sky-400/15 bg-[#050914] text-left focus:outline-none"
                aria-label={`Inspect full certificate for ${cert.title}`}
              >
                <div className="aspect-[7/5] w-full overflow-hidden bg-[#050a15] p-2.5">
                  <img
                    src={cert.image}
                    alt={`${cert.title} Certificate`}
                    loading="lazy"
                    className="h-full w-full rounded-lg object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Subtle Gradient Overlay & Zoom Prompt */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060b16]/85 via-transparent to-black/20" />
                <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/45 bg-[#060b16]/85 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider text-emerald-300 backdrop-blur-md sm:top-3.5 sm:left-3.5 sm:px-3 sm:py-1 sm:text-[10px]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  {cert.status}
                </div>
                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-[#060b16]/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-sky-300 shadow-lg backdrop-blur-md transition group-hover:border-sky-400 group-hover:text-white sm:right-3.5 sm:bottom-3.5 sm:px-3 sm:py-1.5 sm:text-[11px]">
                  <Expand className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  <span>Inspect Certificate</span>
                </span>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-sky-400">
                    {cert.code} // {cert.badge}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[11px] ${
                      isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    <Calendar className="h-3 w-3 text-sky-400" />
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{cert.title}</h3>

                <div
                  className={`mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                    <span>{cert.issuer}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Clock className="h-3 w-3 text-sky-400" />
                    {cert.duration}
                  </span>
                </div>

                {/* Validated Technical Skills */}
                <div className="mt-5 flex-1">
                  <span className="mb-2 block font-mono text-[10px] font-semibold tracking-[0.18em] text-slate-500 uppercase">
                    VALIDATED SKILLS
                  </span>
                  <ul className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    {cert.skills.map((skill) => (
                      <li
                        key={skill}
                        className={`rounded-md border px-2.5 py-1 ${
                          isDark
                            ? 'border-sky-400/18 bg-[#060c1a] text-slate-300'
                            : 'border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Signatory + View Button */}
                <div
                  className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${
                    isDark ? 'border-sky-400/12' : 'border-slate-200'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Award className="h-3.5 w-3.5 text-sky-400" />
                    <span>{cert.signatory}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                      isDark
                        ? 'border-sky-400/30 bg-sky-400/10 text-sky-300 hover:border-sky-400 hover:bg-sky-400/20'
                        : 'border-sky-200 bg-sky-50 text-sky-700 hover:border-sky-400'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>View Credential</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full-Viewport Certificate Lightbox Modal (portaled outside RevealOnScroll transform) */}
      {selectedCert &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            onClick={(event) => {
              if (event.target === event.currentTarget) setSelectedCert(null);
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-3 backdrop-blur-md sm:p-6"
          >
            <div className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-sky-400/35 bg-[#070e1d] shadow-[0_25px_70px_rgba(2,6,23,0.85)]">
              <div className="flex items-center justify-between gap-4 border-b border-sky-400/15 bg-[#0a1326] px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] font-semibold text-sky-400">
                    {selectedCert.code} // {selectedCert.date}
                  </span>
                  <h3
                    id="cert-modal-title"
                    className="truncate text-sm font-bold text-slate-100 sm:text-lg"
                  >
                    {selectedCert.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {CERTIFICATIONS.length > 1 && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          const idx = CERTIFICATIONS.findIndex((c) => c.id === selectedCert.id);
                          const prev =
                            CERTIFICATIONS[(idx - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length];
                          setSelectedCert(prev);
                        }}
                        aria-label="Previous certificate"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/20 text-slate-300 transition hover:border-sky-400/60 hover:text-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const idx = CERTIFICATIONS.findIndex((c) => c.id === selectedCert.id);
                          const next = CERTIFICATIONS[(idx + 1) % CERTIFICATIONS.length];
                          setSelectedCert(next);
                        }}
                        aria-label="Next certificate"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/20 text-slate-300 transition hover:border-sky-400/60 hover:text-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-sky-400/25 px-2.5 font-mono text-xs text-slate-300 transition hover:border-sky-400/60 hover:text-white"
                  >
                    <span>ESC</span>
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-1 items-center justify-center overflow-hidden bg-[#050914] p-3 sm:p-5">
                <img
                  src={selectedCert.image}
                  alt={`${selectedCert.title} full certificate`}
                  className="max-h-[calc(94vh-8.5rem)] w-auto max-w-full rounded-lg object-contain shadow-2xl"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sky-400/15 bg-[#0a1326]/90 px-4 py-2.5 text-xs text-slate-300 sm:px-6">
                <span>
                  <strong className="text-sky-300">Issued by:</strong> {selectedCert.issuer}
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {selectedCert.signatory}
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
