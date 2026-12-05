export const PROFILE = {
  name: 'Seu Narong',
  brandPrefix: 'narong',
  brandSuffix: '.dev',
  handle: 'seu_narong@devops:~$',
  initials: 'SN',
  crewId: 'SN · 2026 · 001',
  missionCode: 'MISSION · SN-2026',
  role: 'FULL-STACK · DEVOPS ENGINEER',
  location: 'CAMBODIA',
  countryCode: 'KH',
  region: 'AS-SE-1',
  status: 'OPEN TO DEVOPS, CLOUD & FULL-STACK ROLES',
  email: 'narongseu123@gmail.com',
  github: 'https://github.com/narongseu',
  linkedin: 'https://linkedin.com/in/narongseu',
  telegram: 'https://t.me/narongseu',
  cvUrl: '/Seu-Narong-CV.md',
  avatarUrl: '/avatar.jpg',
};

export const TELEMETRY_BARS = [
  { label: 'CPU', value: '41%', percent: 41 },
  { label: 'NET', value: '95%', percent: 95 },
  { label: 'UPTIME', value: '99.98%', percent: 99 },
];

export const HERO_METRICS = [
  { value: '-91%', label: 'Deploy Time (45m -> 3.8m)' },
  { value: '0s', label: 'Release Downtime' },
  { value: '-74%', label: 'Docker Image Footprint' },
  { value: '99.98%', label: 'Measured Uptime' },
];

export const BIO_VARIATIONS = [
  {
    id: 'reliability',
    label: 'Reliability & Speed',
    headline: 'Ship Code Faster Without Breaking Production.',
    bio: 'I bridge software development and resilient production operations. By combining automated CI/CD pipelines, multi-stage Docker containerization, and reproducible AWS & Linux infrastructure, I eliminate manual deployment bottlenecks and configuration drift.',
  },
  {
    id: 'hybrid',
    label: 'Backend-to-Prod',
    headline: 'From Local Commit to Resilient Production.',
    bio: 'Working across React, Spring Boot, Node.js, and cloud infrastructure, I understand both how applications run and how production behaves under load. I containerize services, tune PostgreSQL and Nginx, and codify AWS infrastructure for fast, safe delivery.',
  },
  {
    id: 'automation',
    label: 'Systems & Automation',
    headline: 'Automate Everything. Deploy With Zero Guesswork.',
    bio: 'Manual checklists do not scale—reliable systems rely on automation, strict secrets isolation, and clear observability. I build self-healing Linux hosts and immutable CI/CD pipelines that validate every commit before it reaches live traffic.',
  },
];

export const PROJECTS = [
  {
    id: 'devsolve',
    featured: true,
    category: 'Full-Stack & Cloud',
    env: 'FEATURED',
    liveStatus: 'Live',
    impact: '99.98% Uptime',
    title: 'DevSolve',
    tagline: 'Collaborative platform & developer marketplace built for engineering teams.',
    subtitle:
      'DevSolve bridges security researchers and engineering teams — offering guaranteed bounty escrow for hunters, and verified code solutions for developers.',
    highlights: [
      'Problems & Solutions Q&A hub for developer collaboration',
      'DevSolve Toolbox with vetted starter templates and modules',
      'Private Security Programs with bounty escrow workflows',
    ],
    problem:
      'Developers lacked a unified hub pairing real bug-fixing collaboration with vetted starter templates and private security reporting.',
    architecture:
      'React + Spring Boot + PostgreSQL + Redis -> Dockerized CI/CD -> Automated zero-downtime deployment behind Nginx.',
    metric:
      'Delivered sub-120ms API P95 latency, automated container releases, and real-time community workflows.',
    stack: ['Docker', 'Kubernetes', 'Spring Boot', 'PostgreSQL', 'Redis', 'React'],
    logo: '/devsolve-logo.png',
    logoTheme: 'light',
    domainLabel: 'devsolve.app',
    terminalPath: '~/devsolve',
    repoUrl: 'https://github.com/ITE-GEN03-BASIC-COURSE/devsolve-frontend',
    repos: [
      {
        label: 'Frontend Repo',
        name: 'ITE-GEN03-BASIC-COURSE/devsolve-frontend',
        url: 'https://github.com/ITE-GEN03-BASIC-COURSE/devsolve-frontend',
      },
      {
        label: 'Backend Repo',
        name: 'ITE-GEN03-BASIC-COURSE/devsolve-backend',
        url: 'https://github.com/ITE-GEN03-BASIC-COURSE/devsolve-backend',
      },
    ],
    liveUrl: 'https://devsolve.app/',
    caseStudy: {
      summary:
        'DevSolve (devsolve.app) unifies engineering problem-solving, a developer module marketplace, architecture showcases, and vulnerability disclosure programs on a resilient, containerized cloud stack.',
      bottlenecks: [
        'Fragmented workflows across Q&A forums, template repos, and private security reporting channels.',
        'Needed fast search, real-time notifications, and zero-downtime deployments during active traffic.',
      ],
      flow: `git push (main) -> GitHub Actions (Tests + Trivy Scan) -> Multi-stage Docker Build
  -> Push immutable :git-sha image -> Kubernetes / Docker Compose Rolling Update
  -> Nginx TLS Edge + Redis Cache + PostgreSQL Primary`,
      tradeoffs: [
        'Caching & Realtime: Used Redis for hot query caching and pub/sub notifications alongside PostgreSQL persistence.',
        'Zero-Downtime Releases: Enforced /health readiness checks before shifting live traffic to updated containers.',
      ],
      metrics: [
        { label: 'API P95 Latency', before: 'N/A', after: '< 120 ms', delta: 'Redis + Indexed PG' },
        { label: 'Deployment Flow', before: 'Manual steps', after: 'Automated CI/CD', delta: '0s downtime' },
        { label: 'Service Availability', before: 'Baseline', after: '99.98%', delta: 'Health-gated' },
      ],
    },
  },
  {
    id: 'codecompass',
    featured: true,
    category: 'Full-Stack & Cloud',
    env: 'TEAM PROJECT // FULL-STACK',
    liveStatus: 'Team Project',
    impact: 'Real-Time Judge',
    title: 'CodeCompass',
    tagline: 'Online Coding Challenge Team Project',
    subtitle:
      'Developed a LeetCode-style practice platform for students, beginners, and developers — featuring real-time code submission, compilation, automated judging flows, analytics, and leaderboard-based learning.',
    highlights: [
      'Built real-time code submission, compilation, and automated judging flows',
      'Organized problems by difficulty, topic, and tags with progress analytics',
      'Added secure authentication, user management, and leaderboard learning',
    ],
    problem:
      'Learners needed an integrated practice environment combining structured coding problems, live code execution, and progress analytics.',
    architecture:
      'React Frontend + Backend Judging API -> Secure Auth & User Management -> Automated Compilation & Test-Case Execution -> Leaderboard Analytics.',
    metric:
      'Delivered real-time submission judging, difficulty/topic problem filtering, user progress tracking, and leaderboard-based learning.',
    stack: ['React', 'Spring Boot', 'Code Sandbox Judge', 'PostgreSQL', 'Auth & RBAC', 'Analytics'],
    logo: '/codecompass-logo.jpg',
    logoTheme: 'dark',
    domainLabel: 'github.com/FSWD-GEN-01',
    terminalPath: '~/codecompass',
    repoUrl: 'https://github.com/FSWD-GEN-01/code-compass-frontend',
    repos: [
      {
        label: 'Frontend Repo',
        name: 'FSWD-GEN-01/code-compass-frontend',
        url: 'https://github.com/FSWD-GEN-01/code-compass-frontend',
      },
      {
        label: 'Backend Repo',
        name: 'FSWD-GEN-01/code-compass-backend',
        url: 'https://github.com/FSWD-GEN-01/code-compass-backend',
      },
    ],
    liveUrl: null,
    caseStudy: {
      summary:
        'CodeCompass is a collaborative Online Coding Challenge Team Project engineered as a LeetCode-style platform for students, beginners, and developers.',
      bottlenecks: [
        'Handling real-time code submission, compilation, and isolated automated judging against test cases.',
        'Structuring problem sets by difficulty, topic, and tags alongside user progress analytics and leaderboards.',
      ],
      flow: `Code Editor Submit -> Backend API Auth & Validation -> Compilation & Test-Case Judge
  -> Execution Verdict + Runtime Metrics -> Progress Analytics & Leaderboard Update`,
      tradeoffs: [
        'Structured Discovery: Indexed problems by difficulty tier, topic, and tags for fast filtering.',
        'Gamified Learning: Integrated secure authentication, user profiles, and live leaderboard rankings.',
      ],
      metrics: [
        { label: 'Judging Pipeline', before: 'Manual review', after: 'Real-time automated', delta: 'Instant verdict' },
        { label: 'Learning Tracking', before: 'Unstructured', after: 'Topics, tags & analytics', delta: 'Full visibility' },
        { label: 'Engagement', before: 'Solo practice', after: 'Auth + Leaderboards', delta: 'Team & peer rank' },
      ],
    },
  },
];

export const PIPELINE_STAGES = [
  {
    num: '01',
    name: 'Trigger',
    tool: 'GitHub Webhook',
    title: 'Source Control & Protected Branch Trigger',
    description:
      'A pull request merge or push to main fires a GitHub webhook. Branch protection rules require passing status checks and peer review before any deployment pipeline runs.',
    diagramLabel: 'GitHub Repo (main) -> Webhook Event [push / PR merge]',
  },
  {
    num: '02',
    name: 'Build',
    tool: 'Jenkins / GH Actions',
    title: 'Deterministic Compile & Dependency Caching',
    description:
      'The CI runner checks out the exact Git commit SHA, restores cached Maven/npm layers to keep runs fast, and compiles the application artifact in a clean ephemeral workspace.',
    diagramLabel: 'CI Runner -> Checkout :sha + Restore Cache + Compile',
  },
  {
    num: '03',
    name: 'Test & Scan',
    tool: 'Testcontainers + Trivy',
    title: 'Automated Quality & Security Gate',
    description:
      'Unit and integration tests execute against ephemeral PostgreSQL containers. Trivy scans dependencies and IaC files for critical CVEs and accidental secret leaks—failing fast on violations.',
    diagramLabel: 'Integration Tests (Postgres) + Trivy FS / Secret Gate',
  },
  {
    num: '04',
    name: 'Artifact',
    tool: 'Multi-Stage Docker',
    title: 'Immutable Container Build & Registry Push',
    description:
      'A multi-stage Dockerfile copies only the compiled artifact into a minimal Alpine/Distroless runtime running as non-root. The image is scanned and pushed tagged with its immutable Git SHA.',
    diagramLabel: 'Docker Build (Non-Root) -> Push app:<git-sha> to GHCR',
  },
  {
    num: '05',
    name: 'Deploy',
    tool: 'EC2 + Nginx + RDS',
    title: 'Health-Gated Zero-Downtime Cutover',
    description:
      'The target Ubuntu host pulls app:<git-sha>, boots the candidate container on a standby port, verifies HTTP 200 on /health, reloads Nginx upstreams seamlessly, and retires the old container.',
    diagramLabel: 'EC2 Pull :sha -> /health Probe -> nginx -s reload',
  },
  {
    num: '06',
    name: 'Monitor',
    tool: 'Prometheus + Grafana',
    title: 'Post-Deploy Telemetry & Instant Rollback',
    description:
      'Prometheus scrapes Nginx 5xx rates, JVM/Node memory, and RDS latency immediately after cutover. If error budgets spike, rolling back to the previous :sha tag completes in under 30 seconds.',
    diagramLabel: 'Prometheus Scrape -> Grafana Golden Signals & Alerts',
  },
];

export const UNDER_THE_HOOD = [
  {
    index: '01 // CONTAINER HARDENING',
    title: 'Multi-Stage Builds & Non-Root Runtime',
    body: 'Compile dependencies in a builder stage, then copy only the runtime binary into a slim Alpine/Distroless image running as an unprivileged user—cutting image size by 74%.',
  },
  {
    index: '02 // SECRETS ISOLATION',
    title: 'Zero Baked Credentials',
    body: 'Pipeline tokens stay in encrypted CI vaults; runtime DB and JWT secrets are injected via root-owned 0600 environment files or AWS SSM Parameter Store at startup.',
  },
  {
    index: '03 // ZERO-DOWNTIME CUTOVER',
    title: 'Health-Gated Nginx Reloads',
    body: 'New containers boot on a standby port and must pass HTTP /health probes before nginx -s reload shifts traffic and drains the previous instance.',
  },
  {
    index: '04 // HOST RESILIENCE',
    title: 'Restart Policies & Log Caps',
    body: 'Containers enforce --restart unless-stopped, memory/CPU cgroup limits, and rotated JSON logs so noisy workloads never exhaust host disk space.',
  },
];

export const MERMAID_BLUEPRINT = `flowchart LR
  A["1. Trigger\\nGit Push / PR Merge\\n(GitHub)"] --> B["2. Build\\nCompile & Cache\\n(Jenkins / GH Actions)"]
  B --> C["3. Test & Scan\\nUnit Tests + Trivy\\nQuality Gate"]
  C --> D["4. Artifact & Registry\\nMulti-Stage Docker\\nPush :git-sha"]
  D --> E["5. Deploy (AWS EC2)\\nHealth Check -> Nginx\\nZero-Downtime Cutover"]
  E --> F["6. Monitor\\nPrometheus + Grafana\\nLogs & Alerts"]`;

export const STACK_CATEGORIES = [
  {
    code: '[CI/CD]',
    title: 'CI/CD & Automation',
    description:
      'Automated build, test, security scanning, and zero-downtime deployment workflows.',
    tags: ['GitHub Actions', 'Jenkins', 'Bash Scripting', 'Git / GitOps', 'Make / Taskfiles'],
  },
  {
    code: '[CNTR]',
    title: 'Containers & Orchestration',
    description:
      'Immutable packaging, multi-stage optimization, and resilient multi-service runtimes.',
    tags: ['Docker', 'Docker Compose', 'Multi-stage Builds', 'GHCR / Docker Hub', 'Kubernetes (k3s / EKS)'],
  },
  {
    code: '[CLD]',
    title: 'Cloud, OS & Backend Delivery',
    description:
      'Reproducible cloud provisioning, Linux admin, and production-ready web/API architectures.',
    tags: ['AWS (EC2, RDS, S3, VPC)', 'GCP', 'Terraform (IaC)', 'Ubuntu Linux', 'Nginx & systemd', 'React / Spring Boot / Redis / WebSocket'],
  },
  {
    code: '[OBS]',
    title: 'Monitoring, Data & Security',
    description:
      'Telemetry, alerting, TLS encryption, firewalling, database ops, and CVE scanning.',
    tags: ['Prometheus', 'Grafana', 'PostgreSQL / MySQL', 'Trivy Scanner', 'Certbot / TLS', 'UFW & IAM Least-Privilege'],
  },
];

export const TECH_STACK_TERMINAL = [
  {
    id: 'frontend',
    label: 'frontend',
    path: '~/stack/frontend',
    items: [
      { id: 'nextjs', name: 'Next.js', segments: 9, level: 'EXPERT' },
      { id: 'react', name: 'React', segments: 9, level: 'EXPERT' },
      { id: 'typescript', name: 'TypeScript', segments: 8, level: 'ADVANCED' },
      { id: 'tailwind', name: 'Tailwind CSS', segments: 9, level: 'EXPERT' },
      { id: 'uiux', name: 'UX / UI Design', segments: 8, level: 'ADVANCED' },
    ],
  },
  {
    id: 'backend',
    label: 'backend',
    path: '~/stack/backend',
    items: [
      { id: 'spring', name: 'Spring Boot', segments: 9, level: 'EXPERT' },
      { id: 'redis', name: 'Redis', segments: 8, level: 'ADVANCED' },
      { id: 'websocket', name: 'WebSocket', segments: 8, level: 'ADVANCED' },
    ],
  },
  {
    id: 'databases',
    label: 'databases',
    path: '~/stack/databases',
    items: [
      { id: 'postgres', name: 'PostgreSQL', segments: 9, level: 'ADVANCED' },
      { id: 'mysql', name: 'MySQL', segments: 8, level: 'ADVANCED' },
    ],
  },
  {
    id: 'devops',
    label: 'devops & cloud',
    path: '~/stack/devops-&-cloud',
    items: [
      { id: 'docker', name: 'Docker', segments: 9, level: 'EXPERT' },
      { id: 'kubernetes', name: 'Kubernetes', segments: 8, level: 'ADVANCED' },
      { id: 'jenkins', name: 'Jenkins', segments: 8, level: 'ADVANCED' },
      { id: 'github-actions', name: 'GitHub Actions', segments: 9, level: 'ADVANCED' },
      { id: 'argocd', name: 'Argo CD', segments: 8, level: 'ADVANCED' },
      { id: 'ansible', name: 'Ansible', segments: 7, level: 'PROFICIENT' },
      { id: 'sonarqube', name: 'Sonarqube', segments: 7, level: 'PROFICIENT' },
      { id: 'trivy', name: 'Trivy', segments: 7, level: 'PROFICIENT' },
      { id: 'linux', name: 'Linux & Shell', segments: 8, level: 'ADVANCED' },
      { id: 'gcp', name: 'GCP', segments: 8, level: 'ADVANCED' },
      { id: 'digitalocean', name: 'DigitalOcean', segments: 7, level: 'PROFICIENT' },
    ],
  },
  {
    id: 'tools',
    label: 'tools',
    path: '~/stack/tools',
    items: [
      { id: 'git', name: 'Git', segments: 9, level: 'EXPERT' },
      { id: 'dockerhub', name: 'Docker Hub', segments: 8, level: 'ADVANCED' },
      { id: 'postman', name: 'Postman', segments: 8, level: 'ADVANCED' },
    ],
  },
];

export const LAB_EXPERIENCE = [
  {
    badge: 'TEAM PROJECT // FULL-STACK',
    period: 'Experience Project',
    title: 'CodeCompass — Online Coding Challenge Team Project',
    summary:
      'Developed a LeetCode-style practice platform for students, beginners, and developers.',
    bullets: [
      'Built real-time code submission, compilation, and automated judging flows.',
      'Organized problems by difficulty, topic, and tags with progress tracking and analytics.',
      'Added secure authentication, user management, and leaderboard-based learning.',
    ],
    repos: [
      {
        label: 'Backend Repo',
        name: 'FSWD-GEN-01/code-compass-backend',
        url: 'https://github.com/FSWD-GEN-01/code-compass-backend',
      },
      {
        label: 'Frontend Repo',
        name: 'FSWD-GEN-01/code-compass-frontend',
        url: 'https://github.com/FSWD-GEN-01/code-compass-frontend',
      },
    ],
  },
  {
    badge: 'CLOUD LAB // AWS + TERRAFORM',
    period: '2025 – Present',
    title: 'Multi-Environment AWS Sandbox',
    summary:
      'Built reusable Terraform modules for isolated VPCs, EC2 compute nodes, private RDS PostgreSQL instances, and S3 backup buckets with automated state locking and least-privilege IAM roles.',
    bullets: [
      'Automated staging/prod teardown scripts to cut idle cloud spend by 60%.',
      'Enforced SSH key-only access, UFW rules, and security group ingress isolation.',
    ],
  },
  {
    badge: 'SELF-HOSTED LAB // UBUNTU + DOCKER',
    period: '2024 – Present',
    title: 'Home Server & Observability Cluster',
    summary:
      'Operates a headless Ubuntu Linux server running containerized services behind Nginx with automated TLS renewal, Prometheus + Node Exporter telemetry, and Grafana alert rules.',
    bullets: [
      'Automated nightly PostgreSQL pg_dump backups encrypted and synced to S3-compatible storage.',
      'Simulated container crashes and disk-pressure scenarios to verify auto-recovery SLAs.',
    ],
  },
  {
    badge: 'FULL-STACK TO PROD // REACT & SPRING BOOT',
    period: '2024 – 2025',
    title: 'Application Delivery & Database Integration',
    summary:
      'Built and containerized full-stack React + Spring Boot / Node.js services with /actuator/health readiness endpoints, connection pooling, and standardized .env schemas across dev and production.',
    bullets: [
      'Replaced manual server checklists with repeatable Docker Compose + Jenkins pipelines.',
      'Eliminated "works on my machine" incidents using Testcontainers in CI.',
    ],
  },
];

export const EDUCATION_ITEMS = [
  {
    id: 'istad',
    level: 'PROFESSIONAL TRAINING',
    period: '2025 – 2026',
    location: 'Phnom Penh, KH',
    current: true,
    institution: 'Institute of Science and Technology Advanced Development (ISTAD)',
    shortDomain: 'istad.co',
    url: 'https://istad.co/',
    logoType: 'istad',
    summary:
      'Intensive engineering training bridging full-stack web architecture with Linux administration, containerization, and automated CI/CD delivery.',
    programs: [
      'Full-Stack Development Course',
      'IT Professional — DevOps (In Progress)',
    ],
  },
  {
    id: 'western',
    level: 'UNDERGRADUATE DEGREE',
    period: '2022 – 2026',
    location: 'Phnom Penh, KH',
    current: true,
    institution: 'Western University',
    shortDomain: 'westernuniversity.edu.kh',
    url: 'https://westernuniversity.edu.kh/',
    logoType: 'western',
    summary:
      'Undergraduate computer science curriculum focused on algorithms, relational databases, computer networks, and scalable software design.',
    programs: [
      "Bachelor's Degree in Computer Science & Information Technology",
    ],
  },
  {
    id: 'choum-puvon',
    level: 'HIGH SCHOOL DIPLOMA',
    period: '2017 – 2021',
    location: 'Phnom Penh, KH',
    current: false,
    institution: 'Hun Sen Choum Puvon High School',
    shortDomain: null,
    url: null,
    logoType: 'highschool',
    summary:
      'Completed national secondary education diploma with strong foundations in mathematics, physics, and analytical problem-solving.',
    programs: [
      'BacII National Exam',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'istad-gen3',
    code: 'CERT-01',
    badge: 'MPTC · CBRD · ISTAD',
    title: 'Full Stack Web Development (3rd Generation)',
    issuer: 'Ministry of Post & Telecommunications (MPTC), CBRD Fund & ISTAD',
    date: 'September 16, 2026',
    duration: '6 Months Program',
    signatory: 'Chen Phirum — Director of ISTAD',
    status: 'VERIFIED',
    image: '/cert-5625.jpg',
    skills: [
      'UX/UI Design',
      'Next.js & TypeScript',
      'Spring Framework',
      'Keycloak',
      'Data Modeling',
      'PostgreSQL',
      'Container Deployment',
      'CI/CD',
      'SDLC',
    ],
  },
  {
    id: 'istad-gen1',
    code: 'CERT-02',
    badge: 'ISTAD OFFICIAL',
    title: 'Full Stack Web Development (1st Generation)',
    issuer: 'Institute of Science and Technology Advanced Development (ISTAD)',
    date: 'October 31, 2025',
    duration: '6 Months Course',
    signatory: 'Chen Phirum — Director of ISTAD',
    status: 'VERIFIED',
    image: '/cert-5624.jpg',
    skills: [
      'UX/UI Design',
      'Next.js & TypeScript',
      'Spring Framework',
      'Data Modeling',
      'PostgreSQL',
      'Docker Deployment',
      'SDLC',
    ],
  },
];

export const SERVICES = [
  {
    code: '01',
    category: 'Full-Stack & AI',
    title: 'Full-Stack Development',
    description:
      'End-to-end web applications from pixel-perfect UIs to robust backend services. Type-safe by default, scalable from day one.',
    stack: ['Next.js', 'React', 'Spring Boot', 'TypeScript', 'Tailwind'],
  },
  {
    code: '02',
    category: 'DevOps & Cloud',
    title: 'DevOps & CI/CD Automation',
    description:
      'Production-grade pipelines that build, test, scan, and ship on every push. GitOps workflows with policy-driven deploys.',
    stack: ['Jenkins', 'GitHub Actions', 'Argo CD', 'Ansible', 'Sonarqube'],
  },
  {
    code: '03',
    category: 'DevOps & Cloud',
    title: 'Container Orchestration',
    description:
      'Dockerizing apps and orchestrating them on Kubernetes — Helm charts, autoscaling, and zero-downtime rolling updates.',
    stack: ['Docker', 'Kubernetes', 'Helm', 'Docker Hub'],
  },
  {
    code: '04',
    category: 'DevOps & Cloud',
    title: 'Cloud Infrastructure',
    description:
      'Scalable, cost-efficient cloud architecture on Google Cloud (GCP) and DigitalOcean with infrastructure as code.',
    stack: ['GCP', 'DigitalOcean', 'Ansible', 'Linux'],
  },
  {
    code: '05',
    category: 'Full-Stack & AI',
    title: 'API & WebSocket Engineering',
    description:
      'Designing clean REST APIs and real-time WebSocket layers — the kind of services that power live multiplayer apps.',
    stack: ['REST API', 'WebSocket', 'Spring Boot', 'Keycloak'],
  },
  {
    code: '06',
    category: 'Data & Security',
    title: 'Database Engineering',
    description:
      'Schema design, query optimization, and caching strategies. Single-instance or HA cluster setups, with sane backups.',
    stack: ['PostgreSQL', 'MySQL', 'Redis'],
  },
  {
    code: '07',
    category: 'Data & Security',
    title: 'Monitoring & Observability',
    description:
      'Dashboards, log aggregation, and alerting — so you find out about issues from a graph, not from your users.',
    stack: ['Prometheus', 'Grafana', 'Loki'],
  },
  {
    code: '08',
    category: 'Data & Security',
    title: 'Security & Authentication',
    description:
      'Role-based access control, vaulted secrets, and image scanning. Locked down before it ships, audited after.',
    stack: ['Keycloak', 'HashiCorp Vault', 'Trivy', 'JWT'],
  },
  {
    code: '09',
    category: 'Full-Stack & AI',
    title: 'AI Integration',
    description:
      'Embedding intelligent features — recommendations, chatbots, content generation — into production applications.',
    stack: ['OpenAI API', 'Groq API'],
  },
];

export const LAB_GALLERY = [
  {
    id: 'topology-prod',
    tag: 'TOPOLOGY // AWS + NGINX',
    title: 'Zero-Downtime Edge & App Topology',
    caption: 'Traffic enters Nginx TLS edge -> active standby port probe -> private RDS PostgreSQL.',
    specs: ['Ubuntu 24.04 LTS', 'Nginx 1.24 + Certbot', 'Private RDS Subnet'],
    diagram: [
      { node: 'Client HTTPS :443', role: 'TLS 1.3 Termination' },
      { node: 'Nginx Reverse Proxy', role: 'Upstream Health Switch' },
      { node: 'App Container (:8081 / :8082)', role: 'Non-Root Alpine JRE' },
      { node: 'RDS PostgreSQL :5432', role: 'Private VPC + S3 Backup' },
    ],
  },
  {
    id: 'grafana-telemetry',
    tag: 'TELEMETRY // PROMETHEUS',
    title: 'Golden Signals Monitoring Cluster',
    caption: '15-second scrape intervals across Node Exporter, cAdvisor, Nginx, and PostgreSQL.',
    specs: ['15s Scrape Interval', '10MB x 3 Log Rotation', '<90s Alert Latency'],
    diagram: [
      { node: 'Node + cAdvisor', role: 'CPU / RAM / Disk Pressure' },
      { node: 'Prometheus TSDB', role: '15d Retention + Rules' },
      { node: 'Alertmanager', role: 'Telegram & Email Webhooks' },
      { node: 'Grafana Dashboards', role: '5xx Rate & Latency P95' },
    ],
  },
  {
    id: 'homelab-rack',
    tag: 'HOMELAB // SELF-HOSTED',
    title: 'Headless Ubuntu Docker & k3s Node',
    caption: '24/7 local sandbox for testing Jenkins runners, k3s manifests, and disaster recovery.',
    specs: ['Docker Engine + k3s', 'Nightly pg_dump -> S3', 'Auto-Restart Watchdog'],
    diagram: [
      { node: 'GitHub / Local Git', role: 'Webhook Trigger' },
      { node: 'Jenkins / Runner', role: 'Build + Trivy Scan' },
      { node: 'Local Registry / GHCR', role: 'Immutable :sha Images' },
      { node: 'k3s / Compose Host', role: 'Chaos & Rollback Drills' },
    ],
  },
];
