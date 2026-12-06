import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Rocket, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export interface MissionBriefingProps {
  isDark?: boolean;
  onLaunch?: () => void;
  onOpenResume?: () => void;
}

const STAR_FIELD = [
  { x: 10, y: 18, size: 2, delay: 0 },
  { x: 22, y: 74, size: 1.5, delay: 0.7 },
  { x: 31, y: 28, size: 2, delay: 1.2 },
  { x: 42, y: 84, size: 1.5, delay: 0.4 },
  { x: 58, y: 14, size: 2, delay: 1.5 },
  { x: 70, y: 78, size: 2, delay: 0.9 },
  { x: 82, y: 24, size: 1.5, delay: 0.2 },
  { x: 91, y: 66, size: 2, delay: 1.1 },
  { x: 14, y: 50, size: 1.5, delay: 1.8 },
  { x: 86, y: 46, size: 2, delay: 0.6 },
];

const FLIGHT_BADGES = [
  { label: 'CI/CD', detail: 'Zero-downtime automated pipelines' },
  { label: 'CLOUD', detail: 'AWS · GCP · Terraform · Kubernetes' },
  { label: 'FULL-STACK', detail: 'React · Spring Boot · PostgreSQL' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function MissionBriefing({
  isDark = true,
  onOpenResume,
}: MissionBriefingProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [activeMode, setActiveMode] = useState(0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 16, y: ny * 12 });
  };

  const handleMouseLeave = () => setParallax({ x: 0, y: 0 });

  return (
    <section aria-label="Mission Briefing" className="py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`relative overflow-hidden rounded-3xl border border-cyan-500/25 bg-gradient-to-b from-[#081225] via-[#060c18] to-[#050912] text-slate-100 shadow-[0_24px_85px_rgba(14,165,233,0.16)] ${
            isDark ? '' : 'ring-1 ring-slate-300'
          }`}
        >
          {/* Corner Telemetry Brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 left-3.5 z-20 h-4 w-4 rounded-tl-sm border-t-2 border-l-2 border-cyan-400/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 right-3.5 z-20 h-4 w-4 rounded-tr-sm border-t-2 border-r-2 border-cyan-400/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-12 left-3.5 z-20 h-4 w-4 rounded-bl-sm border-b-2 border-l-2 border-cyan-400/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 bottom-12 z-20 h-4 w-4 rounded-br-sm border-r-2 border-b-2 border-cyan-400/45"
          />

          {/* Main Orbital Stage */}
          <div className="bg-square-grid relative flex min-h-[460px] flex-col items-center justify-center overflow-hidden px-4 py-12 text-center sm:min-h-[550px] sm:px-6 sm:py-16">
            {/* Top-Left & Top-Right Subtle HUD Readouts */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-5 right-7 left-7 hidden justify-between font-mono text-[9.5px] tracking-widest text-cyan-400/60 sm:flex"
            >
              <span>ALT: 400 KM // ORBIT: LEO-01</span>
              <span>VEL: 7.66 KM/S // TRAJECTORY: NOMINAL</span>
            </div>

            {/* Dual Ambient Atmospheric Glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[560px] -translate-x-1/2 rounded-full bg-sky-500/18 blur-[120px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[110px]"
            />

            {/* Twinkling Starfield */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              {STAR_FIELD.map((star, idx) => (
                <motion.span
                  key={idx}
                  style={{
                    left: `${star.x}%`,
                    top: `${star.y}%`,
                    width: `${star.size * 2}px`,
                    height: `${star.size * 2}px`,
                  }}
                  animate={{ opacity: [0.2, 0.9, 0.2], scale: [0.85, 1.25, 0.85] }}
                  transition={{ duration: 3.2, delay: star.delay, repeat: Infinity }}
                  className="absolute rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]"
                />
              ))}
            </div>

            {/* Sweeping Curved Orbital Trajectories + Gliding Satellites */}
            <svg
              viewBox="0 0 1100 560"
              preserveAspectRatio="none"
              style={{
                transform: `translate3d(${parallax.x * 0.6}px, ${parallax.y * 0.6}px, 0)`,
              }}
              className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-200 ease-out"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="orbitArc1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(56,189,248,0)" />
                  <stop offset="50%" stopColor="rgba(56,189,248,0.45)" />
                  <stop offset="100%" stopColor="rgba(56,189,248,0)" />
                </linearGradient>
                <linearGradient id="orbitArc2" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(96,165,250,0)" />
                  <stop offset="50%" stopColor="rgba(34,211,238,0.35)" />
                  <stop offset="100%" stopColor="rgba(96,165,250,0)" />
                </linearGradient>
              </defs>

              {/* Elliptical Orbital Rings */}
              <ellipse
                cx="550"
                cy="290"
                rx="460"
                ry="165"
                transform="rotate(-10 550 290)"
                fill="none"
                stroke="url(#orbitArc1)"
                strokeWidth="1.4"
              />
              <ellipse
                cx="550"
                cy="290"
                rx="380"
                ry="125"
                transform="rotate(11 550 290)"
                fill="none"
                stroke="url(#orbitArc2)"
                strokeWidth="1.2"
                strokeDasharray="6 8"
              />

              {/* Gliding Telemetry Satellite 1 */}
              <motion.circle
                r="4"
                fill="#38bdf8"
                style={{
                  offsetPath:
                    "path('M 96 290 A 460 165 -10 1 1 1004 290 A 460 165 -10 1 1 96 290')",
                } as React.CSSProperties}
                animate={{ offsetDistance: ['0%', '100%'] }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              />
              {/* Gliding Telemetry Satellite 2 */}
              <motion.circle
                r="3.2"
                fill="#34d399"
                style={{
                  offsetPath:
                    "path('M 176 290 A 380 125 11 1 0 924 290 A 380 125 11 1 0 176 290')",
                } as React.CSSProperties}
                animate={{ offsetDistance: ['0%', '100%'] }}
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
              />
            </svg>

            {/* Vector Rocket Floating Along Outer Arc */}
            <motion.div
              aria-hidden="true"
              animate={{ y: [-7, 7, -7], rotate: [-6, 2, -6] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute top-[38%] right-[10%] hidden md:block"
            >
              <div className="relative">
                <div className="absolute -bottom-2 -left-2 h-9 w-9 rounded-full bg-cyan-400/35 blur-md" />
                <svg
                  width="54"
                  height="54"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="drop-shadow-[0_0_16px_rgba(56,189,248,0.55)]"
                >
                  <g transform="rotate(42 32 32)">
                    <path d="M23 39 L14 49 L24 46 Z" fill="#0284c7" />
                    <path d="M41 39 L50 49 L40 46 Z" fill="#38bdf8" />
                    <rect x="27" y="44" width="10" height="4" rx="1.2" fill="#334155" />
                    <path
                      d="M28 48 C27 54 30 59 32 62 C34 59 37 54 36 48 Z"
                      fill="#38bdf8"
                      className="animate-flame"
                    />
                    <path d="M32 9 C38 15 41 28 40 44 L24 44 C23 28 26 15 32 9 Z" fill="#f8fafc" />
                    <path d="M32 9 C35 12 37.5 17 39 21 L25 21 C26.5 17 29 12 32 9 Z" fill="#0ea5e9" />
                    <circle cx="32" cy="29" r="5" fill="#060b14" stroke="#38bdf8" strokeWidth="2" />
                    <circle cx="32" cy="29" r="2.2" fill="#bae6fd" />
                  </g>
                </svg>
              </div>
            </motion.div>

            {/* Foreground Content */}
            <div className="relative z-10 max-w-4xl">
              {/* Top Eyebrow Pill */}
              <motion.div variants={itemVariants} className="mb-5 flex justify-center">
                <span className="card-sheen relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-cyan-400/35 bg-cyan-950/40 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.18)]">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                  <span>MISSION BRIEFING // V3.0</span>
                </span>
              </motion.div>

              {/* 3-Line Display Headline */}
              <motion.h2
                variants={itemVariants}
                className="text-3xl leading-[1.15] font-extrabold tracking-tight sm:text-5xl md:text-[3.45rem]"
              >
                <span className="block text-white">{PROFILE.name}</span>
                <span className="mt-1 block text-slate-400">
                  ships software{' '}
                  <span className="whitespace-nowrap">
                    from{' '}
                    <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400 bg-clip-text font-mono text-transparent drop-shadow-[0_0_16px_rgba(56,189,248,0.45)]">
                      IDEA
                    </span>{' '}
                    to
                  </span>
                </span>
                <span className="mt-1 block font-mono">
                  <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-400 bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(56,189,248,0.55)]">
                    ORBIT
                  </span>
                  <span className="text-slate-400">.</span>
                </span>
              </motion.h2>

              {/* Subheadline */}
              <motion.p
                variants={itemVariants}
                className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base"
              >
                Passionate about building scalable web applications, resilient cloud infrastructure,
                and automated CI/CD pipelines.
              </motion.p>

              {/* Interactive Focus Mode Switcher Strip */}
              <motion.div variants={itemVariants} className="mt-6 flex flex-col items-center gap-2">
                <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-xl border border-cyan-500/20 bg-[#050b16]/85 p-1 backdrop-blur-md">
                  {FLIGHT_BADGES.map((item, idx) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveMode(idx)}
                      className={`rounded-lg px-3 py-1 font-mono text-[11px] font-semibold tracking-wider transition ${
                        activeMode === idx
                          ? 'bg-sky-500/20 text-cyan-300 ring-1 ring-cyan-400/45'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[11px] text-cyan-300/80">
                  {FLIGHT_BADGES[activeMode].detail}
                </span>
              </motion.div>

              {/* 3 Action Buttons */}
              <motion.div
                variants={itemVariants}
                className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="card-sheen relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 font-mono text-xs font-bold tracking-wider text-white shadow-lg shadow-sky-500/30 transition duration-200 hover:scale-[1.03] hover:from-sky-400 hover:to-blue-500"
                >
                  <Rocket className="h-4 w-4" />
                  <span>INITIATE LAUNCH</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-500/25 bg-slate-900/80 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-slate-200 transition hover:border-cyan-400/60 hover:text-white"
                >
                  <Download className="h-4 w-4 text-cyan-400" />
                  <span>CREW MANIFEST</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-500/25 bg-slate-900/80 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-slate-200 transition hover:border-cyan-400/60 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-cyan-400" />
                  <span>OPEN COMMS</span>
                </button>
              </motion.div>
            </div>
          </div>

          {/* Bottom Telemetry Status Bar */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-t border-cyan-500/15 bg-[#050912]/95 px-4 py-3 font-mono text-[10px] tracking-widest text-slate-400 uppercase sm:gap-x-6 sm:px-7 sm:text-[11px]"
          >
            <span className="inline-flex items-center gap-2 text-slate-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              ALL SYSTEMS GO
            </span>

            <span>
              FLIGHT PLAN:{' '}
              <strong className="font-semibold text-slate-200">
                DEVOPS &amp; CLOUD ENGINEERING 2026
              </strong>
            </span>

            <span>
              PAYLOAD: <strong className="font-semibold text-slate-200">1 ENGINEER</strong>
            </span>

            <div className="group relative flex items-center gap-2.5">
              <span>FUEL</span>
              <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '88%' }}
                  transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.6)]"
                />
              </div>
              <span className="font-semibold text-cyan-300">88%</span>

              <div
                role="tooltip"
                className="pointer-events-none absolute right-0 bottom-full mb-2.5 w-max max-w-xs rounded-lg border border-cyan-500/30 bg-[#0a1326] px-3 py-1.5 font-sans text-[11px] font-medium tracking-normal text-cyan-200 normal-case opacity-0 shadow-xl transition-opacity duration-200 group-hover:opacity-100"
              >
                Ready for DevOps / Cloud / Backend Engineering roles
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
