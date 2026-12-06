import { useEffect, useState } from 'react';
import { Code2, GitBranch, Cloud, Sparkles, FileCheck2, Github, Linkedin, Send, Pause, Play } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const ROLE_PILLS = [
  'Full-Stack Software Developer',
  'DevOps Engineer',
  'Cloud Enthusiast',
  'Problem Solver',
];

const CORE_VALUES = [
  { label: 'Clean Architecture', desc: 'Modular, maintainable codebases', Icon: Code2 },
  { label: 'Automation First', desc: 'Zero-touch CI/CD & IaC workflows', Icon: GitBranch },
  { label: 'Cloud Native', desc: 'Containers, k8s & resilient infra', Icon: Cloud },
  { label: 'Quality Delivery', desc: 'Tested, observed & reliable ships', Icon: Sparkles },
];

const SPOKE_ANGLES = Array.from({ length: 16 }, (_, i) => (i * 22.5 * Math.PI) / 180);

/* Mathematically staggered polar layout: 8 outer nodes (45° apart) + 4 inner nodes (90° apart, 22.5° offset) */
const OUTER_NODES = [
  { id: 'aws', label: 'AWS', angleDeg: -90, detail: 'EC2, S3, IAM & VPC Cloud Infrastructure' },
  { id: 'jenkins', label: 'Jenkins', angleDeg: -45, detail: 'Automated Build, Test & Deploy Pipelines' },
  { id: 'terraform', label: 'Terraform', angleDeg: 0, detail: 'Declarative Multi-Environment IaC' },
  { id: 'github', label: 'GitHub', angleDeg: 45, detail: 'GitHub Actions CI/CD & Container Registry' },
  { id: 'postgres', label: 'Postgres', angleDeg: 90, detail: 'Relational Modeling, Indexing & Backups' },
  { id: 'nginx', label: 'Nginx', angleDeg: 135, detail: 'Reverse Proxy, TLS Termination & Load Balancing' },
  { id: 'kubernetes', label: 'Kubernetes', angleDeg: 180, detail: 'Container Orchestration & Self-Healing Pods' },
  { id: 'spring', label: 'Spring Boot', angleDeg: 225, detail: 'Production REST APIs & Microservices' },
];

const INNER_NODES = [
  { id: 'docker', label: 'Docker', angleDeg: -67.5, detail: 'Multi-Stage Containerization & Compose' },
  { id: 'git', label: 'Git', angleDeg: 22.5, detail: 'Branching Workflows & Version Control' },
  { id: 'ansible', label: 'Ansible', angleDeg: 112.5, detail: 'Idempotent Server Configuration & Provisioning' },
  { id: 'nestjs', label: 'NestJS', angleDeg: 202.5, detail: 'Modular TypeScript Backend Services' },
];

function polarPercent(angleDeg, radiusPct) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    left: `${50 + Math.cos(rad) * radiusPct}%`,
    top: `${50 + Math.sin(rad) * radiusPct}%`,
  };
}

function DevOpsToolLogo({ id }) {
  switch (id) {
    case 'kubernetes':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <polygon points="18,3 30,9 33,22 25,32 11,32 3,22 6,9" fill="#326ce5" />
          <circle cx="18" cy="18" r="5.5" stroke="#fff" strokeWidth="1.9" fill="none" />
          <circle cx="18" cy="18" r="1.8" fill="#fff" />
          <path
            d="M18 8v5M18 23v5M9.5 13l4.2 2.4M22.3 20.6l4.2 2.4M26.5 13l-4.2 2.4M13.7 20.6L9.5 23"
            stroke="#fff"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 40 32" className="h-7 w-8" aria-hidden="true">
          <text
            x="20"
            y="16"
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="12"
            fill="#1e293b"
          >
            aws
          </text>
          <path
            d="M7 21c7 4.5 19 4.5 26-0.5"
            stroke="#f97316"
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M29.5 19.5l4.2.5-1.6 3.8"
            stroke="#f97316"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <rect x="8" y="14" width="4.2" height="3.8" rx="0.6" fill="#0db7ed" />
          <rect x="13" y="14" width="4.2" height="3.8" rx="0.6" fill="#0db7ed" />
          <rect x="18" y="14" width="4.2" height="3.8" rx="0.6" fill="#0db7ed" />
          <rect x="13" y="9.5" width="4.2" height="3.8" rx="0.6" fill="#0db7ed" />
          <rect x="18" y="9.5" width="4.2" height="3.8" rx="0.6" fill="#0db7ed" />
          <path
            d="M5 19h23.5c1.8 0 3.2-.8 4-2.2-1.2-.5-2.6-.3-3.5.3-.3-1.4-1.3-2.5-2.6-3.1-.7 1-.9 2.3-.5 3.5H5c0 6.5 4.8 10.5 11.8 10.5 6.8 0 11.4-3.6 12.6-9H5z"
            fill="#0db7ed"
          />
        </svg>
      );
    case 'nginx':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <polygon points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5" fill="#009639" />
          <path
            d="M12.5 24V12l11 12V12"
            stroke="#fff"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <rect
            x="8"
            y="8"
            width="20"
            height="20"
            rx="3.5"
            transform="rotate(45 18 18)"
            fill="#f05032"
          />
          <path d="M14 11l7 7M18 15v9" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="18" cy="15" r="2.2" fill="#fff" />
          <circle cx="22" cy="19" r="2.2" fill="#fff" />
          <circle cx="18" cy="24" r="2.2" fill="#fff" />
        </svg>
      );
    case 'ansible':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <circle cx="18" cy="18" r="14" fill="#ee0000" />
          <path
            d="M18 9.5L11.5 25.5h2.7l2.1-5.2 6.8 5.2h2.4L18 9.5zm-1.1 8.8l1.6-4.1 2.7 6.5-4.3-2.4z"
            fill="#fff"
          />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-zinc-900" fill="currentColor" aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.13-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
        </svg>
      );
    case 'terraform':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <polygon points="8,7 15,11 15,19 8,15" fill="#7b42bc" />
          <polygon points="16.5,11.8 23.5,15.8 23.5,23.8 16.5,19.8" fill="#7b42bc" />
          <polygon points="25,15.8 32,11.8 32,19.8 25,23.8" fill="#5c4ee5" />
          <polygon points="16.5,21.2 23.5,25.2 23.5,33 16.5,29" fill="#7b42bc" />
        </svg>
      );
    case 'spring':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <circle cx="18" cy="18" r="13" fill="#6db33f" />
          <path d="M12 24c6-1 10.5-6 12-12-5 1-9.5 6-12 12z" fill="#fff" />
        </svg>
      );
    case 'nestjs':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <path
            d="M18 5c-4.8 0-8.5 2.4-10.5 6.4L9 16l-2.5 5.2C8.8 27 13 31 18 31c5 0 9.2-4 11.5-9.8L27 16l1.5-4.6C26.5 7.4 22.8 5 18 5z"
            fill="#e0234e"
          />
          <path
            d="M12.5 14.5l3 2.5 2.5-3 2.5 3 3-2.5-1.5 6.5c-1.5 2.4-6.5 2.4-8 0l-1.5-6.5z"
            fill="#fff"
          />
        </svg>
      );
    case 'postgres':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <path
            d="M18 6c-6 0-10.5 4-10.5 9.8 0 4 2 7 4.8 8.4l-.6 4.6 3.5-2c.9.2 1.8.3 2.8.3 6 0 10.5-4 10.5-9.8S24 6 18 6z"
            fill="#336791"
          />
          <circle cx="14.5" cy="15" r="1.5" fill="#fff" />
          <circle cx="21.5" cy="15" r="1.5" fill="#fff" />
        </svg>
      );
    case 'jenkins':
    default:
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <circle cx="18" cy="18" r="13.5" fill="#fff" stroke="#d33833" strokeWidth="1.8" />
          <circle cx="18" cy="14.5" r="5.5" fill="#f3d4b8" stroke="#d33833" strokeWidth="1.4" />
          <path d="M13 13c1.5-2.5 8.5-2.5 10 0" stroke="#7f1d1d" strokeWidth="1.5" fill="none" />
          <circle cx="16" cy="14.5" r="1" fill="#7f1d1d" />
          <circle cx="20" cy="14.5" r="1" fill="#7f1d1d" />
          <path d="M11.5 27c1.4-4 11.6-4 13 0" fill="#d33833" />
          <polygon points="15.5,21 18,23 20.5,21 18,22" fill="#b91c1c" />
        </svg>
      );
  }
}

export default function AboutSection({ isDark, onOpenResume }) {
  const [scrollAngle, setScrollAngle] = useState(0);
  const [orbitAngle, setOrbitAngle] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [selectedId, setSelectedId] = useState('kubernetes');

  const isOrbitPaused = isHovered || manualPaused;

  useEffect(() => {
    const onScroll = () => setScrollAngle(window.scrollY * 0.06);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isOrbitPaused) return undefined;
    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setOrbitAngle((prev) => (prev + dt * 7.5) % 360);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isOrbitPaused]);

  const radarNodes = [
    ...OUTER_NODES.map((n) => ({ ...n, radius: 37 })),
    ...INNER_NODES.map((n) => ({ ...n, radius: 20 })),
  ];
  const activeTool = radarNodes.find((n) => n.id === selectedId) || radarNodes[0];

  return (
    <section id="about" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        {/* Eyebrow + Big Heading */}
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.22em]">
            <span className="text-sky-400">01</span>
            <span className="h-px w-10 bg-sky-400/70" aria-hidden="true" />
            <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>WHO I AM</span>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">About Me</h2>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* Left: 3 Paragraphs + 4 Role Pills + Actions */}
          <div className="min-w-0 w-full max-w-xl">
            <div
              className={`space-y-4 text-[15px] leading-[1.75] sm:text-base ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              <p>
                I&apos;m a full-stack software developer and DevOps engineer driven by a passion for
                building scalable, resilient systems. From crafting pixel-perfect frontends to
                architecting cloud-native backend infrastructure, I care about the entire lifecycle
                of software delivery.
              </p>
              <p>
                My work spans modern frontend frameworks, robust backend services, relational and
                NoSQL databases, container orchestration, and CI/CD automation. I believe great
                software is built on clean architecture, thoughtful automation, and a relentless
                focus on quality.
              </p>
              <p>
                I&apos;m continuously learning and shipping — turning complex problems into elegant,
                maintainable solutions that scale with confidence.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {ROLE_PILLS.map((pill) => (
                <span
                  key={pill}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
                    isDark
                      ? 'border-sky-400/15 bg-[#0a1326] text-slate-300 hover:border-sky-400/50 hover:text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-sky-400'
                  }`}
                >
                  {pill}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 font-mono text-xs font-semibold text-white shadow-[0_8px_22px_rgba(14,165,233,0.3)] transition hover:from-sky-400 hover:to-blue-500"
              >
                <FileCheck2 className="h-4 w-4" />
                <span>View &amp; Download CV</span>
              </button>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2.5 font-mono text-xs transition ${
                  isDark
                    ? 'border-sky-400/18 bg-sky-400/5 text-slate-200 hover:border-sky-400/50'
                    : 'border-slate-300 bg-white text-slate-700'
                }`}
              >
                <Github className="h-3.5 w-3.5 text-sky-400" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2.5 font-mono text-xs transition ${
                  isDark
                    ? 'border-sky-400/18 bg-sky-400/5 text-slate-200 hover:border-sky-400/50'
                    : 'border-slate-300 bg-white text-slate-700'
                }`}
              >
                <Linkedin className="h-3.5 w-3.5 text-sky-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2.5 font-mono text-xs transition ${
                  isDark
                    ? 'border-sky-400/18 bg-sky-400/5 text-slate-200 hover:border-sky-400/50'
                    : 'border-slate-300 bg-white text-slate-700'
                }`}
              >
                <Send className="h-3.5 w-3.5 text-sky-400" />
                <span>Telegram</span>
              </a>
            </div>
          </div>

          {/* Right: Animated 12-Tool Labeled DevOps & Backend Radar + Tool Inspector */}
          <div className="flex min-w-0 w-full flex-col items-center">
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative aspect-square w-full max-w-[460px] select-none p-5 sm:p-6"
            >
              {/* Manual Orbit Pause / Play Control */}
              <button
                type="button"
                onClick={() => setManualPaused((prev) => !prev)}
                aria-label={manualPaused ? 'Resume orbit animation' : 'Pause orbit animation'}
                title={manualPaused ? 'Resume orbit' : 'Pause orbit'}
                className={`absolute top-0 right-0 z-30 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium transition ${
                  isDark
                    ? 'border-sky-400/20 bg-[#081020]/90 text-slate-300 hover:border-sky-400/50 hover:text-white'
                    : 'border-slate-300 bg-white/95 text-slate-700 hover:border-sky-400'
                }`}
              >
                {manualPaused ? (
                  <>
                    <Play className="h-2.5 w-2.5 text-sky-400" />
                    <span>RESUME</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-2.5 w-2.5 text-sky-400" />
                    <span>ORBIT</span>
                  </>
                )}
              </button>
              {/* Ambient Sky-Blue Radial Glow */}
              <div className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/22 blur-3xl" />

              {/* Expanding Sonar Pulse Rings */}
              <div className="animate-sonar pointer-events-none absolute top-1/2 left-1/2 h-44 w-44 rounded-full border border-sky-400/40" />
              <div
                style={{ animationDelay: '1.6s' }}
                className="animate-sonar pointer-events-none absolute top-1/2 left-1/2 h-44 w-44 rounded-full border border-sky-400/30"
              />

              {/* Spiderweb Concentric Rings + Radial Spokes SVG */}
              <svg
                viewBox="0 0 440 440"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {[48, 92, 136, 178].map((r) => (
                  <circle
                    key={r}
                    cx="220"
                    cy="220"
                    r={r}
                    fill="none"
                    stroke={isDark ? 'rgba(56,189,248,0.18)' : 'rgba(14,165,233,0.2)'}
                    strokeWidth="1"
                  />
                ))}
                {SPOKE_ANGLES.map((angle, idx) => (
                  <line
                    key={idx}
                    x1="220"
                    y1="220"
                    x2={220 + Math.cos(angle) * 185}
                    y2={220 + Math.sin(angle) * 185}
                    stroke={isDark ? 'rgba(56,189,248,0.12)' : 'rgba(14,165,233,0.15)'}
                    strokeWidth="1"
                  />
                ))}
              </svg>

              {/* Rotating Radar Sweep */}
              <div className="animate-radar pointer-events-none absolute top-1/2 left-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_0deg,rgba(56,189,248,0.14),transparent_26%)]" />

              {/* Center Hub Node */}
              <div
                className={`absolute top-1/2 left-1/2 z-20 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border shadow-[0_0_34px_rgba(56,189,248,0.3)] transition-transform duration-300 hover:scale-105 ${
                  isDark
                    ? 'border-sky-400/35 bg-[#0c1730] text-sky-400'
                    : 'border-sky-300 bg-white text-sky-500'
                }`}
              >
                <Code2 className="h-6 w-6" />
              </div>

              {/* Unified Polar Orbit Nodes (always 100% upright, zero CSS counter-rotation desync) */}
              {radarNodes.map((node) => {
                const pos = polarPercent(node.angleDeg + orbitAngle + scrollAngle, node.radius);
                const isSelected = node.id === activeTool.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    onMouseEnter={() => setSelectedId(node.id)}
                    onFocus={() => setSelectedId(node.id)}
                    style={{ left: pos.left, top: pos.top }}
                    aria-label={`${node.label}: ${node.detail}`}
                    className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                  >
                    <div
                      className={`flex flex-col items-center gap-1 transition-transform duration-200 ${
                        isSelected ? 'scale-110' : 'group-hover:scale-110'
                      }`}
                    >
                      <div
                        className={`grid h-9 w-9 place-items-center rounded-xl border bg-white transition-all sm:h-12 sm:w-12 sm:rounded-2xl ${
                          isSelected
                            ? 'border-sky-400 ring-2 ring-sky-400/80 shadow-[0_0_24px_rgba(56,189,248,0.45)]'
                            : 'border-white/80 shadow-[0_10px_25px_rgba(2,6,23,0.45)] group-hover:ring-2 group-hover:ring-sky-400/70'
                        }`}
                      >
                        <div className="scale-[0.78] sm:scale-100">
                          <DevOpsToolLogo id={node.id} />
                        </div>
                      </div>
                      <span
                        className={`whitespace-nowrap rounded-md border px-1.5 py-0.5 font-mono text-[9.5px] font-medium tracking-tight shadow-sm transition-colors sm:px-2 sm:text-[11px] ${
                          isDark
                            ? isSelected
                              ? 'border-sky-400/45 bg-[#0a162b] text-sky-300'
                              : 'border-sky-400/20 bg-[#060b16]/95 text-slate-200 group-hover:border-sky-400/40 group-hover:text-white'
                            : isSelected
                              ? 'border-sky-500/50 bg-sky-50 text-sky-700'
                              : 'border-slate-300/80 bg-white/95 text-slate-700 group-hover:text-slate-950'
                        }`}
                      >
                        {node.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Tool Inspector Pill */}
            <div
              className={`mt-4 flex w-full max-w-[440px] min-w-0 items-center justify-between gap-2 rounded-2xl border px-3.5 py-2 font-mono text-[11px] transition-colors sm:rounded-full sm:px-4 ${
                isDark
                  ? 'border-sky-400/20 bg-[#081020]/90 text-slate-300'
                  : 'border-slate-200 bg-white text-slate-700 shadow-sm'
              }`}
            >
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                <span className="shrink-0 font-semibold text-sky-400">{activeTool.label}</span>
                <span className="shrink-0 text-slate-500">·</span>
                <span className="min-w-0 truncate">{activeTool.detail}</span>
              </div>
              <span className="hidden shrink-0 text-[10px] text-slate-500 sm:inline">12 TOOLS</span>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Core Engineering Pillars Row (balances section vertically) */}
        <div className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map(({ label, desc, Icon }) => (
            <div
              key={label}
              className={`flex items-center gap-3.5 rounded-xl border px-4 py-3.5 transition hover:border-sky-400/45 ${
                isDark
                  ? 'border-sky-400/15 bg-[#0a1326]/90 text-slate-200'
                  : 'border-slate-200 bg-white text-slate-800 shadow-sm'
              }`}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-sky-400/25 bg-sky-400/10 text-sky-400">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <span className="block text-xs font-semibold sm:text-sm">{label}</span>
                <span
                  className={`block truncate text-[11px] ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {desc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
