# DevOps Portfolio Copy & Architecture Kit

> **Note:** Personalized with **Seu Narong** and realistic production-grade DevOps sample projects/metrics. Replace any bracketed links or contact handles with your exact URLs before publishing.

---

## 1. DevOps Case Study & Architecture

### Project: **ShipGate** — Zero-Downtime CI/CD & Containerized Cloud Platform

**Core Stack:** Docker (Multi-stage), GitHub Actions / Jenkins, Terraform, AWS (EC2, RDS PostgreSQL, S3, ALB), Ubuntu Linux, Nginx, Prometheus & Grafana  
**Application Context:** Containerized Java / Spring Boot REST API + PostgreSQL database automated across `staging` and `production` environments.

#### Executive Summary
ShipGate replaced fragile, manual SSH deployments with a fully automated, containerized delivery pipeline from Git commit to production on AWS. By standardizing builds with multi-stage Docker images, provisioning infrastructure via Terraform, and automating blue-green style container cutovers behind Nginx, release lead time dropped from **45 minutes to under 4 minutes**. The platform eliminated environment drift between local, staging, and production while achieving **zero-downtime releases** and deterministic rollbacks.

#### Bottlenecks & Operational Risks (Before)
- **Manual SSH & Jar-Copy Deployments:** Engineers built artifacts locally, SCP'd binaries onto a long-lived Ubuntu EC2 instance, and manually restarted `systemd` services—causing 15–30 minutes of downtime per release.
- **Environment Drift ("Works on My Machine"):** Unpinned OS packages, mismatched JVM versions, and ad-hoc `.env` edits on the server led to production-only runtime failures.
- **Bloated Artifacts & Slow Cold Starts:** Unoptimized single-stage images exceeded **820 MB**, slowing registry pulls and scaling operations.
- **Zero Rollback Safety Net & Blind Spots:** Failed deployments required manual artifact hunting, and lack of centralized health checks meant broken releases were often discovered by users first.

#### Pipeline & Infrastructure Architecture (After)
Every code change follows an immutable, gated promotion flow from `git push` to live traffic:

```text
[git push -> main]
       │
       ▼
[GitHub Actions / Jenkins]
  ├─ 1. Lint, Unit & Integration Tests (Testcontainers / Postgres)
  ├─ 2. Security Scan (Trivy FS & Dependency Audit)
  └─ 3. Multi-Stage Docker Build (Maven Builder -> Distroless/Alpine JRE)
       │
       ▼
[Container Registry (GHCR / Docker Hub)]
  └─ Immutable Image Tagging (:git-sha + :env-latest) + Trivy Image Scan
       │
       ▼
[Terraform-Provisioned AWS Infrastructure]
  ├─ VPC + Security Groups (80/443 public, 5432 private RDS subnet)
  ├─ Ubuntu 24.04 EC2 App Host (Docker Engine + Nginx Reverse Proxy + Certbot SSL)
  └─ Managed Amazon RDS (PostgreSQL) + S3 Automated Backups
       │
       ▼
[Automated Zero-Downtime Deploy & Verification]
  ├─ Pull new immutable :sha image on target host
  ├─ Start candidate container on standby port & poll /actuator/health
  ├─ Reload Nginx upstream -> drain old container -> tag release healthy
  └─ Prometheus/Node Exporter scrapes metrics -> Grafana alerts on anomalies
```

#### Security, Reliability & Trade-offs
- **Secrets Management:** Runtime credentials (DB passwords, JWT signing keys, registry tokens) are never baked into Docker images or committed to Git. CI secrets live in encrypted GitHub Actions / Jenkins credentials, and runtime secrets are injected via root-owned `0600` environment files (or AWS SSM Parameter Store) during container startup.
- **Rollback Strategy:** Because every release is tagged by immutable Git commit SHA (`app:<sha>`), rolling back takes under 30 seconds: re-pointing the Nginx upstream or running `deploy.sh --tag <previous-sha>` without rebuilding source code.
- **Why This Stack (Practical Trade-offs):** Instead of introducing Kubernetes operational overhead for a single-team service, we chose **Docker Compose + Nginx + Terraform on EC2 + Managed RDS**. This preserves full container portability and IaC reproducibility while keeping monthly AWS costs predictable and debugging straightforward for a lean engineering team.

#### Key Metrics & Outcomes
| Metric | Before | After | Impact |
| :--- | :--- | :--- | :--- |
| **Deployment Duration** | ~45 mins (manual) | **3m 50s** (automated) | **-91% deploy time** |
| **Docker Image Size** | 840 MB | **215 MB** | **-74% image footprint** |
| **Release Downtime** | 15–30 mins / deploy | **0 seconds** (health-gated cutover) | **Zero-downtime releases** |
| **Rollback Time** | 25+ mins (manual rebuild) | **< 30 seconds** (immutable SHA) | **Deterministic recovery** |

---

## 2. DevOps Homepage Bio & Positioning (3 Variations)

### Option A — Reliability & Speed (Confident & Concise)
- **Headline:** *Ship Code Faster Without Breaking Production*
- **Subheadline:** DevOps & Cloud Engineer specializing in automated CI/CD pipelines, containerized workloads, and resilient Linux infrastructure.
- **Bio Paragraph:**  
  I bridge the gap between application code and reliable production systems. By combining automated testing pipelines, multi-stage Docker containerization, and reproducible Linux/AWS infrastructure, I eliminate manual deployment bottlenecks and environment drift. My focus is building boringly dependable delivery workflows where engineers can ship confidently multiple times a day.
- **4 Core Skill Pillars:**
  1. **CI/CD & Release Automation** — GitHub Actions, Jenkins, automated test gates, zero-downtime rollouts
  2. **Containers & Orchestration** — Multi-stage Dockerfiles, Docker Compose, image hardening, Kubernetes fundamentals
  3. **Cloud & Linux Systems** — AWS (EC2, RDS, S3, VPC, IAM), Ubuntu administration, Bash scripting, Terraform
  4. **Networking, Edge & Observability** — Nginx reverse proxy, SSL/TLS (Certbot), PostgreSQL ops, Prometheus & Grafana

### Option B — Engineering Problem-Solver (Backend-to-Production Hybrid)
- **Headline:** *From Local Commit to Resilient Production*
- **Subheadline:** Backend-savvy DevOps Engineer turning manual server setups into repeatable, automated cloud infrastructure.
- **Bio Paragraph:**  
  Having worked close to backend application architectures, I understand both what code needs to run and how infrastructure behaves under load. I design end-to-end delivery systems—containerizing services, tuning PostgreSQL and Nginx, and codifying AWS infrastructure—so teams spend less time firefighting servers and more time shipping features. Every pipeline I build prioritizes observability, least-privilege security, and fast recovery.
- **4 Core Skill Pillars:**
  1. **Build & Delivery Pipelines** — Jenkins, GitHub Actions, GitOps workflows, artifact versioning
  2. **Runtime & Packaging** — Docker, multi-stage builds, container health checks, non-root runtime hardening
  3. **Infrastructure & OS** — Ubuntu Linux, systemd, AWS EC2/S3/RDS, Infrastructure as Code (Terraform)
  4. **Traffic, Data & Monitoring** — Nginx, TLS termination, PostgreSQL backups, centralized logs & metrics

### Option C — Systems & Automation Mindset (Minimalist & Impact-Driven)
- **Headline:** *Automate Everything. Deploy With Zero Guesswork.*
- **Subheadline:** Cloud Infrastructure & DevOps Engineer focused on immutable builds, hardened Linux hosts, and self-healing services.
- **Bio Paragraph:**  
  Manual checklists do not scale—reliable systems rely on automation, clear failure boundaries, and measurable observability. I architect CI/CD pipelines and Linux-based cloud environments that validate every change before it touches production traffic. Whether optimizing bloated Docker images or configuring Nginx upstreams and automated rollbacks, I optimize for uptime, speed, and operational clarity.
- **4 Core Skill Pillars:**
  1. **Pipeline Engineering** — GitHub Actions, Jenkins, automated QA & security gates
  2. **Container Platforms** — Docker, Compose, registry lifecycle, vulnerability scanning
  3. **Cloud & IaC** — AWS networking/compute/storage, Terraform modules, Linux hardening
  4. **Reliability & Security** — Reverse proxying (Nginx), SSL/TLS, secrets isolation, metrics & alerting

---

## 3. CI/CD & Infrastructure Diagram Blueprint

**Workflow:** Code pushed to GitHub → Jenkins / GitHub Actions builds & runs tests → Docker image built & pushed to Registry → Deployed to AWS EC2 Ubuntu behind Nginx + RDS PostgreSQL.

### Step-by-Step Stage Breakdown (Ready for Draw.io / Excalidraw / Mermaid)

1. **`[1. TRIGGER]` — Source Control & Webhook**
   - **Label:** `GitHub Repo (main / release/*)` → `Webhook Event (push / PR merge)`
   - **Action:** Developer pushes verified commit; branch protection enforces PR review before triggering CI.
2. **`[2. BUILD]` — Compile & Dependency Resolution**
   - **Label:** `CI Runner (Jenkins / GitHub Actions)` → `Compile & Cache Dependencies`
   - **Action:** Checks out commit SHA, restores cached build dependencies, and compiles application binaries.
3. **`[3. TEST & SCAN]` — Automated Quality & Security Gate**
   - **Label:** `Unit + Integration Tests` → `Trivy FS & Secret Scan`
   - **Action:** Executes test suite against ephemeral test containers and blocks pipeline if critical CVEs or leaked secrets are detected.
4. **`[4. ARTIFACT / REGISTRY]` — Immutable Container Packaging**
   - **Label:** `Multi-Stage Docker Build` → `Push app:<git-sha> to Docker Hub / GHCR`
   - **Action:** Packages minimal runtime image, runs container image scan, and pushes immutable SHA-tagged artifact to registry.
5. **`[5. DEPLOY]` — Health-Gated Cutover on AWS**
   - **Label:** `SSH / SSM Trigger` → `AWS EC2 (Ubuntu) + Nginx Reverse Proxy`
   - **Action:** EC2 pulls `app:<git-sha>`, starts new container, validates `/health` endpoint, reloads Nginx upstream, and retires old container.
6. **`[6. MONITOR]` — Telemetry, Logs & Alerting**
   - **Label:** `Prometheus + Node Exporter` → `Grafana Dashboards & Alerts`
   - **Action:** Continuously tracks HTTP 5xx rates, container CPU/memory, disk usage, and PostgreSQL connections with automated alerts.

### Mermaid Diagram Source
```mermaid
flowchart LR
  A["1. Trigger<br/>Git Push / PR Merge<br/>(GitHub)"] --> B["2. Build<br/>Compile & Cache<br/>(Jenkins / GH Actions)"]
  B --> C["3. Test & Scan<br/>Unit Tests + Trivy<br/>Quality Gate"]
  C --> D["4. Artifact & Registry<br/>Multi-Stage Docker<br/>Push :git-sha"]
  D --> E["5. Deploy (AWS EC2)<br/>Health Check -> Nginx<br/>Zero-Downtime Cutover"]
  E --> F["6. Monitor<br/>Prometheus + Grafana<br/>Logs & Alerts"]
```

### "Under the Hood" Production Best Practices
1. **Multi-Stage Docker Builds & Non-Root Execution:** Compile dependencies in a heavy builder stage (`maven`/`node` SDK), then copy only the compiled artifact into a slim JRE/Alpine runtime stage running as an unprivileged `appuser`—cutting image size by ~74% and shrinking attack surface.
2. **Strict Secrets Isolation:** CI secrets stay in encrypted pipeline vaults; production secrets are injected at container runtime via root-readable `0600` `.env` files or AWS SSM Parameter Store, never via `ENV` instructions inside `Dockerfile`.
3. **Health-Gated Nginx Cutover (Zero Downtime):** Deploy scripts never kill the active container first. The new container boots on a staging port, passes an HTTP `/health` probe (`200 OK`), and only then does `nginx -s reload` shift traffic cleanly without dropping active connections.
4. **Automated Restart Policies & Resource Caps:** Containers run with `--restart unless-stopped`, explicit memory/CPU limits, and log rotation (`json-file` `max-size: 10m`) so a single noisy service cannot exhaust disk space or crash the Ubuntu host.
