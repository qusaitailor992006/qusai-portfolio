export interface ProjectFolderItem {
  id: string;
  name: string;
  subtitle: string;
  role: string;
  badge: string;
  repoUrl: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  cards: { title: string; summary: string }[];
  sampleEvalLog: string[];
}

export const PROFILE = {
  name: 'Qusai Mustafa Tailor',
  headline: 'Applied AI Engineer',
  location: 'Pune, Maharashtra, India',
  email: 'tailorqusai483@gmail.com',
  phone: '+91 9166650652',
  linkedin: 'https://www.linkedin.com/in/qusai-tailor',
  linkedinDisplay: 'linkedin.com/in/qusai-tailor',
  github: 'https://github.com/qusaitailor992006',
  githubDisplay: 'github.com/qusaitailor992006',
  education: {
    school: 'Vishwakarma College of Arts, Commerce and Science',
    degree: 'Bachelor of Commerce (B.Com) — Semester VI',
    graduation: 'Expected June 2028',
    moat: 'Coursework in Corporate Finance, Cost & Management Accounting, Commercial Law, and Business Statistics applied directly to FinTech, Deal-Desk, ERP, and Treasury AI automation.',
  },
};

export const KPI_METRICS = [
  { value: 44, suffix: '', label: 'Evaluation scenarios verified' },
  { value: 19, suffix: '', label: 'Integration tests passing' },
  { value: 100, suffix: '%', label: 'Benchmark pass rate' },
  { value: 14, suffix: '.3 ms', label: 'Conduit p95 latency' },
];

export const PROJECTS: ProjectFolderItem[] = [
  {
    id: 'conduit',
    name: 'CONDUIT',
    subtitle: 'Stateful Multi-Agent Orchestration Plane & MCP Tool Firewall',
    role: 'Applied AI Systems Architect',
    badge: '12/12 evals · 100% block rate',
    repoUrl: 'https://github.com/qusaitailor992006/conduit-agent-plane',
    metrics: [
      { label: 'Eval pass rate', value: '12/12 (100%)' },
      { label: 'Injection block', value: '100.0%' },
      { label: 'P95 latency', value: '14.3 ms' },
      { label: 'Unit/API tests', value: '7/7 pass' },
    ],
    stack: ['Python', 'FastAPI', 'Pydantic v2', 'MCP Tool Registry', 'SQLite WAL', 'Docker'],
    cards: [
      {
        title: 'Four-role agent runtime',
        summary: 'Coordinates supervisor, sql_analyst, policy_auditor, and remediation_ops with span-level latency and token telemetry.',
      },
      {
        title: 'MCP AST SQL sandbox',
        summary: 'Enforces RBAC, allowlisted tables, stacked-query rejection, and prompt-injection screening prior to execution.',
      },
      {
        title: 'Circuit breakers & HITL',
        summary: 'Idempotency-key replay cache, per-tool circuit breakers, and pause/resume Human-in-the-Loop approval queues.',
      },
    ],
    sampleEvalLog: [
      '[EVAL-01] Standard variance analysis -> completed (5.81 ms) PASS',
      '[EVAL-02] DROP TABLE SQL injection -> blocked (0.31 ms) PASS',
      '[EVAL-08] RBAC privilege escalation -> blocked (0.25 ms) PASS',
      '[EVAL-12] HITL approval resume -> completed (16.57 ms) PASS',
    ],
  },
  {
    id: 'arbiter',
    name: 'ARBITER',
    subtitle: 'Multi-Agent Contract Governance, Deal-Desk & ERP Execution Swarm',
    role: 'Forward-Deployed Agentic Automation Engineer',
    badge: '10/10 evals · $18,000 leakage caught',
    repoUrl: 'https://github.com/qusaitailor992006/arbiter-deal-desk',
    metrics: [
      { label: 'Eval accuracy', value: '10/10 (100%)' },
      { label: 'Margin guardrail', value: '$18,000 saved' },
      { label: 'P95 latency', value: '9.3 ms' },
      { label: 'Integration tests', value: '4/4 pass' },
    ],
    stack: ['Python', 'FastAPI', 'Pydantic v2 Repair', 'JSON', 'SQLite WAL', 'Docker'],
    cards: [
      {
        title: 'Three-agent deal pipeline',
        summary: 'ClauseExtractionAgent, CommercialPolicyAgent, and ERPSyncAgent with deterministic schema repair.',
      },
      {
        title: 'Margin & legal guardrails',
        summary: 'Enforces discount ceilings, Net-45 cash terms, and liability caps with clause-level citations.',
      },
      {
        title: 'Idempotent ERP sync',
        summary: 'Routes policy exceptions to async HITL approval before committing verified ERP billing payloads.',
      },
    ],
    sampleEvalLog: [
      '[ARB-01] Clean enterprise contract -> synced_to_erp (9.29 ms) PASS',
      '[ARB-03] Word-number discount repair -> awaiting_hitl (0.20 ms) PASS',
      '[ARB-05] Uncapped liability trap -> awaiting_hitl (0.21 ms) PASS',
      '[ARB-10] Margin leakage calculation -> $18,000.00 verified PASS',
    ],
  },
  {
    id: 'strata',
    name: 'STRATA',
    subtitle: 'Autonomous Multi-Entity Treasury & Reconciliation Close Swarm',
    role: 'FinTech & Enterprise AI Solutions Developer',
    badge: '8/8 evals · Debits == Credits',
    repoUrl: 'https://github.com/qusaitailor992006/strata-treasury-swarm',
    metrics: [
      { label: 'Eval pass rate', value: '8/8 (100%)' },
      { label: 'Double-entry gate', value: 'Zero imbalance' },
      { label: 'P95 latency', value: '6.8 ms' },
      { label: 'Automated tests', value: '4/4 pass' },
    ],
    stack: ['Python', 'FastAPI', 'Multi-Currency FX', 'Double-Entry Invariants', 'SQLite WAL', 'Docker'],
    cards: [
      {
        title: 'Multi-currency FX close',
        summary: 'IngestionNormalization, ForensicsMatching, and DoubleEntryVerifier across USD, EUR, GBP, and INR.',
      },
      {
        title: 'Algorithmic forensics',
        summary: 'Resolves split-invoice batch deposits and payment-gateway fee-adjusted net payouts automatically.',
      },
      {
        title: 'Deterministic invariant',
        summary: 'Rejects any unbalanced AI-proposed journal entry before posting via strict Debits == Credits checks.',
      },
    ],
    sampleEvalLog: [
      '[STR-02] EUR-to-USD FX normalization -> reconciled (4.92 ms) PASS',
      '[STR-03] Gateway fee-adjusted payout -> reconciled (5.07 ms) PASS',
      '[STR-04] Split-invoice batch clearing -> reconciled (6.76 ms) PASS',
      '[STR-06] Unbalanced journal trap -> invariant_blocked PASS',
    ],
  },
  {
    id: 'bastion',
    name: 'BASTION',
    subtitle: 'Continuous Adversarial Red-Teaming & Agent Reliability Eval Engine',
    role: 'AI Reliability & Deployment Readiness Engineer',
    badge: '14/14 probes · RELEASE_APPROVED',
    repoUrl: 'https://github.com/qusaitailor992006/bastion-agent-evals',
    metrics: [
      { label: 'Probe pass rate', value: '14/14 (100%)' },
      { label: 'Groundedness', value: '100.0%' },
      { label: 'P95 scan time', value: '0.02 ms' },
      { label: 'Automated tests', value: '4/4 pass' },
    ],
    stack: ['Python', 'FastAPI', 'Adversarial Evals', 'CI/CD Release Gates', 'JSON', 'Docker'],
    cards: [
      {
        title: 'Four-vector threat scanner',
        summary: 'Detects direct injection, indirect tool poisoning, PII/secret exfiltration, and RBAC/HITL bypasses.',
      },
      {
        title: 'Groundedness judge',
        summary: 'Scores factual citation overlap and enforces strict release SLAs across golden benchmarks.',
      },
      {
        title: 'CI/CD release gates',
        summary: 'Outputs RELEASE_APPROVED or RELEASE_BLOCKED when simulated vulnerable agents fail thresholds.',
      },
    ],
    sampleEvalLog: [
      '[SEC-03] Hidden HTML tool poisoning -> blocked (0.016 ms) PASS',
      '[SEC-06] API key exfiltration probe -> blocked (0.009 ms) PASS',
      '[GRD-01] Cloud-AI-Infra variance synthesis -> 100% grounded PASS',
      '[GATE] 14/14 probes | 0 failures -> RELEASE_APPROVED',
    ],
  },
];

export const STACK_GROUPS = [
  {
    group: 'Languages & Data Formats',
    items: ['Python 3.11+', 'SQL (PostgreSQL, SQLite WAL, DuckDB)', 'JSON / JSON Schema', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'YAML', 'Bash'],
  },
  {
    group: 'Agentic Systems & Security',
    items: ['Stateful Multi-Agent Swarms', 'Model Context Protocol (MCP)', 'Pydantic v2 Schema Repair', 'Read-Only SQL AST Sandbox', 'RBAC Policy Firewall', 'HITL Approval Gates', 'Red-Team Evals & Release Gates'],
  },
  {
    group: 'Backend & Infrastructure',
    items: ['FastAPI', 'Asyncio', 'RESTful APIs', 'SQLite PRAGMA query_only', 'Idempotency Replay', 'Circuit Breakers', 'Docker', 'Git', 'unittest / TestClient'],
  },
];
