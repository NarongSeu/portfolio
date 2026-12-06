import { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Radio,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const TOPICS = [
  {
    id: 'hiring',
    label: 'Hiring / Role',
    starter: 'Hi Narong, we are hiring for a DevOps / Cloud / Full-Stack role and would love to connect.',
  },
  {
    id: 'cicd',
    label: 'CI/CD & DevOps',
    starter: 'Hi Narong, we need help automating CI/CD pipelines, Docker builds, or Kubernetes deployments.',
  },
  {
    id: 'cloud',
    label: 'Cloud & Infra',
    starter: 'Hi Narong, we would like to discuss cloud infrastructure, Nginx/TLS, or monitoring setup.',
  },
  {
    id: 'fullstack',
    label: 'Full-Stack App',
    starter: 'Hi Narong, we have a React / Spring Boot / PostgreSQL project we would like to collaborate on.',
  },
];

export default function ContactSection({ isDark }) {
  const [copied, setCopied] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Phnom_Penh',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setLocalTime(`${formatted} UTC+7`);
      } catch {
        setLocalTime('UTC+7');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleTopicPick = (topic) => {
    setSelectedTopic(topic);
    if (!formState.message.trim() || TOPICS.some((t) => t.starter === formState.message.trim())) {
      setFormState((prev) => ({ ...prev, message: topic.starter }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    const subject = encodeURIComponent(
      `[${selectedTopic.label}] Inquiry from ${formState.name.trim()}`
    );
    const body = encodeURIComponent(
      `Topic: ${selectedTopic.label}\nName: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputClass = `w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 ${
    isDark
      ? 'border-sky-400/18 bg-[#060c1a] text-slate-100 placeholder:text-slate-600'
      : 'border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400'
  }`;

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div
          className={`relative overflow-hidden rounded-3xl border shadow-2xl ${
            isDark
              ? 'border-sky-400/30 bg-gradient-to-br from-[#0a1326] via-[#081022] to-sky-500/10'
              : 'border-sky-200 bg-gradient-to-br from-white via-white to-sky-50'
          }`}
        >
          {/* Subtle Ambient Glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl"
            aria-hidden="true"
          />

          {/* Top Comms Console Header Strip */}
          <div
            className={`flex flex-wrap items-center justify-between gap-3 border-b px-6 py-3 font-mono text-[10px] tracking-widest sm:px-9 ${
              isDark
                ? 'border-sky-400/15 bg-[#060c1a]/80 text-slate-400'
                : 'border-slate-200 bg-slate-50 text-slate-600'
            }`}
          >
            <span className="inline-flex items-center gap-2 font-semibold text-emerald-400">
              <Radio className="h-3.5 w-3.5 animate-pulse" />
              COMMS UPLINK // ONLINE
            </span>

            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3 w-3 text-sky-400" />
                RESPONSE SLA: &lt; 24H
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-sky-400" />
                PHNOM PENH · {localTime}
              </span>
            </div>
          </div>

          <div className="grid gap-9 p-5 sm:p-9 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Left: Heading, Topic Selector, Direct Email & Channels */}
            <div className="flex min-w-0 flex-col justify-between gap-7">
              <div>
                <div className="mb-3 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.22em]">
                  <span className="text-sky-400">07</span>
                  <span className="h-px w-10 bg-sky-400/70" aria-hidden="true" />
                  <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
                    LET&apos;S TALK
                  </span>
                </div>

                <h2 className="mb-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Ready to Automate &amp; Scale Your Infrastructure?
                </h2>
                <p
                  className={`text-sm leading-relaxed sm:text-base ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  Open to DevOps, Cloud Infrastructure, and Full-Stack Delivery roles or project
                  collaborations. Pick a topic or reach out directly.
                </p>

                {/* 2 Availability Info Tiles */}
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div
                    className={`rounded-xl border p-3.5 ${
                      isDark
                        ? 'border-sky-400/15 bg-[#060c1a]/80'
                        : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <span className="block font-mono text-[10px] tracking-wider text-sky-400">
                      TARGET ROLES
                    </span>
                    <span className="mt-1 block text-xs font-semibold sm:text-sm">
                      DevOps · Cloud · Full-Stack
                    </span>
                  </div>
                  <div
                    className={`rounded-xl border p-3.5 ${
                      isDark
                        ? 'border-sky-400/15 bg-[#060c1a]/80'
                        : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <span className="block font-mono text-[10px] tracking-wider text-emerald-400">
                      FOCUS STACK
                    </span>
                    <span className="mt-1 block text-xs font-semibold sm:text-sm">
                      Docker · K8s · CI/CD · Spring
                    </span>
                  </div>
                </div>

                {/* Interactive Quick-Topic Pills */}
                <div className="mt-5">
                  <span className="mb-2 block font-mono text-[10px] tracking-widest text-slate-500">
                    SELECT TOPIC (PRE-FILLS MESSAGE)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((topic) => {
                      const active = topic.id === selectedTopic.id;
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => handleTopicPick(topic)}
                          className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] transition ${
                            active
                              ? 'border-sky-400 bg-sky-500/15 text-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.2)]'
                              : isDark
                                ? 'border-sky-400/15 bg-[#060c1a] text-slate-400 hover:border-sky-400/40 hover:text-slate-200'
                                : 'border-slate-300 bg-white text-slate-600 hover:border-sky-400'
                          }`}
                        >
                          {topic.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Direct Copy Email + Social Links */}
              <div className="space-y-3.5">
                <div
                  className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 font-mono text-sm ${
                    isDark
                      ? 'border-sky-400/20 bg-[#060c1a] text-slate-200'
                      : 'border-slate-300 bg-slate-50 text-slate-800'
                  }`}
                >
                  <span className="truncate">{PROFILE.email}</span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-sky-400/40 bg-sky-400/10 px-3 py-1 text-xs font-semibold text-sky-300 transition hover:bg-sky-400/20"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_22px_rgba(14,165,233,0.3)] transition hover:-translate-y-0.5 hover:from-sky-400 hover:to-blue-500 sm:text-sm"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email</span>
                  </a>
                  <a
                    href={PROFILE.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition hover:-translate-y-0.5 sm:text-sm ${
                      isDark
                        ? 'border-sky-400/20 bg-[#060c1a] text-slate-200 hover:border-sky-400/55 hover:text-sky-300'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-sky-400'
                    }`}
                  >
                    <Send className="h-4 w-4 text-sky-400" />
                    <span>Telegram</span>
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition hover:-translate-y-0.5 sm:text-sm ${
                      isDark
                        ? 'border-sky-400/20 bg-[#060c1a] text-slate-200 hover:border-sky-400/55 hover:text-sky-300'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-sky-400'
                    }`}
                  >
                    <Github className="h-4 w-4 text-sky-400" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition hover:-translate-y-0.5 sm:text-sm ${
                      isDark
                        ? 'border-sky-400/20 bg-[#060c1a] text-slate-200 hover:border-sky-400/55 hover:text-sky-300'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-sky-400'
                    }`}
                  >
                    <Linkedin className="h-4 w-4 text-sky-400" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Terminal-Framed Dispatch Form */}
            <form
              onSubmit={handleSubmit}
              className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border shadow-xl ${
                isDark ? 'border-sky-400/20 bg-[#070e1d]/95' : 'border-slate-200 bg-white'
              }`}
            >
              {/* Terminal Window Bar */}
              <div
                className={`flex items-center justify-between border-b px-4 py-2.5 ${
                  isDark ? 'border-sky-400/15 bg-[#0a1326]' : 'border-slate-200 bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-sky-400">
                  <MessageSquare className="h-3.5 w-3.5" />
                  comms-uplink.sh
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
                  <ShieldCheck className="h-3 w-3" />
                  TLS
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-slate-500">ACTIVE TOPIC</span>
                    <span className="rounded bg-sky-400/12 px-2 py-0.5 text-sky-300">
                      {selectedTopic.label}
                    </span>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1 block font-mono text-[11px] text-slate-400"
                    >
                      YOUR NAME
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1 block font-mono text-[11px] text-slate-400"
                    >
                      YOUR EMAIL
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="mb-1 block font-mono text-[11px] text-slate-400"
                    >
                      PROJECT OR ROLE DETAILS
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      placeholder="Tell me about your infrastructure, pipeline goals, or role..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-3 font-mono text-xs font-bold tracking-wider text-white shadow-[0_10px_25px_rgba(14,165,233,0.3)] transition hover:-translate-y-0.5 hover:from-sky-400 hover:to-blue-500"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{submitted ? 'Payload Ready — Opening Mail...' : 'Dispatch Message'}</span>
                  </button>

                  {submitted && (
                    <div className="flex items-center justify-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 py-2 font-mono text-[11px] text-emerald-300">
                      <Check className="h-3.5 w-3.5" />
                      <span>Inquiry formatted with [{selectedTopic.label}] subject.</span>
                    </div>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
