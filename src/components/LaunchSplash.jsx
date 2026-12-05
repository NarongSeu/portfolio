import { useEffect, useState } from 'react';
import { Check, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const PIPELINE_STEPS = [
  { label: 'Docker', threshold: 18, log: '[build] multi-stage alpine image verified (215 MB)' },
  { label: 'Kubernetes', threshold: 38, log: '[k8s] rollout status deployment/portfolio -> healthy' },
  { label: 'AWS', threshold: 58, log: '[aws] ec2 + private rds health probe 200 OK' },
  { label: 'Terraform', threshold: 78, log: '[iac] remote state locked · 0 drift detected' },
  { label: 'GitHub Actions', threshold: 94, log: '[ci/cd] pipeline #142 passed · traffic cutover live' },
];

export default function LaunchSplash({ isOpen, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [closing, setClosing] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const finishSplash = () => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onComplete();
    }, 320);
  };

  useEffect(() => {
    if (!isOpen) {
      setProgress(0);
      setClosing(false);
      return undefined;
    }

    setProgress(2);
    setClosing(false);
    const start = performance.now();
    const duration = 2200;
    let rafId;
    let doneTimer;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        doneTimer = setTimeout(finishSplash, 280);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') finishSplash();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(doneTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const visibleLogs = PIPELINE_STEPS.filter((step) => progress >= step.threshold);
  const activeStep =
    [...PIPELINE_STEPS].reverse().find((step) => progress >= step.threshold) || PIPELINE_STEPS[0];

  return (
    <div
      onClick={finishSplash}
      role="dialog"
      aria-modal="true"
      aria-label="Deployment launch console"
      className={`bg-square-grid fixed inset-0 z-50 flex items-center justify-center bg-[#060b16] px-4 text-slate-100 select-none transition-all duration-300 ${
        closing ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      {/* Dual Midnight Navy & Sky-Blue Glows */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/22 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 left-1/2 h-[220px] w-[360px] -translate-x-1/2 rounded-full bg-blue-600/18 blur-[110px]"
        aria-hidden="true"
      />

      {/* Glassmorphic Flight-Deck Console Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-sky-400/20 bg-[#0a1326]/92 p-6 shadow-[0_30px_90px_rgba(2,6,23,0.85)] backdrop-blur-xl sm:p-8"
      >
        <div className="mb-6 flex items-center justify-between border-b border-sky-400/15 pb-3 font-mono text-[10px] tracking-widest text-slate-400">
          <span className="inline-flex items-center gap-2 font-semibold text-sky-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" />
            PRE-FLIGHT SEQUENCE // V2.0
          </span>
          <span>REGION: {PROFILE.region}</span>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="relative mb-5 grid h-28 w-28 place-items-center">
            <svg
              viewBox="0 0 120 120"
              className="animate-radar pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <circle
                cx="60"
                cy="60"
                r="55"
                fill="none"
                stroke="rgba(56,189,248,0.45)"
                strokeWidth="1.5"
                strokeDasharray="24 14 8 14"
              />
            </svg>

            <div className="h-22 w-22 overflow-hidden rounded-full border-2 border-sky-300/90 bg-[#1850a8] shadow-[0_0_28px_rgba(56,189,248,0.35)]">
              {!avatarError ? (
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  onError={() => setAvatarError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="grid h-full w-full place-items-center font-mono text-xl font-bold text-white">
                  {PROFILE.initials}
                </div>
              )}
            </div>

            <span
              className="absolute right-2 bottom-2 h-4 w-4 rounded-full border-2 border-[#0a1326] bg-emerald-400 shadow-[0_0_10px_#34d399]"
              aria-hidden="true"
            />
          </div>

          <div className="relative mb-4 flex items-center justify-center">
            <div className="animate-rocket-hover relative">
              <svg
                width="74"
                height="74"
                viewBox="0 0 84 84"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="drop-shadow-[0_0_18px_rgba(56,189,248,0.45)]"
              >
                <defs>
                  <linearGradient id="v2Hull" x1="32" y1="12" x2="52" y2="56" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#cbd5e1" />
                  </linearGradient>
                  <linearGradient id="v2Exhaust" x1="42" y1="58" x2="42" y2="80" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#e0f2fe" />
                    <stop offset="45%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <g transform="rotate(42 42 42)">
                  <line x1="25" y1="62" x2="25" y2="75" stroke="rgba(56,189,248,0.55)" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="59" y1="62" x2="59" y2="75" stroke="rgba(37,99,235,0.5)" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M31 47 L18 62 L32 57 Z" fill="#0284c7" />
                  <path d="M53 47 L66 62 L52 57 Z" fill="#38bdf8" />
                  <rect x="36" y="55" width="12" height="5" rx="1.5" fill="#334155" />
                  <path
                    d="M37 60 C35 68 39 76 42 82 C45 76 49 68 47 60 Z"
                    fill="url(#v2Exhaust)"
                    className="animate-flame"
                  />
                  <path d="M42 10 C50 18 53 34 52 55 L32 55 C31 34 34 18 42 10 Z" fill="url(#v2Hull)" />
                  <path d="M42 10 C46 14 49 20 50.5 25 L33.5 25 C35 20 38 14 42 10 Z" fill="#0ea5e9" />
                  <circle cx="42" cy="36" r="6.5" fill="#0a1326" stroke="#38bdf8" strokeWidth="2.2" />
                  <circle cx="42" cy="36" r="3" fill="#bae6fd" />
                </g>
              </svg>
            </div>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {PROFILE.name}
          </h2>
          <p className="mt-1 font-mono text-xs tracking-wider text-sky-400">
            DEVOPS ENGINEER &bull; CLOUD INFRASTRUCTURE
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-sky-400/15 bg-[#060b16] p-3.5 font-mono text-[11px]">
          <div className="mb-2 flex items-center gap-1.5 text-slate-400">
            <Terminal className="h-3.5 w-3.5 text-sky-400" />
            <span>deploy-stream.log</span>
          </div>
          <div className="min-h-[54px] space-y-1">
            {visibleLogs.length === 0 ? (
              <div className="text-slate-500">[init] warming build runner &amp; telemetry...</div>
            ) : (
              visibleLogs.slice(-3).map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-emerald-400">
                  <Check className="h-3 w-3 shrink-0" />
                  <span className="truncate">{item.log}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between font-mono text-xs">
            <span className="text-slate-400">
              Deploying <span className="text-slate-200">{activeStep.label}</span>...
            </span>
            <span className="font-bold text-sky-400">{progress}%</span>
          </div>
          <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-slate-800/80">
            <div
              className="relative h-full rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-300 shadow-[0_0_18px_rgba(56,189,248,0.75)] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {PIPELINE_STEPS.map((step) => {
            const done = progress >= step.threshold;
            return (
              <span
                key={step.label}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] transition duration-300 ${
                  done
                    ? 'border-emerald-500/45 bg-emerald-500/12 text-emerald-300'
                    : 'border-white/10 bg-white/5 text-slate-500'
                }`}
              >
                {done && <Check className="h-3 w-3 text-emerald-400" />}
                <span>{step.label}</span>
              </span>
            );
          })}
        </div>

        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={finishSplash}
            className="font-mono text-[11px] text-slate-500 transition hover:text-slate-200"
          >
            Click anywhere or press ESC to enter portfolio -&gt;
          </button>
        </div>
      </div>
    </div>
  );
}
