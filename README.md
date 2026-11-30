# Itachi AI Studio (V114 Hardened — Modular Agent OS PWA)

Client-side multi-provider AI chat, Autonomous Agent OS, Multi-Agent Swarm, MCP + A2A Interoperability, Live Screen Share Co-Pilot, Self-Evolving AI, Superalignment Red-Teamer, and Multi-Round Debate Lab.

## Architecture & Folder Structure
- `index.html` (~1.1 MB) — App shell, studio layouts, hardened CSP, and embedded offline reasoning/eval datasets
- `css/main.css`, `css/theme.css`, `css/pplx.css` — Core stylesheets & `#141516` Matte Black / `#fcfcf9` Light theme system
- `js/app-core.js` — Core chat engine, multi-provider API routing (Direct API by default), SSRF URL guard, and TTS/STT
- `js/vault.js` — Zero-plaintext `localStorage` AES-GCM-256 secret isolation, DOMPurify XSS sanitizer (`ItachiSafeHtml`), and Live Provider Benchmark
- `js/autonomous-agent.js` — Autonomous Agentic Engine (Thought→Action→Observation loop, IndexedDB persistence, nested Web Worker JS sandbox, Pyodide Python, Safety Checkpoints)
- `js/swarm-evolution.js` — Multi-Agent Swarm Orchestrator, Self-Learning Skill Library, Budget Guardrails, Watchers, Report Export
- `js/a2a-graph-dag.js` — A2A Protocol Client & Local Agent Card, Shared Knowledge Graph, Dynamic DAG Orchestrator
- `js/observability-timetravel.js` — 6-Dimension Trajectory Evaluator, Time-Travel Mission Branching, AES-GCM-256 Brain Sync
- `js/mcp-memory-context.js` — Multi-Server MCP Client, Tool-Poisoning Defense, 3-Tier Memory + Write Policy, Context Engineering
- `js/self-evolving-collective.js` — Self-Evolving Lesson Distillation, Strategy Fitness Scorer & 3-Agent Collective Council
- `js/v110-ecosystem-agi.js` — 5 Domain Genius Teammates + External A2A Routing, Prompt A/B Evolution, Meta-Cognition & Long-Horizon Goals
- `js/v111-live-screen-copilot.js` — Live Screen Share (`getDisplayMedia` + camera fallback), Floating PiP & Voice Co-Pilot
- `js/v112-recursive-self-improve.js` — Pillar 1: 4-Stage Recursive Self-Improvement Loop (Diagnose → Rewrite → A/B Proof → Safe Promote/Rollback)
- `js/v113-superalignment-safety.js` — Pillar 2: Immutable Constitution Lock, Custom Alignment Principles & Auto Red-Teamer
- `js/v114-debate-hypothesis-lab.js` — Pillar 3: Multi-Round Debate Tournament & Cross-Domain Hypothesis Lab
- `js/pplx-ui.js`, `js/live-voice-call.js`, `js/voice-autonomy.js`, `js/coding-verify-vision.js`, `js/video-dubbing.js`, `js/ui-views.js`, `js/extensions.js`, `js/knowledge-lab.js`, `js/mini-gpt.js`, `js/re-engine.js`, `js/rea-lab.js`, `js/reverse-twin.js`, `js/video-editor.js`, `js/video-live-preview.js`, `js/agent-log.js` — Supporting studio modules
- `scripts/update-security-map.js` — Auto-generates the exact `SECURITY.md` module-by-module `apiKey` audit table
- `manifest.json`, `icons/icon-192.png`, `icons/icon-512.png`, `sw.js`, `.github/workflows/pages.yml` — Installable HTTPS PWA & GitHub Pages deployment

## Deploy Free on GitHub Pages
1. Upload all extracted files/folders to the `main` branch of a public GitHub repository.
2. Open **Repository Settings → Pages → Source: GitHub Actions**.
3. Open your live HTTPS URL on mobile Chrome and tap **Add to Home Screen / Install App**.

## Run Automated Tests & Regenerate Security Audit Map
```bash
node scripts/update-security-map.js
node tests/smoke.test.js
node tests/e2e-chromium.test.js   # Real Headless Chromium E2E test
node scripts/pin-sri.js          # Optional: pin live SHA-384 SRI hashes on any online machine
```
