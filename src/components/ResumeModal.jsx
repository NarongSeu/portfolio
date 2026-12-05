import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Download, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_ITEMS,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData';

const CV_TECHNICAL_SKILLS = [
  'Full-Stack Web Development (React, Next.js, TypeScript, Tailwind CSS)',
  'Backend Engineering (Java, Spring Boot, NestJS, REST API, WebSocket)',
  'DevOps & CI/CD Pipeline Automation',
  'UX / UI Design & Responsive Prototyping',
  'Database Design, Modeling & Query Optimization',
  'Linux System Administration & Server Hardening',
  'Software Development Life Cycle (SDLC)',
  'Bash & Shell Scripting',
];

const CV_TOOLS = [
  'Docker & Docker Compose (Multi-Stage Builds)',
  'Kubernetes & Container Orchestration',
  'Docker Hub & GitHub Container Registry (GHCR)',
  'Jenkins & GitHub Actions (CI/CD)',
  'Argo CD & Ansible (Configuration Management)',
  'Terraform (Infrastructure as Code)',
  'Prometheus, Grafana & Loki (Monitoring & Observability)',
  'SonarQube & Trivy (Code Quality & CVE Scanning)',
  'AWS (EC2, RDS, S3, VPC, IAM), Google Cloud (GCP) & DigitalOcean',
  'Nginx Reverse Proxy, systemd, Certbot TLS & UFW',
  'PostgreSQL, MySQL & Redis',
  'Keycloak & JWT Authentication',
];

const CV_PROJECT_DETAILS = {
  devsolve: {
    heading: 'DevSolve — Collaborative Developer Platform & Marketplace',
    description:
      'Collaborative platform and developer marketplace built for engineering teams and security researchers, combining Q&A bug fixing with vetted templates and private bounty escrow programs.',
    features: [
      'Problems & Solutions — Collaborative Q&A workflows and verified code solutions for developers',
      'DevSolve Toolbox — Reusable starter modules, tooling workflows, and engineering showcases',
      'Security Programs — Private vulnerability reporting with guaranteed bounty escrow workflows',
      'Zero-downtime releases — Automated Docker & Kubernetes deployment behind Nginx TLS edge',
      'Performance & caching — Sub-120ms API P95 latency backed by PostgreSQL and Redis',
    ],
  },
  codecompass: {
    heading: 'CodeCompass — Online Coding Challenge (Team Project)',
    description:
      'Developed a LeetCode-style coding practice platform designed to help students, beginners, and developers strengthen algorithmic thinking and problem-solving skills through structured coding challenges and automated evaluation.',
    features: [
      'Online coding challenge and problem-solving platform',
      'Real-time code submission, compilation, and automated judging flows',
      'Problem categorization by difficulty, topic, and tags',
      'User progress tracking and performance analytics',
      'Secure authentication, user management, and RBAC',
      'Leaderboard and challenge-based learning experience',
    ],
  },
};

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-slate-950/90 p-2 backdrop-blur-md sm:p-6 print:static print:block print:overflow-visible print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="my-2 w-full max-w-[850px] overflow-hidden rounded-xl border border-sky-400/35 bg-[#0a1326] shadow-2xl print:my-0 print:max-w-none print:rounded-none print:border-0 print:bg-white print:shadow-none">
        {/* Sticky Viewer Toolbar (hidden when printing) */}
        <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-sky-400/20 bg-[#070e1d]/95 px-4 py-3 backdrop-blur sm:px-6 print:hidden">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="font-mono text-xs font-semibold text-sky-400">
              CURRICULUM VITAE // {PROFILE.name.toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-3.5 py-1.5 font-mono text-xs font-semibold text-white shadow-[0_4px_14px_rgba(14,165,233,0.3)] transition hover:from-sky-400 hover:to-blue-500"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <a
              href={PROFILE.cvUrl}
              download="Seu-Narong-CV.md"
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/25 bg-sky-400/10 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-sky-400/55 hover:text-white"
            >
              <Download className="h-3.5 w-3.5 text-sky-400" />
              <span>.MD</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1 rounded-lg border border-sky-400/25 px-2.5 py-1.5 font-mono text-xs text-slate-300 transition hover:border-sky-400/55 hover:text-white"
              aria-label="Close resume preview"
            >
              <span>ESC</span>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Crisp Formal White Paper CV Sheet */}
        <div className="bg-slate-900/50 p-3 sm:p-6 print:bg-white print:p-0">
          <article className="mx-auto bg-white px-6 py-8 text-slate-800 shadow-[0_12px_40px_rgba(0,0,0,0.45)] sm:px-12 sm:py-10 print:px-8 print:py-6 print:shadow-none">
            {/* Document Header: Portrait Photo + Name + Aligned Contact Rows */}
            <header className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="h-32 w-28 shrink-0 overflow-hidden border border-slate-200 bg-sky-50 shadow-sm">
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h2
                  id="resume-modal-title"
                  className="text-2xl font-extrabold tracking-wide text-[#0d4a8b] uppercase sm:text-[26px]"
                >
                  {PROFILE.name}
                </h2>
                <p className="mt-0.5 text-xs font-semibold tracking-wide text-slate-600">
                  Full-Stack Software Developer · DevOps &amp; Cloud Engineer
                </p>

                <dl className="mt-2.5 grid grid-cols-[88px_1fr] gap-y-1 text-[13px] leading-snug text-slate-800">
                  <dt className="font-medium text-slate-600">Location:</dt>
                  <dd>Phnom Penh, Cambodia</dd>

                  <dt className="font-medium text-slate-600">Email:</dt>
                  <dd>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-slate-900 underline decoration-slate-400 underline-offset-2 hover:text-[#0d4a8b]"
                    >
                      {PROFILE.email}
                    </a>
                  </dd>

                  <dt className="font-medium text-slate-600">GitHub:</dt>
                  <dd>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-900 underline decoration-slate-400 underline-offset-2 hover:text-[#0d4a8b]"
                    >
                      github.com/narongseu
                    </a>
                  </dd>

                  <dt className="font-medium text-slate-600">LinkedIn:</dt>
                  <dd>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-900 underline decoration-slate-400 underline-offset-2 hover:text-[#0d4a8b]"
                    >
                      linkedin.com/in/narongseu
                    </a>
                  </dd>

                  <dt className="font-medium text-slate-600">Telegram:</dt>
                  <dd>
                    <a
                      href={PROFILE.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-900 underline decoration-slate-400 underline-offset-2 hover:text-[#0d4a8b]"
                    >
                      t.me/narongseu
                    </a>
                  </dd>
                </dl>
              </div>
            </header>

            {/* SUMMARY */}
            <section className="mb-6">
              <h3 className="mb-2 border-b-[1.5px] border-[#0d4a8b] pb-1 text-sm font-bold tracking-wide text-[#0d4a8b] uppercase">
                Summary
              </h3>
              <p className="text-[13.5px] leading-relaxed text-slate-800">
                Full-Stack Software Developer and DevOps &amp; Cloud Engineer with hands-on
                experience in building automated CI/CD pipelines, containerized applications,
                cloud infrastructure as code, and production-grade web systems. Skilled in Docker,
                Kubernetes, Jenkins, GitHub Actions, Terraform, React, Next.js, Spring Boot,
                NestJS, and PostgreSQL.
              </p>
            </section>

            {/* PROJECT EXPERIENCE */}
            <section className="mb-6">
              <h3 className="mb-3 border-b-[1.5px] border-[#0d4a8b] pb-1 text-sm font-bold tracking-wide text-[#0d4a8b] uppercase">
                Project Experience
              </h3>

              <div className="space-y-4">
                {PROJECTS.map((proj) => {
                  const detail = CV_PROJECT_DETAILS[proj.id];
                  const heading = detail?.heading || proj.title;
                  const description = detail?.description || proj.subtitle;
                  const features = detail?.features || [proj.metric];

                  return (
                    <div key={proj.id} className="break-inside-avoid">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-[14px] font-bold text-slate-900">{heading}</h4>
                        <div className="flex flex-wrap items-center gap-2 text-[11.5px] print:hidden">
                          {proj.liveUrl && (
                            <a
                              href={proj.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-[#0d4a8b] underline"
                            >
                              Live
                            </a>
                          )}
                          {proj.repos?.length ? (
                            proj.repos.map((repo) => (
                              <a
                                key={repo.url}
                                href={repo.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-[#0d4a8b] underline"
                              >
                                {repo.label}
                              </a>
                            ))
                          ) : (
                            proj.repoUrl && (
                              <a
                                href={proj.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-[#0d4a8b] underline"
                              >
                                GitHub
                              </a>
                            )
                          )}
                        </div>
                      </div>

                      <p className="mt-1 text-[13px] leading-relaxed text-slate-800">
                        {description}
                      </p>

                      <p className="mt-1.5 text-[13px] font-bold text-slate-900">Key features:</p>
                      <ul className="mt-0.5 list-disc space-y-0.5 pl-6 text-[13px] leading-snug text-slate-800">
                        {features.map((feat) => (
                          <li key={feat}>{feat}</li>
                        ))}
                      </ul>

                      <p className="mt-1.5 text-[13px] text-slate-800">
                        <strong className="font-bold text-slate-900">Technologies:</strong>{' '}
                        {proj.stack.join(', ')}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* EDUCATION */}
            <section className="mb-6 break-inside-avoid">
              <h3 className="mb-3 border-b-[1.5px] border-[#0d4a8b] pb-1 text-sm font-bold tracking-wide text-[#0d4a8b] uppercase">
                Education
              </h3>

              <div className="space-y-3">
                {EDUCATION_ITEMS.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-[13.5px] font-bold text-slate-900">
                        {edu.institution}
                      </span>
                      <span className="text-[13px] font-bold text-slate-900">{edu.period}</span>
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-6 text-[13px] text-slate-800">
                      {edu.programs.map((prog) => (
                        <li key={prog}>{prog}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* ADDITIONAL INFORMATION */}
            <section className="break-inside-avoid">
              <h3 className="mb-3 border-b-[1.5px] border-[#0d4a8b] pb-1 text-sm font-bold tracking-wide text-[#0d4a8b] uppercase">
                Additional Information
              </h3>

              <ul className="list-disc space-y-2.5 pl-5 text-[13px] text-slate-800">
                <li>
                  <strong className="font-bold text-slate-900">Technical Skills:</strong>
                  <ul className="mt-1 list-[circle] space-y-0.5 pl-6">
                    {CV_TECHNICAL_SKILLS.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </li>

                <li>
                  <strong className="font-bold text-slate-900">Tools:</strong>
                  <ul className="mt-1 list-[circle] space-y-0.5 pl-6">
                    {CV_TOOLS.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </li>

                <li>
                  <strong className="font-bold text-slate-900">Languages:</strong>
                  <ul className="mt-1 list-[circle] space-y-0.5 pl-6">
                    <li>Khmer (Native)</li>
                    <li>English (Technical &amp; Conversational)</li>
                  </ul>
                </li>

                <li>
                  <strong className="font-bold text-slate-900">Certifications:</strong>
                  <ul className="mt-1 list-[circle] space-y-0.5 pl-6">
                    {CERTIFICATIONS.map((cert) => (
                      <li key={cert.id}>
                        {cert.title} — {cert.issuer} ({cert.date})
                      </li>
                    ))}
                    <li>IT Professional — DevOps (ISTAD — In Progress)</li>
                  </ul>
                </li>
              </ul>
            </section>
          </article>
        </div>
      </div>
    </div>,
    document.body
  );
}
