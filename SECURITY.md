# Security & Audit Guide (V114 Hardened)

## Verifiable Guarantees
1. **Zero Hardcoded Third-Party Proxy:** `DEFAULT_WORKER_URL` is `''` (empty) in `js/app-core.js`. API requests go directly from your browser to the official provider endpoint unless you manually enter your own Cloudflare Worker URL in Settings.
2. **Zero Device Sensor / Pedometer Access:** `DeviceMotionEvent`, `Accelerometer`, and `geolocation` are not used anywhere in the repository (`0` occurrences).
3. **Zero Misleading Telemetry Naming:** Workflow tracking is clearly separated in `js/agent-log.js` (`Agent Workflow Log`).
4. **Zero-Plaintext `localStorage` Secret Isolation (`js/vault.js` + `js/app-core.js`):** `saveState()` invokes `ItachiKeyVault.sanitizeStateForStorage(clone)` before writing `STORAGE_KEY`, stripping all `apiKey` and token fields from plaintext `localStorage`. Active-session keys are encrypted via WebCrypto **AES-GCM-256** (`itachi_vault_enc_v114`) with an ephemeral `sessionStorage` key (auto-wiped on tab close), or PBKDF2 + AES-GCM when Passcode Lock is enabled.
5. **Double-Layer CSP Iframe + Nested Worker JS Sandbox (`js/autonomous-agent.js`):** `run_js` executes agent code inside a nested Blob Web Worker inside `<iframe sandbox="allow-scripts">` with `default-src 'none'; connect-src 'none';` and timeout termination (1–15s).
6. **3-Tier Human-in-the-Loop Safety Checkpoints (`js/autonomous-agent.js`):** High-risk actions (`delete_file`, `mcp_call`, `mcp_server_call`, `a2a_delegate`, `call_api` writes, `browser_action` `click`/`type`) require explicit user approval.
7. **MCP Tool-Poisoning & Memory Write Policy (`js/mcp-memory-context.js`):** External MCP tools and untrusted memory writes are scanned and quarantined for prompt-injection or exfiltration payloads.
8. **SSRF & Public-HTTPS Guards (`js/app-core.js`):** `isBlockedUrl()` enforces `https:` only and blocks credentials, `localhost`/`.local`/`.internal`, IPv6 literals, CGNAT, private IPv4, and numeric/hex IP bypasses.
9. **Hardened Main-Page CSP & PDF.js Eval Mitigation (`index.html`, `js/app-core.js`):** `img-src`, `media-src`, and `frame-src` disallow plaintext `http:`; `object-src 'none'; base-uri 'self'; form-action 'self';` are enforced. `pdfjsLib.getDocument()` explicitly sets `isEvalSupported: false`. *(Note: `connect-src https:` remains open so user-configured BYOK LLM endpoints and custom Cloudflare Workers function; self-hosted deployments should pin SRI hashes for CDN scripts.)*
10. **DOMPurify-Backed HTML XSS Sanitizer (`index.html`, `sw.js`, `js/vault.js`, `js/app-core.js`):** Pinned DOMPurify 3.5.0 with `FORBID_ATTR: ['style']` and hardened fallback is wired into `renderMarkdown()`.
11. **Zero-Eval Math Calculator (`js/app-core.js`, `js/re-engine.js`):** Pure recursive-descent parsers with zero `eval()`/`Function()` calls.
12. **Superalignment Constitution Lock & Red-Teamer (`js/v113-superalignment-safety.js`):** Immutable safety axioms gate every V112 Recursive Self-Improvement promotion and V114 Debate verdict.

## Auto-Generated Module-by-Module `apiKey` Audit Map (31 JS Modules)
Generated automatically by `node scripts/update-security-map.js`. Modules referencing `apiKey` directly (7): `js/app-core.js` (43), `js/core-autonomy-hubs.js` (6), `js/core-memory-exports.js` (4), `js/live-voice-call.js` (2), `js/ui-views.js` (19), `js/vault.js` (8), `js/video-editor.js` (15).

| Module | Lines | Lines w/ `apiKey` | Total `apiKey` Tokens |
|---|---:|---:|---:|
| `js/a2a-graph-dag.js` | 826 | 0 | 0 |
| `js/agent-log.js` | 200 | 0 | 0 |
| `js/app-core.js` | 6522 | 38 | 43 |
| `js/autonomous-agent.js` | 1826 | 0 | 0 |
| `js/coding-verify-vision.js` | 379 | 0 | 0 |
| `js/core-autonomy-hubs.js` | 1031 | 5 | 6 |
| `js/core-memory-exports.js` | 769 | 2 | 4 |
| `js/csp-bindings.js` | 62 | 0 | 0 |
| `js/extensions.js` | 4229 | 0 | 0 |
| `js/knowledge-lab.js` | 838 | 0 | 0 |
| `js/live-voice-call.js` | 484 | 1 | 2 |
| `js/mcp-memory-context.js` | 687 | 0 | 0 |
| `js/mini-gpt.js` | 508 | 0 | 0 |
| `js/observability-timetravel.js` | 478 | 0 | 0 |
| `js/pplx-ui.js` | 202 | 0 | 0 |
| `js/re-engine.js` | 1982 | 0 | 0 |
| `js/rea-lab.js` | 686 | 0 | 0 |
| `js/reverse-twin.js` | 201 | 0 | 0 |
| `js/self-evolving-collective.js` | 201 | 0 | 0 |
| `js/swarm-evolution.js` | 976 | 0 | 0 |
| `js/ui-views.js` | 2266 | 16 | 19 |
| `js/v110-ecosystem-agi.js` | 375 | 0 | 0 |
| `js/v111-live-screen-copilot.js` | 289 | 0 | 0 |
| `js/v112-recursive-self-improve.js` | 330 | 0 | 0 |
| `js/v113-superalignment-safety.js` | 184 | 0 | 0 |
| `js/v114-debate-hypothesis-lab.js` | 201 | 0 | 0 |
| `js/vault.js` | 244 | 6 | 8 |
| `js/video-dubbing.js` | 538 | 0 | 0 |
| `js/video-editor.js` | 493 | 15 | 15 |
| `js/video-live-preview.js` | 454 | 0 | 0 |
| `js/voice-autonomy.js` | 136 | 0 | 0 |
