import { useEffect, useState } from 'react';
import { ArrowUp, Rocket } from 'lucide-react';

export default function ScrollRocket({ isDark, onLaunch }) {
  const [atTop, setAtTop] = useState(true);
  const [progress, setProgress] = useState(0);
  const [launching, setLaunching] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))) : 0;
      setProgress(pct);
      setAtTop(scrollTop <= 120);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAction = () => {
    if (atTop) {
      if (onLaunch) {
        onLaunch();
      } else {
        const aboutEl = document.getElementById('about');
        aboutEl?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    setLaunching(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setLaunching(false);
      onLaunch?.();
    }, 520);
  };

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <>
      {/* Desktop/Tablet Full Aerospace Scroll Rocket */}
      <div className="fixed right-7 bottom-7 z-40 hidden flex-col items-center gap-2 print:hidden sm:flex">
      {/* Altitude / Scroll Telemetry Pill */}
      <span
        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider backdrop-blur-md transition ${
          isDark
            ? 'border-sky-400/20 bg-[#0a1326]/90 text-sky-300'
            : 'border-slate-300 bg-white/90 text-slate-600 shadow-sm'
        }`}
      >
        {atTop ? 'LAUNCH' : `ALT ${progress}%`}
      </span>

      {/* Silver & Electric-Blue Aerospace Rocket SVG */}
      <button
        type="button"
        onClick={handleAction}
        aria-label={atTop ? 'Launch deployment splash screen' : 'Launch rocket to scroll back to top'}
        title={atTop ? 'Launch deployment splash' : 'Back to top & relaunch'}
        className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
      >
        <div
          className={`pointer-events-none relative mb-1 transition-transform ${
            launching
              ? 'animate-rocket-launch'
              : 'animate-rocket-hover group-hover:scale-105'
          }`}
        >
          {/* Ambient exhaust glow */}
          <div className="absolute -bottom-3 left-1/2 h-10 w-10 -translate-x-1/2 rounded-full bg-sky-500/30 blur-md" />

          <svg
            width="50"
            height="86"
            viewBox="0 0 60 105"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="fuselageMetal"
                x1="18"
                y1="25"
                x2="42"
                y2="25"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="42%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>
              <linearGradient
                id="flameGrad"
                x1="30"
                y1="73"
                x2="30"
                y2="103"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#bae6fd" />
                <stop offset="45%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Left & Right Tail Fins */}
            <path d="M21 57 L10 74 L22 69 Z" fill="#0ea5e9" />
            <path d="M39 57 L50 74 L38 69 Z" fill="#38bdf8" />

            {/* Engine Nozzle */}
            <rect x="24" y="67" width="12" height="7" rx="1.5" fill="#334155" />

            {/* Exhaust Flame */}
            <path
              d="M25 74 C24 84 28 95 30 103 C32 95 36 84 35 74 C33 78 27 78 25 74 Z"
              fill="url(#flameGrad)"
              className="animate-flame"
            />

            {/* Main Silver Fuselage */}
            <path d="M21 26 L39 26 L40 67 L20 67 Z" fill="url(#fuselageMetal)" />

            {/* Electric Blue Nose Cone */}
            <path d="M30 4 L40 26 L20 26 Z" fill="#0ea5e9" />

            {/* Porthole Window */}
            <circle cx="30" cy="40" r="6" fill="#0a1326" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="28" cy="38" r="1.5" fill="#bae6fd" opacity="0.7" />
          </svg>
        </div>

        {/* Circular Scroll-Progress Ring + Directional Arrow Button */}
        <span
          className={`relative grid h-12 w-12 place-items-center rounded-full border shadow-xl transition group-hover:border-sky-400/70 ${
            isDark
              ? 'border-sky-400/20 bg-[#0a1326]/95 text-sky-400'
              : 'border-slate-300 bg-white text-sky-500'
          }`}
        >
          <svg
            className="pointer-events-none absolute inset-0 -rotate-90"
            width="48"
            height="48"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke={isDark ? 'rgba(56,189,248,0.12)' : 'rgba(15,23,42,0.1)'}
              strokeWidth="2.2"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>
          {atTop ? (
            <Rocket className="h-4 w-4 transition-transform group-hover:scale-110" />
          ) : (
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          )}
        </span>
      </button>
    </div>

      {/* Compact Mobile Back-to-Top Pill (unobtrusive over mobile content) */}
      {!atTop && (
        <button
          type="button"
          onClick={handleAction}
          aria-label="Scroll back to top"
          className={`fixed right-3 bottom-3 z-40 grid h-10 w-10 place-items-center rounded-full border backdrop-blur-md transition print:hidden sm:hidden ${
            isDark
              ? 'border-sky-400/30 bg-[#0a1326]/90 text-sky-400 shadow-[0_8px_22px_rgba(2,6,23,0.75)]'
              : 'border-slate-300 bg-white/95 text-sky-600 shadow-lg'
          }`}
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </>
  );
}
