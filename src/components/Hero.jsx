import { useEffect, useState } from 'react';
import {
  Cpu,
  Play,
  RotateCcw,
  Activity,
  Globe,
  ShieldCheck,
  Wifi,
  Zap,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const CLUSTER_PRESETS = {
  PROD: {
    baseCpu: 41,
    baseNet: 95,
    uptime: '99.98%',
    uptimePct: 99,
    latency: 18,
    region: 'AS-SE-1',
    status: 'DEPLOYED',
    statusColor: 'text-emerald-400',
  },
  STG: {
    baseCpu: 27,
    baseNet: 88,
    uptime: '99.92%',
    uptimePct: 97,
    latency: 24,
    region: 'AP-SG-2',
    status: 'SYNCED',
    statusColor: 'text-sky-400',
  },
};

const DEPLOY_LINES = [
  { cmd: '$ ./deploy.sh --prod', out: null },
  { cmd: '> kubectl apply -f manifest.yaml', out: '✓ 4 resources configured' },
  { cmd: '> argocd sync portfolio', out: '✓ Synced · Healthy' },
  { cmd: '> curl /healthz', out: null, cursor: true },
];

function formatMissionTime(totalSeconds) {
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `T +${hrs}:${mins}:${secs}`;
}

export default function Hero({ isDark }) {
  const [missionSeconds, setMissionSeconds] = useState(447); // 00:07:27
  const [visibleLines, setVisibleLines] = useState(DEPLOY_LINES.length);
  const [isReplaying, setIsReplaying] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [avatarError, setAvatarError] = useState(false);
  const [clusterEnv, setClusterEnv] = useState('PROD');
  const [tickJitter, setTickJitter] = useState({ cpu: 0, net: 0, lat: 0 });
  const [sparkPoints, setSparkPoints] = useState([32, 48, 37, 54, 41, 49, 36, 44]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMissionSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      const cpuDelta = Math.round((Math.random() - 0.5) * 14);
      const netDelta = Math.round((Math.random() - 0.5) * 4);
      const latDelta = Math.round((Math.random() - 0.5) * 4);
      setTickJitter({ cpu: cpuDelta, net: netDelta, lat: latDelta });
      setSparkPoints((prev) => [
        ...prev.slice(1),
        Math.min(72, Math.max(20, CLUSTER_PRESETS[clusterEnv].baseCpu + cpuDelta)),
      ]);
    }, 2200);
    return () => clearInterval(id);
  }, [clusterEnv]);

  useEffect(() => {
    if (!isReplaying) return undefined;
    if (visibleLines >= DEPLOY_LINES.length) {
      setIsReplaying(false);
      return undefined;
    }
    const timer = setTimeout(() => setVisibleLines((c) => c + 1), 360);
    return () => clearTimeout(timer);
  }, [isReplaying, visibleLines]);

  const handleCardMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: Number((-py * 10).toFixed(2)), y: Number((px * 12).toFixed(2)) });
  };

  const handleCardLeave = () => setTilt({ x: 0, y: 0 });

  const cardSurface = isDark
    ? 'border-sky-400/15 bg-[#0a1326]/90 text-slate-100'
    : 'border-slate-200 bg-white/95 text-slate-900 shadow-lg';

  const preset = CLUSTER_PRESETS[clusterEnv];
  const liveCpu = Math.min(92, Math.max(12, preset.baseCpu + tickJitter.cpu));
  const liveNet = Math.min(99, Math.max(70, preset.baseNet + tickJitter.net));
  const liveLat = Math.max(9, preset.latency + tickJitter.lat);

  const telemetryRows = [
    { label: 'CPU', value: `${liveCpu}%`, percent: liveCpu, Icon: Cpu },
    { label: 'NET', value: `${liveNet}%`, percent: liveNet, Icon: Wifi },
    { label: 'UPTIME', value: preset.uptime, percent: preset.uptimePct, Icon: Activity },
  ];

  const minSpark = Math.min(...sparkPoints) - 4;
  const maxSpark = Math.max(...sparkPoints) + 4;
  const sparkRange = Math.max(8, maxSpark - minSpark);
  const sparkCoords = sparkPoints.map((val, idx) => ({
    x: idx * 28,
    y: Number((30 - ((val - minSpark) / sparkRange) * 24).toFixed(1)),
  }));
  const sparkPolyline = sparkCoords.map((pt) => `${pt.x},${pt.y}`).join(' ');
  const sparkArea = `0,34 ${sparkPolyline} ${sparkCoords[sparkCoords.length - 1].x},34`;
  const lastSpark = sparkCoords[sparkCoords.length - 1];

  return (
    <section id="top" className="pt-5 pb-16 md:pt-7 md:pb-20">
      <div className="mx-auto max-w-6xl px-5">
        {/* Top Mission Telemetry Strip */}
        <div
          className={`mb-8 flex flex-wrap items-center justify-between gap-3 border-b pb-3 font-mono text-[11px] tracking-widest ${
            isDark ? 'border-sky-400/12 text-slate-500' : 'border-slate-200 text-slate-500'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 font-semibold text-sky-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" />
              REC
            </span>
            <span>{PROFILE.missionCode}</span>
          </div>

          <div className="hidden items-center gap-5 sm:flex">
            <span>{formatMissionTime(missionSeconds)}</span>
            <span>HDG 045°</span>
            <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>SYS NOMINAL</span>
          </div>

          <span>V1.0</span>
        </div>

        {/* 3-Column Mission Control Centerpiece */}
        <div className="grid items-center gap-7 lg:grid-cols-[285px_1fr_295px]">
          {/* LEFT: UPGRADED MISSION CONTROL CARD */}
          <aside className={`card-sheen relative min-w-0 overflow-hidden rounded-2xl border p-4 backdrop-blur-md ${cardSurface}`}>
            {/* Header with PROD/STG switcher + LIVE pill */}
            <div className="mb-3.5 flex items-center justify-between gap-2 font-mono text-[10px] tracking-wider">
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>MISSION CONTROL</span>
              <div className="flex items-center gap-1.5">
                <div
                  className={`inline-flex rounded-md border p-0.5 ${
                    isDark ? 'border-sky-400/20 bg-[#060c1a]' : 'border-slate-200 bg-slate-100'
                  }`}
                >
                  {['PROD', 'STG'].map((env) => (
                    <button
                      key={env}
                      type="button"
                      onClick={() => setClusterEnv(env)}
                      className={`rounded px-1.5 py-0.5 text-[9px] font-bold transition ${
                        clusterEnv === env
                          ? 'bg-sky-500 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {env}
                    </button>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 font-semibold text-sky-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-400" />
                  LIVE
                </span>
              </div>
            </div>

            {/* Aerospace Radar Scope */}
            <div
              className={`relative mx-auto mb-3.5 grid h-44 w-44 place-items-center rounded-full border ${
                isDark ? 'border-sky-400/20 bg-[#050b18]' : 'border-slate-200 bg-slate-950'
              }`}
            >
              {/* Crosshair Axes */}
              <div className="pointer-events-none absolute inset-x-4 top-1/2 h-px bg-sky-400/12" />
              <div className="pointer-events-none absolute inset-y-4 left-1/2 w-px bg-sky-400/12" />

              {/* Concentric Rings + Sonar Pulse */}
              <div className="absolute inset-2 rounded-full border border-sky-400/60 shadow-[0_0_24px_rgba(56,189,248,0.3)]" />
              <div className="absolute inset-7 rounded-full border border-dashed border-sky-400/20" />
              <div className="absolute inset-12 rounded-full border border-sky-400/15" />
              <div className="animate-radar absolute inset-2 rounded-full bg-[conic-gradient(from_0deg,rgba(56,189,248,0.32),transparent_38%)]" />

              {/* Remote Edge Node Blips */}
              <span
                className="absolute top-8 right-10 h-1.5 w-1.5 animate-ping rounded-full bg-emerald-400"
                aria-hidden="true"
              />
              <span
                className="absolute bottom-9 left-9 h-1.5 w-1.5 animate-pulse rounded-full bg-sky-300"
                aria-hidden="true"
              />

              {/* Cardinal Ticks */}
              <span className="absolute top-1.5 font-mono text-[8.5px] font-semibold text-sky-400/75">N</span>
              <span className="absolute right-2 font-mono text-[8.5px] font-semibold text-sky-400/75">E</span>
              <span className="absolute bottom-1.5 font-mono text-[8.5px] font-semibold text-sky-400/75">S</span>
              <span className="absolute left-2 font-mono text-[8.5px] font-semibold text-sky-400/75">W</span>

              {/* Center KH Pin */}
              <div className="relative z-10 text-center font-mono">
                <span className="mx-auto mb-1 block h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
                <span className="block text-[10px] font-bold tracking-widest text-sky-400">
                  {PROFILE.countryCode}
                </span>
                <span className="block text-[9px] tracking-widest text-slate-200">
                  {PROFILE.location}
                </span>
                <span className="mt-1 inline-block rounded bg-[#050b18]/90 px-1.5 py-0.5 text-[8px] text-slate-300">
                  11.55°N · 104.92°E
                </span>
              </div>
            </div>

            {/* Live Telemetry Bars + Sparkline */}
            <div className="space-y-2.5 font-mono text-[11px]">
              {telemetryRows.map(({ label, value, percent, Icon }) => (
                <div key={label}>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-slate-400">
                      <Icon className="h-3 w-3 text-sky-400" />
                      {label}
                    </span>
                    <span className={isDark ? 'text-slate-200' : 'text-slate-800'}>{value}</span>
                  </div>
                  <div
                    className={`h-1.5 w-full overflow-hidden rounded-full ${
                      isDark ? 'bg-slate-800/90' : 'bg-slate-200'
                    }`}
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-300 shadow-[0_0_8px_rgba(56,189,248,0.5)] transition-all duration-700"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              ))}

              {/* Mini CPU Sparkline */}
              <div
                className={`rounded-lg border px-2.5 py-1.5 ${
                  isDark ? 'border-sky-400/12 bg-[#060c1a]' : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div className="mb-1 flex items-center justify-between text-[9px] text-slate-500">
                  <span>LOAD WAVEFORM</span>
                  <span className="text-sky-400">{liveLat}ms RTT</span>
                </div>
                <svg viewBox="0 0 196 34" className="h-7 w-full overflow-visible" aria-hidden="true">
                  <defs>
                    <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(56,189,248,0.35)" />
                      <stop offset="100%" stopColor="rgba(56,189,248,0)" />
                    </linearGradient>
                  </defs>
                  <polygon fill="url(#sparkFill)" points={sparkArea} />
                  <polyline
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={sparkPolyline}
                  />
                  <circle cx={lastSpark.x} cy={lastSpark.y} r="3" fill="#bae6fd" />
                </svg>
              </div>

              <div className="space-y-1.5 border-t border-sky-400/12 pt-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <Zap className="h-3 w-3 text-sky-400" />
                    LATENCY
                  </span>
                  <span className={isDark ? 'text-slate-200' : 'text-slate-800'}>{liveLat} ms</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <Globe className="h-3 w-3 text-sky-400" />
                    REGION
                  </span>
                  <span className={isDark ? 'text-slate-200' : 'text-slate-800'}>{preset.region}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <ShieldCheck className="h-3 w-3 text-sky-400" />
                    STATUS
                  </span>
                  <span className={`font-semibold ${preset.statusColor}`}>{preset.status}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* CENTER: 3D TILT CREW PASS ID BADGE (Midnight Navy + Sky Blue matching user's color reference) */}
          <div className="flex min-w-0 flex-col items-center">
            {/* Lanyard Clip */}
            <div className="h-3 w-12 rounded-t-md border border-b-0 border-sky-400/30 bg-[#0d1832] shadow-inner" />

            <div
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{
                transform: `perspective(950px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
              className="w-full max-w-[320px] overflow-hidden rounded-2xl border border-sky-400/25 bg-[#081022] shadow-[0_28px_70px_rgba(2,6,23,0.85)] transition-transform duration-150 ease-out"
            >
              {/* Deep Midnight-Navy Metallic Header */}
              <div className="flex items-center justify-between border-b border-sky-400/20 bg-gradient-to-r from-[#0b152c] via-[#11234a] to-[#0b152c] px-4 py-3 text-white">
                <div>
                  <span className="block font-mono text-[9px] tracking-[0.22em] text-sky-300/85">
                    CREW PASS · 2026
                  </span>
                  <span className="font-mono text-sm font-bold tracking-tight">
                    {PROFILE.brandPrefix}
                    <span className="text-sky-400">{PROFILE.brandSuffix}</span>
                  </span>
                </div>

                {/* Gold EMV Smart Chip */}
                <div
                  className="grid h-7 w-9 grid-cols-3 gap-0.5 rounded-md border border-amber-200/60 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 p-1 shadow-inner"
                  aria-hidden="true"
                >
                  <span className="rounded-[1px] border border-amber-900/30" />
                  <span className="rounded-[1px] border border-amber-900/30" />
                  <span className="rounded-[1px] border border-amber-900/30" />
                  <span className="rounded-[1px] border border-amber-900/30" />
                  <span className="rounded-[1px] border border-amber-900/30" />
                  <span className="rounded-[1px] border border-amber-900/30" />
                </div>
              </div>

              {/* Portrait Frame */}
              <div className="px-4 pt-4">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-sky-400/25 bg-gradient-to-b from-[#0ea5e9] to-[#1d4ed8]">
                  {!avatarError ? (
                    <img
                      src={PROFILE.avatarUrl}
                      alt={`${PROFILE.name} portrait`}
                      onError={() => setAvatarError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center font-mono text-3xl font-bold text-white">
                      {PROFILE.initials}
                    </div>
                  )}
                </div>

                {/* Electric Sky-Blue Security Bar */}
                <div className="mt-3.5 h-1.5 w-full rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-300" />
              </div>

              {/* Card Identity & Barcode Footer */}
              <div className="px-4 pt-3.5 pb-4 text-white">
                <h1 className="text-xl font-bold tracking-tight">{PROFILE.name}</h1>
                <p className="mt-0.5 font-mono text-[11px] tracking-widest text-sky-300/80">
                  {PROFILE.role}
                </p>

                <div className="mt-4 flex items-end justify-between border-t border-sky-400/15 pt-3">
                  <div className="font-mono">
                    <span className="block text-[9px] text-slate-400">ID</span>
                    <span className="text-[11px] tracking-wider text-slate-200">
                      {PROFILE.crewId}
                    </span>
                  </div>

                  {/* Crisp Barcode SVG */}
                  <svg width="76" height="22" viewBox="0 0 76 22" className="text-sky-200/80" aria-hidden="true">
                    <rect x="0" y="0" width="2" height="22" fill="currentColor" />
                    <rect x="4" y="0" width="1" height="22" fill="currentColor" />
                    <rect x="7" y="0" width="3" height="22" fill="currentColor" />
                    <rect x="12" y="0" width="1" height="22" fill="currentColor" />
                    <rect x="15" y="0" width="2" height="22" fill="currentColor" />
                    <rect x="19" y="0" width="4" height="22" fill="currentColor" />
                    <rect x="25" y="0" width="1" height="22" fill="currentColor" />
                    <rect x="28" y="0" width="2" height="22" fill="currentColor" />
                    <rect x="33" y="0" width="3" height="22" fill="currentColor" />
                    <rect x="38" y="0" width="1" height="22" fill="currentColor" />
                    <rect x="41" y="0" width="2" height="22" fill="currentColor" />
                    <rect x="45" y="0" width="1" height="22" fill="currentColor" />
                    <rect x="48" y="0" width="4" height="22" fill="currentColor" />
                    <rect x="54" y="0" width="2" height="22" fill="currentColor" />
                    <rect x="58" y="0" width="1" height="22" fill="currentColor" />
                    <rect x="61" y="0" width="3" height="22" fill="currentColor" />
                    <rect x="66" y="0" width="2" height="22" fill="currentColor" />
                    <rect x="70" y="0" width="1" height="22" fill="currentColor" />
                    <rect x="73" y="0" width="3" height="22" fill="currentColor" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: DEPLOY.SH TERMINAL + 2 KPI CARDS */}
          <div className="min-w-0 space-y-3.5">
            <div className={`overflow-hidden rounded-2xl border backdrop-blur-md ${cardSurface}`}>
              <div
                className={`flex items-center justify-between border-b px-4 py-2.5 ${
                  isDark ? 'border-sky-400/12 bg-[#070e1d]' : 'border-slate-200 bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="font-mono text-[11px] tracking-wider text-slate-400">DEPLOY.SH</span>
                <button
                  type="button"
                  onClick={() => {
                    setVisibleLines(1);
                    setIsReplaying(true);
                  }}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-sky-400 hover:text-sky-300"
                  title="Replay deploy script"
                >
                  {isReplaying ? (
                    <RotateCcw className="h-3 w-3 animate-spin" />
                  ) : (
                    <Play className="h-2.5 w-2.5 fill-current" />
                  )}
                  <span>live</span>
                </button>
              </div>

              <div className="space-y-2.5 p-4 font-mono text-xs">
                {DEPLOY_LINES.slice(0, visibleLines).map((item) => (
                  <div key={item.cmd}>
                    <div className={isDark ? 'text-slate-200' : 'text-slate-800'}>
                      {item.cmd}
                      {item.cursor && (
                        <span className="animate-cursor ml-1 inline-block h-3.5 w-2 bg-sky-400 align-middle" />
                      )}
                    </div>
                    {item.out && <div className="mt-0.5 text-emerald-400">{item.out}</div>}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div className={`rounded-xl border p-4 font-mono ${cardSurface}`}>
                <span className="block text-[10px] tracking-widest text-slate-400">DEPLOYS</span>
                <span className="mt-1 block text-2xl font-bold text-sky-400">142</span>
              </div>
              <div className={`rounded-xl border p-4 font-mono ${cardSurface}`}>
                <span className="block text-[10px] tracking-widest text-slate-400">UPTIME</span>
                <span className="mt-1 block text-2xl font-bold text-emerald-400">99.98%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
