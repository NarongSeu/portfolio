import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Cpu,
  Database,
  Gauge,
  Network,
  Server,
  Shield,
  Zap,
} from 'lucide-react';

interface InfraNode {
  id: string;
  title: string;
  category: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  accent: string;
  summary: string;
  specs: string[];
  metrics: { label: string; value: string }[];
  Icon: typeof Shield;
}

const INFRA_NODES: InfraNode[] = [
  {
    id: 'security',
    title: 'SECURITY & FIREWALL',
    category: 'ZERO TRUST EDGE',
    x: 18,
    y: 26,
    accent: 'text-cyan-300 border-cyan-400/50',
    summary:
      'Enforces UFW host firewalling, TLS 1.3 termination, IAM least-privilege roles, and automated Trivy CVE image scanning before deployment.',
    specs: ['Trivy CVE Gate', 'UFW & Security Groups', 'Certbot TLS 1.3', '0600 Secrets'],
    metrics: [
      { label: 'CRITICAL CVES', value: '0' },
      { label: 'TLS GRADE', value: 'A+' },
    ],
    Icon: Shield,
  },
  {
    id: 'load-balancer',
    title: 'LOAD BALANCERS',
    category: 'TRAFFIC ROUTING',
    x: 50,
    y: 16,
    accent: 'text-sky-300 border-sky-400/50',
    summary:
      'Health-gated Nginx upstreams route traffic cleanly between standby and active container ports for zero-downtime blue/green releases.',
    specs: ['Nginx Upstream', 'HTTP /healthz Probe', 'Zero-Downtime Reload', 'Gzip & Caching'],
    metrics: [
      { label: 'CUTOVER LOSS', value: '0 pkt' },
      { label: 'UPTIME SLA', value: '99.98%' },
    ],
    Icon: Network,
  },
  {
    id: 'optimization',
    title: 'OPTIMIZATION',
    category: 'BUILD & COST',
    x: 82,
    y: 25,
    accent: 'text-indigo-300 border-indigo-400/50',
    summary:
      'Multi-stage Docker builds shrink runtime images by 74% while Terraform non-prod teardown schedules cut idle cloud spend by 60%.',
    specs: ['Multi-Stage Alpine', 'Layer Caching', 'Non-Root Runtime', 'Auto-Teardown'],
    metrics: [
      { label: 'IMAGE SIZE', value: '215 MB' },
      { label: 'CLOUD SAVED', value: '-60%' },
    ],
    Icon: Gauge,
  },
  {
    id: 'monitoring',
    title: 'MONITORING',
    category: 'OBSERVABILITY',
    x: 17,
    y: 70,
    accent: 'text-emerald-300 border-emerald-400/50',
    summary:
      'Prometheus scrapes Node Exporter, cAdvisor, Nginx, and Postgres every 15s—triggering Grafana alerts and Telegram notifications in under 90s.',
    specs: ['Prometheus 15s', 'Grafana Golden Signals', 'cAdvisor', '10MB Log Rotation'],
    metrics: [
      { label: 'ALERT MTTD', value: '< 90s' },
      { label: '5XX RATE', value: '0.01%' },
    ],
    Icon: Activity,
  },
  {
    id: 'compute',
    title: 'COMPUTE NODES',
    category: 'CORE RUNTIME',
    x: 50,
    y: 50,
    accent: 'text-cyan-300 border-cyan-400/70',
    summary:
      'Containerized Spring Boot, NestJS, and React workloads orchestrated on Kubernetes (k3s/EKS) and Docker Compose with cgroup resource caps.',
    specs: ['Docker & K8s', 'Spring Boot + React', 'Immutable :git-sha', 'Auto-Restart'],
    metrics: [
      { label: 'DEPLOYS', value: '142' },
      { label: 'ROLLBACK', value: '< 30s' },
    ],
    Icon: Cpu,
  },
  {
    id: 'database',
    title: 'DATABASE CLUSTERS',
    category: 'DATA LAYER',
    x: 83,
    y: 68,
    accent: 'text-violet-300 border-violet-400/50',
    summary:
      'Managed PostgreSQL in private VPC subnets paired with Redis in-memory caching and encrypted nightly pg_dump backups synced to S3.',
    specs: ['PostgreSQL Private VPC', 'Redis Cache + Pub/Sub', 'Automated S3 Backups', 'Indexed Queries'],
    metrics: [
      { label: 'API P95', value: '18 ms' },
      { label: 'PUBLIC PORTS', value: '0' },
    ],
    Icon: Database,
  },
  {
    id: 'gateway',
    title: 'API GATEWAY',
    category: 'CORE DATA CENTER',
    x: 50,
    y: 84,
    accent: 'text-sky-300 border-sky-400/50',
    summary:
      'Ingress gateway enforcing rate limits, WebSocket upgrades, CORS rules, and reverse proxy routing across microservices.',
    specs: ['Reverse Proxy', 'WebSocket Support', 'Rate Limiting', 'AS-SE-1 Edge'],
    metrics: [
      { label: 'NET THROUGHPUT', value: '95%' },
      { label: 'REGION', value: 'AS-SE-1' },
    ],
    Icon: Server,
  },
];

/* Directed SVG paths (viewBox 0 0 1000 560) connecting nodes in an isometric hub topology */
const BUS_PATHS = [
  { id: 'b1', from: 'gateway', to: 'compute', d: 'M 500 470 L 500 280', color: '#38bdf8' },
  { id: 'b2', from: 'compute', to: 'load-balancer', d: 'M 500 280 L 500 90', color: '#22d3ee' },
  { id: 'b3', from: 'security', to: 'compute', d: 'M 180 146 L 340 280 L 500 280', color: '#38bdf8' },
  { id: 'b4', from: 'compute', to: 'optimization', d: 'M 500 280 L 660 280 L 820 140', color: '#818cf8' },
  { id: 'b5', from: 'compute', to: 'monitoring', d: 'M 500 280 L 340 280 L 170 392', color: '#34d399' },
  { id: 'b6', from: 'compute', to: 'database', d: 'M 500 280 L 660 280 L 830 380', color: '#a78bfa' },
  { id: 'b7', from: 'gateway', to: 'monitoring', d: 'M 500 470 L 320 470 L 170 392', color: '#38bdf8' },
  { id: 'b8', from: 'gateway', to: 'database', d: 'M 500 470 L 680 470 L 830 380', color: '#818cf8' },
];

export default function CloudTopologyMap({ isDark = true }) {
  const [selectedId, setSelectedId] = useState('compute');
  const activeNode = INFRA_NODES.find((n) => n.id === selectedId) || INFRA_NODES[4];
  const ActiveIcon = activeNode.Icon;

  return (
    <div
      className={`mb-10 overflow-hidden rounded-3xl border shadow-2xl ${
        isDark
          ? 'border-cyan-500/25 bg-[#060b16] text-slate-100'
          : 'border-slate-300 bg-[#070d1b] text-slate-100'
      }`}
    >
      {/* Console Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-500/15 bg-[#081022]/90 px-5 py-3 font-mono text-[11px]">
        <div className="flex items-center gap-2.5 text-cyan-400">
          <Zap className="h-3.5 w-3.5 animate-pulse" />
          <span className="font-semibold tracking-widest">
            INTERACTIVE CLOUD ARCHITECTURE MESH
          </span>
        </div>
        <span className="text-slate-400">
          Click any infrastructure node to inspect live routing &amp; specs
        </span>
      </div>

      <div className="grid lg:grid-cols-[1.35fr_0.65fr]">
        {/* Left: Isometric Multi-Bus Interactive Canvas */}
        <div className="bg-square-grid relative min-h-[430px] overflow-hidden p-4 sm:min-h-[480px]">
          {/* Ambient Center & Corner Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-10 bottom-10 h-44 w-44 rounded-full bg-violet-500/15 blur-[80px]"
          />

          {/* Isometric Platform Base Outline */}
          <svg
            viewBox="0 0 1000 560"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Isometric Diamond Base Plates */}
            <polygon
              points="500,32 930,280 500,528 70,280"
              fill="rgba(14,165,233,0.03)"
              stroke="rgba(56,189,248,0.18)"
              strokeWidth="1.5"
            />
            <polygon
              points="500,115 790,280 500,445 210,280"
              fill="rgba(56,189,248,0.04)"
              stroke="rgba(56,189,248,0.22)"
              strokeWidth="1.2"
              strokeDasharray="6 6"
            />

            {/* Glowing Fiber-Optic Data Buses + Animated Packets */}
            {BUS_PATHS.map((bus, idx) => {
              const highlighted = bus.from === selectedId || bus.to === selectedId;
              return (
                <g key={bus.id}>
                  <path
                    d={bus.d}
                    fill="none"
                    stroke={bus.color}
                    strokeOpacity={highlighted ? 0.85 : 0.25}
                    strokeWidth={highlighted ? 3.5 : 2}
                    strokeLinecap="round"
                  />
                  {/* Traveling Data Packet */}
                  <motion.circle
                    r={highlighted ? 5 : 3.5}
                    fill={bus.color}
                    style={{ offsetPath: `path('${bus.d}')` } as React.CSSProperties}
                    animate={{ offsetDistance: ['0%', '100%'] }}
                    transition={{
                      duration: highlighted ? 1.5 : 2.6,
                      delay: idx * 0.28,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                </g>
              );
            })}
          </svg>

          {/* 7 Interactive Clickable Nodes */}
          {INFRA_NODES.map((node) => {
            const Icon = node.Icon;
            const isSelected = node.id === selectedId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className={`group absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-xl border px-3 py-2 text-center backdrop-blur-md transition-all duration-200 ${
                  isSelected
                    ? 'scale-108 border-cyan-300 bg-[#0d2144]/95 shadow-[0_0_26px_rgba(34,211,238,0.45)]'
                    : 'border-sky-400/25 bg-[#081226]/90 hover:scale-105 hover:border-cyan-400/60'
                }`}
              >
                <div className="flex flex-col items-center gap-1">
                  <span
                    className={`grid h-8 w-8 place-items-center rounded-lg border bg-[#060c1a] ${
                      isSelected ? 'border-cyan-400/60 text-cyan-300' : node.accent
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="whitespace-nowrap font-mono text-[9.5px] font-bold tracking-wider text-slate-100 sm:text-[10px]">
                    {node.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Active Node Telemetry Inspector */}
        <aside className="flex flex-col justify-between border-t border-cyan-500/15 bg-[#081022]/95 p-6 lg:border-t-0 lg:border-l">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <span className="rounded-full border border-cyan-400/35 bg-cyan-500/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-widest text-cyan-300">
                {activeNode.category}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                ACTIVE NODE
              </span>
            </div>

            <div className="mb-3 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-400/40 bg-[#060c1a] text-cyan-300">
                <ActiveIcon className="h-5 w-5" />
              </span>
              <h3 className="font-mono text-lg font-bold tracking-tight text-white">
                {activeNode.title}
              </h3>
            </div>

            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              {activeNode.summary}
            </p>

            {/* Key Metrics */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              {activeNode.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-sky-400/20 bg-[#060c1a] p-3 font-mono"
                >
                  <span className="block text-[9px] tracking-widest text-slate-400">
                    {m.label}
                  </span>
                  <span className="mt-1 block text-base font-bold text-cyan-300">{m.value}</span>
                </div>
              ))}
            </div>

            {/* Stack Specs */}
            <div className="mt-5">
              <span className="mb-2 block font-mono text-[10px] tracking-widest text-slate-500">
                DEPLOYED CONTROLS
              </span>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                {activeNode.specs.map((spec) => (
                  <span
                    key={spec}
                    className="rounded-md border border-sky-400/20 bg-[#060c1a] px-2.5 py-1 text-slate-300"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-cyan-500/15 pt-3 font-mono text-[10px] text-slate-500">
            BUS SYNC: <span className="text-cyan-400">FIBER MESH NOMINAL</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
