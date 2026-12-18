# Qusai Mustafa Tailor — Applied AI Engineer Portfolio

[![React 18](https://img.shields.io/badge/React-18.3-09090b?style=flat&logo=react&logoColor=38bdf8)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-09090b?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![WebGL](https://img.shields.io/badge/WebGL-Custom_GLSL_Galaxy-09090b?style=flat)](#technical-architecture)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-10b981?style=flat)](https://qusaitailor992006.github.io/qusai-portfolio/)

> **Interactive, `unslop`-crafted engineering portfolio showcasing production multi-agent architectures, live benchmark verification telemetry, and a custom 4-layer WebGL GLSL starfield.**

- **Live Portfolio (GitHub Pages):** [`https://qusaitailor992006.github.io/qusai-portfolio/`](https://qusaitailor992006.github.io/qusai-portfolio/)
- **LinkedIn:** [`www.linkedin.com/in/qusai-tailor`](https://www.linkedin.com/in/qusai-tailor)
- **Email:** `tailorqusai483@gmail.com` · **Location:** Pune, Maharashtra, India

---

## Featured Agentic AI Systems (All Built & Verified)

| System | Role & Core Architecture | Verified Benchmarks & Tests | Repository |
| :--- | :--- | :--- | :--- |
| **CONDUIT** | 4-role Supervisor/Specialist multi-agent runtime, MCP Tool Firewall, Read-Only SQL AST Sandbox, RBAC, circuit breakers & HITL queues | **12/12 evals** (`100%` block rate, `14.3 ms` p95) · **7/7 tests** | [`conduit-agent-plane`](https://github.com/qusaitailor992006/conduit-agent-plane) |
| **ARBITER** | 3-agent Contract-to-ERP Deal-Desk swarm with Pydantic v2 schema repair, clause citation grounding & async HITL exception gates | **10/10 evals** (`$18,000` leakage caught, `9.3 ms` p95) · **4/4 tests** | [`arbiter-deal-desk`](https://github.com/qusaitailor992006/arbiter-deal-desk) |
| **STRATA** | 3-agent Multi-Entity Treasury Close swarm (`USD/EUR/GBP/INR`), split-invoice & gateway-fee forensics, `Debits == Credits` invariant gate | **8/8 evals** (`0` imbalances, `6.8 ms` p95) · **4/4 tests** | [`strata-treasury-swarm`](https://github.com/qusaitailor992006/strata-treasury-swarm) |
| **BASTION** | 4-vector Adversarial Red-Team & Prompt-Injection Firewall, groundedness judge & CI/CD `RELEASE_APPROVED / RELEASE_BLOCKED` gates | **14/14 probes** (`100%` block rate, `100%` groundedness, `0.02 ms` p95) · **4/4 tests** | [`bastion-agent-evals`](https://github.com/qusaitailor992006/bastion-agent-evals) |

**Combined Verification Across All 4 Flagships:** `44 / 44` evaluation scenarios passing (`100%`) and `19 / 19` unit/API integration tests passing.

---

## Technical Architecture of This Website

- **Restrained Monochrome Design (`#09090B` / `#111114`):** Engineered with deliberate surface steps, `1px` hairline borders (`border-white/[0.08]`), `tabular-nums` telemetry, and zero decorative gradient clutter.
- **Custom WebGL GLSL `Galaxy` Background (`src/components/reactbits/Galaxy.tsx`):**
  - 4 parallax starfield depth layers (`layers={4}`, `direction="forward"`), monochrome `saturation={0}`, optical 4-point diffraction flares (`flareIntensity={1}`, `glowIntensity={0.3}`), cursor repulsion (`mouseRepulsion`, `repulsionStrength={2}`), and `clickWarp` distortion.
- **Interactive Folder Drawers & Benchmark Modal (`src/components/reactbits/InteractiveUI.tsx`):**
  - Hovering any system folder fans out its 3 internal architecture cards; clicking opens an accessible `role="dialog"` inspector displaying real test outputs and direct GitHub repository links.
- **Kinetic Text Primitives (`src/components/reactbits/TextFX.tsx`):**
  - `DecryptedText`, `RotatingText`, `CountUp`, and `ScrollReveal` (Framer Motion).

---

## Local Development & Deployment

```bash
# Install & run dev server
npm install
npm run dev

# Typecheck & production bundle
npm run build

# Serve built dist/ locally
node server.mjs
```

### Automated CI/CD (`.github/workflows/deploy.yml`)
Pushing to `main` automatically compiles the Vite/TypeScript bundle and deploys to **GitHub Pages** (`base: './'` in `vite.config.ts`).
