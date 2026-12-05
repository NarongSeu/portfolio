import { useEffect, useState } from 'react';
import { Menu, X, Sun, Moon, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Skills', href: '#stack', id: 'stack' },
  { label: 'Certifications', href: '#certifications', id: 'certifications' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ isDark, onToggleTheme, onOpenResume, onLaunch }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors print:hidden ${
        isDark
          ? 'border-sky-400/12 bg-[#060b16]/85 text-slate-100'
          : 'border-slate-200 bg-white/85 text-slate-900'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a
          href="#top"
          onClick={(e) => {
            if (onLaunch) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              onLaunch();
            }
          }}
          title="Replay deployment launch"
          className="flex items-center gap-2.5"
        >
          {!avatarError ? (
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              onError={() => setAvatarError(true)}
              className="h-8 w-8 rounded-full border border-sky-400/60 object-cover object-top"
            />
          ) : (
            <span className="grid h-8 w-8 place-items-center rounded-full border border-sky-400/40 bg-gradient-to-br from-sky-500/20 to-slate-900 font-mono text-xs font-bold text-sky-400">
              {PROFILE.initials}
            </span>
          )}
          <span className="font-mono text-base font-bold tracking-tight">
            <span>{PROFILE.brandPrefix}</span>
            <span className="text-sky-400">{PROFILE.brandSuffix}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium transition ${
                  isActive
                    ? 'text-sky-400'
                    : isDark
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-sky-400" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenResume}
            className={`hidden items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition sm:inline-flex ${
              isDark
                ? 'border-sky-400/20 bg-sky-400/5 text-slate-200 hover:border-sky-400/50 hover:text-white'
                : 'border-slate-300 bg-slate-100 text-slate-700 hover:border-sky-500'
            }`}
          >
            <FileText className="h-3.5 w-3.5 text-sky-400" />
            <span>CV</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition ${
              isDark
                ? 'border-sky-400/20 bg-sky-400/5 text-slate-200 hover:border-sky-400/50 hover:text-white'
                : 'border-slate-300 bg-slate-100 text-slate-700 hover:border-sky-500'
            }`}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#contact"
            className="hidden rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_22px_rgba(14,165,233,0.35)] transition hover:from-sky-400 hover:to-blue-500 sm:inline-flex"
          >
            Let&apos;s talk
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border md:hidden ${
              isDark ? 'border-sky-400/20 text-slate-200' : 'border-slate-300 text-slate-700'
            }`}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className={`flex flex-col gap-3 border-t px-5 py-4 md:hidden ${
            isDark ? 'border-sky-400/15 bg-[#0a1326]' : 'border-slate-200 bg-white'
          }`}
          aria-label="Mobile Navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium opacity-85 hover:text-sky-400"
            >
              {item.label}
            </a>
          ))}
          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-400/10 px-3 py-2 font-mono text-xs font-semibold text-sky-300"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>View CV</span>
            </button>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-white"
            >
              Let&apos;s talk
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
