import { useEffect, useState } from 'react';
import { Check, Copy, FileText, Github, Linkedin, Mail, Rocket, Send, ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const QUICK_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#stack' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer({ isDark, onOpenResume, onLaunch }) {
  const [copied, setCopied] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Phnom_Penh',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setLocalTime(`${formatted} ICT`);
      } catch {
        setLocalTime(new Date().toTimeString().slice(0, 8));
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const iconBtnClass = `grid h-10 w-10 place-items-center rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${
    isDark
      ? 'border-sky-400/18 bg-[#0a1326] text-slate-300 hover:border-sky-400/60 hover:text-sky-400 hover:shadow-[0_8px_20px_rgba(56,189,248,0.18)]'
      : 'border-slate-300 bg-white text-slate-700 hover:border-sky-400 hover:text-sky-600'
  }`;

  return (
    <footer
      className={`relative border-t pt-14 pb-8 print:hidden ${
        isDark
          ? 'border-sky-400/15 bg-[#050914] text-slate-300'
          : 'border-slate-200 bg-slate-50 text-slate-700'
      }`}
    >
      {/* Top Glowing Horizon Accent */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/55 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 pb-12 md:grid-cols-[1.2fr_1fr_1fr]">
          {/* Column 1: Brand + Bio + Live Status */}
          <div className="min-w-0">
            <a href="#top" className="inline-flex items-center gap-3">
              {!avatarError ? (
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  onError={() => setAvatarError(true)}
                  className="h-10 w-10 rounded-full border-2 border-sky-400/60 object-cover object-top shadow-[0_0_16px_rgba(56,189,248,0.25)]"
                />
              ) : (
                <span className="grid h-10 w-10 place-items-center rounded-full border border-sky-400/40 bg-[#0a1326] font-mono text-xs font-bold text-sky-400">
                  {PROFILE.initials}
                </span>
              )}
              <span className="font-mono text-lg font-bold tracking-tight">
                <span className={isDark ? 'text-white' : 'text-slate-900'}>
                  {PROFILE.brandPrefix}
                </span>
                <span className="text-sky-400">{PROFILE.brandSuffix}</span>
              </span>
            </a>

            <p
              className={`mt-4 max-w-xs text-sm leading-relaxed ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Full-Stack Software Developer &amp; DevOps Engineer based in Cambodia. Building
              scalable, automated systems from code to production.
            </p>

            {/* Live Availability + Local Time */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Available for roles
              </span>
              <span
                className={`rounded-full border px-3 py-1 ${
                  isDark
                    ? 'border-sky-400/15 bg-[#0a1326] text-slate-400'
                    : 'border-slate-200 bg-white text-slate-600'
                }`}
              >
                PNH · {localTime}
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links 2-Col Matrix */}
          <div className="min-w-0">
            <h3 className="mb-4 font-mono text-xs font-semibold tracking-[0.2em] text-slate-500">
              QUICK LINKS
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`group inline-flex items-center gap-1.5 transition ${
                      isDark
                        ? 'text-slate-400 hover:text-sky-400'
                        : 'text-slate-600 hover:text-sky-600'
                    }`}
                  >
                    <span className="h-1 w-1 rounded-full bg-sky-400/0 transition group-hover:bg-sky-400" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect + Quick Actions */}
          <div className="min-w-0">
            <h3 className="mb-4 font-mono text-xs font-semibold tracking-[0.2em] text-slate-500">
              CONNECT
            </h3>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send Email"
                title={PROFILE.email}
                className={iconBtnClass}
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className={iconBtnClass}
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className={iconBtnClass}
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                title="Telegram"
                className={iconBtnClass}
              >
                <Send className="h-4 w-4" />
              </a>
            </div>

            {/* One-Click Copy Email + Quick Actions */}
            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs transition ${
                  isDark
                    ? 'border-sky-400/15 bg-[#0a1326] text-slate-300 hover:border-sky-400/45'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-sky-400'
                }`}
              >
                <span className="truncate">{PROFILE.email}</span>
                {copied ? (
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </span>
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                )}
              </button>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 font-mono text-[11px] font-semibold transition ${
                    isDark
                      ? 'border-sky-400/20 bg-sky-400/10 text-sky-300 hover:bg-sky-400/20'
                      : 'border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Resume / CV</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    onLaunch?.();
                  }}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 font-mono text-[11px] font-semibold transition ${
                    isDark
                      ? 'border-sky-400/20 bg-[#0a1326] text-slate-300 hover:border-sky-400/50 hover:text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-sky-400'
                  }`}
                >
                  <Rocket className="h-3.5 w-3.5 text-sky-400" />
                  <span>Launch</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Telemetry Strip */}
        <div
          className={`flex flex-wrap items-center justify-between gap-4 border-t pt-6 font-mono text-xs ${
            isDark ? 'border-sky-400/12 text-slate-500' : 'border-slate-200 text-slate-500'
          }`}
        >
          <span>© 2026 {PROFILE.name}. All rights reserved.</span>

          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>UPTIME 99.98%</span>
            </span>
            <span>Built with React · Vite · Tailwind CSS</span>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-sky-400 transition hover:text-sky-300"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
