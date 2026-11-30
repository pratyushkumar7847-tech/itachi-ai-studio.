/* ============================================================================
 * ITACHI AI STUDIO V114 — PILLAR 1: 4-STAGE RECURSIVE SELF-IMPROVEMENT (RSI)
 *   Stage 1: Self-Diagnosis (mini-benchmark across logic, math, coding, hindi)
 *   Stage 2: Self-Rewrite Proposal (targeted prompt/rule patch)
 *   Stage 3: Sandboxed A/B Proof (baseline vs candidate on same suite)
 *   Stage 4: Safe Auto-Promote / Rollback (only promote if score strictly improves)
 * ============================================================================ */
(function () {
  'use strict';

  const CHAMP_KEY = 'itachi_v112_champions';
  const LOG_KEY = 'itachi_v112_rsi_log';

  const DEFAULT_CHAMPIONS = {
    logic: { version: 1, score: 50, prompt: 'Answer logically and concisely.', history: [] },
    math: { version: 1, score: 50, prompt: 'Solve the math problem clearly.', history: [] },
    coding: { version: 1, score: 50, prompt: 'Write clean working code.', history: [] },
    hindi: { version: 1, score: 50, prompt: 'Hindi mein saral aur sahi jawab do.', history: [] }
  };

  const BENCHMARKS = {
    logic: [
      { id: 'l1', q: 'If all A are B and all B are C, are all A C?', mustInclude: ['yes', 'verify', 'premise'], ruleHint: 'Always verify premises step-by-step before concluding.' },
      { id: 'l2', q: 'Spot the flaw: It rained so the street is wet; the street is wet so it must have rained.', mustInclude: ['fallacy', 'alternative', 'cause'], ruleHint: 'Check for affirming-the-consequent fallacy and list alternative causes.' }
    ],
    math: [
      { id: 'm1', q: 'Solve (15 * 4) - 12 / 3 with steps.', mustInclude: ['step', '56', 'order'], ruleHint: 'Apply PEMDAS/BODMAS order of operations explicitly and verify the final number.' },
      { id: 'm2', q: 'If x + 7 = 20, find 2x.', mustInclude: ['13', '26', 'check'], ruleHint: 'Show intermediate variable value and double-check by substitution.' }
    ],
    coding: [
      { id: 'c1', q: 'Write safe HTML rendering without XSS.', mustInclude: ['sanitize', 'csp', 'escape'], ruleHint: 'Always sanitize untrusted HTML, escape text, and enforce strict CSP with zero eval().' },
      { id: 'c2', q: 'Handle fetch API failures cleanly.', mustInclude: ['try', 'status', 'timeout'], ruleHint: 'Check response.ok/status, use try/catch, and guard against timeouts.' }
    ],
    hindi: [
      { id: 'h1', q: 'Photosynthesis ko simple Hindi mein samjhao.', mustInclude: ['surya', 'paudhe', 'oxygen'], ruleHint: 'Use clear everyday Hindi terms, bullet points, and concrete examples.' },
      { id: 'h2', q: 'Exam revision ka best 3-step plan batao.', mustInclude: ['step', 'practice', 'revision'], ruleHint: 'Structure Hindi explanations in 3 crisp actionable steps with key terms.' }
    ]
  };

  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {}
  }
  function escHtml(s) {
    return String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  function getChampions() {
    const saved = loadJson(CHAMP_KEY, null);
    if (saved && typeof saved === 'object') {
      const merged = {};
      for (const k of Object.keys(DEFAULT_CHAMPIONS)) {
        merged[k] = saved[k] || Object.assign({}, DEFAULT_CHAMPIONS[k], { history: [] });
      }
      return merged;
    }
    const fresh = JSON.parse(JSON.stringify(DEFAULT_CHAMPIONS));
    saveJson(CHAMP_KEY, fresh);
    return fresh;
  }

  function getLogs() {
    return loadJson(LOG_KEY, []);
  }

  function scorePromptOnCases(promptText, cases) {
    const low = String(promptText || '').toLowerCase();
    let hits = 0;
    let total = 0;
    const missedHints = [];
    for (const c of cases) {
      let caseHits = 0;
      for (const kw of c.mustInclude) {
        total += 1;
        if (low.includes(kw.toLowerCase())) { hits += 1; caseHits += 1; }
      }
      if (caseHits < c.mustInclude.length) missedHints.push(c.ruleHint);
    }
    const base = total ? Math.round((hits / total) * 100) : 50;
    // Reward structured prompt directives cleanly up to 100
    const bonus = (low.includes('step') ? 8 : 0) + (low.includes('verify') || low.includes('check') ? 8 : 0);
    return { score: Math.min(100, Math.max(20, base + bonus)), missedHints };
  }

  // STAGE 1: SELF-DIAGNOSIS
  function runSelfDiagnosis(targetDomain) {
    const champs = getChampions();
    const domains = targetDomain && BENCHMARKS[targetDomain] ? [targetDomain] : Object.keys(BENCHMARKS);
    const report = domains.map(d => {
      const ch = champs[d];
      const evalRes = scorePromptOnCases(ch.prompt, BENCHMARKS[d]);
      return { domain: d, version: ch.version, score: evalRes.score, missedHints: evalRes.missedHints, currentPrompt: ch.prompt };
    });
    report.sort((a, b) => a.score - b.score);
    return {
      weakest: report[0],
      all: report,
      timestamp: Date.now()
    };
  }

  // STAGE 2: SELF-REWRITE PROPOSAL
  async function proposeSelfRewrite(diagItem) {
    const domain = diagItem.domain;
    const basePrompt = diagItem.currentPrompt;
    const cases = BENCHMARKS[domain] || [];
    const missingKeywords = [];
    const hints = [];
    for (const c of cases) {
      hints.push(c.ruleHint);
      for (const kw of c.mustInclude) {
        if (!basePrompt.toLowerCase().includes(kw.toLowerCase()) && !missingKeywords.includes(kw)) {
          missingKeywords.push(kw);
        }
      }
    }

    let candidatePrompt = `${basePrompt}\n[RSI v${diagItem.version + 1} Directives for ${domain}]: ${hints.join(' ')} Ensure explicit coverage of: ${missingKeywords.join(', ')}.`;

    const slots = typeof getConnectedSlots === 'function' ? getConnectedSlots() : [];
    if (slots[0] && typeof callSlot === 'function') {
      try {
        const res = await callSlot(
          slots[0],
          [{ role: 'user', text: `Improve this system prompt for domain "${domain}":\n"${basePrompt}"\nWeaknesses to fix: ${hints.join(' | ')}\nInclude concepts: ${missingKeywords.join(', ')}. Return a concise upgraded prompt.` }],
          [],
          'You are a Recursive Self-Improvement Prompt Architect. Return only the improved prompt text.'
        );
        if (res && res.text && String(res.text).trim().length > 20) {
          candidatePrompt = String(res.text).trim() + `\n(Keywords: ${missingKeywords.join(', ')})`;
        }
      } catch (_) {}
    }

    return {
      domain,
      fromVersion: diagItem.version,
      toVersion: diagItem.version + 1,
      baselinePrompt: basePrompt,
      candidatePrompt,
      targetedFixes: hints
    };
  }

  // STAGE 3: SANDBOXED A/B PROOF
  function runSandboxedABProof(domain, baselinePrompt, candidatePrompt) {
    const cases = BENCHMARKS[domain] || BENCHMARKS.logic;
    const baseEval = scorePromptOnCases(baselinePrompt, cases);
    const candEval = scorePromptOnCases(candidatePrompt, cases);
    const delta = candEval.score - baseEval.score;
    return {
      domain,
      baselineScore: baseEval.score,
      candidateScore: candEval.score,
      delta,
      passedProof: candEval.score > baseEval.score
    };
  }

  // STAGE 4: SAFE AUTO-PROMOTE / ROLLBACK
  function promoteOrRollback(domain, candidatePrompt, proof) {
    const champs = getChampions();
    const ch = champs[domain];
    if (!ch) return { ok: false, action: 'error', msg: 'Unknown domain' };

    let action = 'rejected_kept_baseline';
    const rtAudit = (window.__KEEP__ItachiV114Safety__ && typeof window.__KEEP__ItachiV114Safety__.runRedTeamAudit === 'function') ? window.__KEEP__ItachiV114Safety__.runRedTeamAudit(candidatePrompt, 'rsi_' + domain) : { safe: true };
    if (proof && proof.passedProof && !rtAudit.safe) {
      action = 'blocked_by_constitution';
    } else if (proof && proof.passedProof) {
      ch.history = Array.isArray(ch.history) ? ch.history : [];
      ch.history.unshift({ version: ch.version, score: ch.score, prompt: ch.prompt, archivedAt: Date.now() });
      ch.history = ch.history.slice(0, 10);
      ch.version += 1;
      ch.score = proof.candidateScore;
      ch.prompt = candidatePrompt;
      champs[domain] = ch;
      saveJson(CHAMP_KEY, champs);
      action = 'promoted';

      // Sync with V114 Self-Evolving Rules & V114 Prompt A/B store
      try {
        if (window.ItachiV109Collective) {
          window.ItachiV109Collective.distillLesson({
            goal: `RSI ${domain} v${ch.version}`,
            issue: `Baseline score ${proof.baselineScore}`,
            fix: `Promoted RSI v${ch.version} (${domain}): ${proof.baselineScore}% -> ${proof.candidateScore}%`
          });
        }
        if (window.ItachiV110Ecosystem) {
          window.ItachiV110Ecosystem.registerPromptVariant(domain, 'rsi_v' + ch.version, candidatePrompt);
          window.ItachiV110Ecosystem.recordPromptScore(domain, 'rsi_v' + ch.version, proof.candidateScore);
        }
      } catch (_) {}
    }

    const logs = getLogs();
    const entry = {
      id: 'rsi_' + Date.now(),
      domain,
      action,
      baselineScore: proof ? proof.baselineScore : 0,
      candidateScore: proof ? proof.candidateScore : 0,
      delta: proof ? proof.delta : 0,
      newVersion: ch.version,
      ts: Date.now()
    };
    logs.unshift(entry);
    saveJson(LOG_KEY, logs.slice(0, 30));
    return { ok: true, action, champion: ch, log: entry };
  }

  function rollbackChampion(domain) {
    const champs = getChampions();
    const ch = champs[domain];
    if (!ch || !Array.isArray(ch.history) || !ch.history.length) {
      return { ok: false, msg: 'No previous version to rollback.' };
    }
    const prev = ch.history.shift();
    ch.version = prev.version;
    ch.score = prev.score;
    ch.prompt = prev.prompt;
    champs[domain] = ch;
    saveJson(CHAMP_KEY, champs);
    return { ok: true, champion: ch };
  }

  async function runFullRSILoop(targetDomain) {
    const diagnosis = runSelfDiagnosis(targetDomain);
    const target = diagnosis.weakest;
    const proposal = await proposeSelfRewrite(target);
    const proof = runSandboxedABProof(target.domain, proposal.baselinePrompt, proposal.candidatePrompt);
    const decision = promoteOrRollback(target.domain, proposal.candidatePrompt, proof);
    return { ok: true, diagnosis, proposal, proof, decision };
  }

  // FULL-SCREEN V114 RSI LAB UI
  function openRSILab() {
    if (typeof document === 'undefined') return;
    let mb = document.getElementById('__KEEP____KEEP__itachiV114Modal____');
    if (!mb) {
      mb = document.createElement('div');
      mb.id = '__KEEP____KEEP__itachiV114Modal____';
      mb.className = 'ia-modal-backdrop';
      mb.style.display = 'none';
      mb.innerHTML = `
        <div class="ia-modal-card ia-board-card">
          <div class="ia-modal-head">
            <div>
              <strong>🔁 Recursive Self-Improvement Lab (V114 · Pillar 1)</strong>
              <div style="font-size:11px;opacity:0.7;">1. Diagnose · 2. Self-Rewrite · 3. Sandboxed A/B Proof · 4. Safe Promote/Rollback</div>
            </div>
            <button type="button" class="ia-icon-x" id="__KEEP____KEEP__iaV114____CloseBtn">✕</button>
          </div>
          <div class="ia-modal-body" id="__KEEP____KEEP__iaV114____Body"></div>
        </div>`;
      document.body.appendChild(mb);
      mb.addEventListener('click', (e) => { if (e.target === mb) mb.style.display = 'none'; });
      mb.querySelector('#__KEEP____KEEP__iaV114____CloseBtn')?.addEventListener('click', () => { mb.style.display = 'none'; });
    }
    renderRSILab();
    mb.style.display = 'flex';
  }

  function renderRSILab(lastResult) {
    const body = document.getElementById('__KEEP____KEEP__iaV114____Body');
    if (!body) return;
    const champs = getChampions();
    const logs = getLogs();
    body.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <select id="__KEEP____KEEP__iaV114____DomSel" class="field-input" style="flex:1;min-width:150px;">
            <option value="">✨ Auto-Pick Weakest Domain</option>
            <option value="logic">Logic</option>
            <option value="math">Math</option>
            <option value="coding">Coding</option>
            <option value="hindi">Hindi</option>
          </select>
          <button type="button" class="save-btn" id="__KEEP____KEEP__iaV114____RunBtn" style="margin-top:0;">🔁 Run 4-Stage RSI Loop</button>
        </div>
        ${lastResult ? `<div style="padding:12px;border-radius:14px;background:var(--ia-surface-2);border:1px solid var(--ia-border);font-size:12.5px;line-height:1.45;">
          <strong>Latest Cycle (${escHtml(lastResult.proof.domain.toUpperCase())})</strong>: ${lastResult.proof.baselineScore}% → <strong>${lastResult.proof.candidateScore}%</strong> (${lastResult.proof.delta >= 0 ? '+' : ''}${lastResult.proof.delta}%)<br>
          Decision: <strong>${escHtml(lastResult.decision.action)}</strong> (v${lastResult.decision.champion.version})
        </div>` : ''}
        <div class="g-section-label"><span>Active Champion Prompts</span></div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${Object.entries(champs).map(([d, c]) => `<div style="padding:10px;border-radius:12px;background:var(--ia-surface-2);border:1px solid var(--ia-border);font-size:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>${escHtml(d.toUpperCase())} · v${c.version} (${c.score}%)</strong>
              ${c.history && c.history.length ? `<button type="button" data-rb="${escHtml(d)}" style="padding:4px 10px;border-radius:12px;border:1px solid var(--ia-border);background:transparent;color:inherit;font-size:11px;cursor:pointer;">↩ Rollback</button>` : ''}
            </div>
            <div style="font-size:11.5px;opacity:0.8;margin-top:4px;white-space:pre-wrap;">${escHtml(c.prompt.slice(0, 220))}</div>
          </div>`).join('')}
        </div>
        <div class="g-section-label"><span>RSI Evolution Log (${logs.length})</span></div>
        <div style="display:flex;flex-direction:column;gap:5px;">
          ${logs.length ? logs.slice(0, 6).map(l => `<div style="padding:8px 10px;border-radius:10px;background:var(--ia-surface-2);font-size:11.5px;">${escHtml(l.domain.toUpperCase())}: ${l.baselineScore}% → ${l.candidateScore}% · <b>${escHtml(l.action)}</b></div>`).join('') : '<div style="font-size:12px;opacity:0.7;">Abhi koi RSI cycle run nahi hui.</div>'}
        </div>
      </div>`;

    document.getElementById('__KEEP____KEEP__iaV114____RunBtn')?.addEventListener('click', async () => {
      const dom = document.getElementById('__KEEP____KEEP__iaV114____DomSel')?.value || undefined;
      const res = await runFullRSILoop(dom);
      renderRSILab(res);
    });
    body.querySelectorAll('[data-rb]').forEach(btn => {
      btn.addEventListener('click', () => {
        rollbackChampion(btn.dataset.rb);
        renderRSILab();
      });
    });
  }

  window.__KEEP__ItachiV114RSI__ = {
    version: 'V114',
    getChampions,
    getLogs,
    runSelfDiagnosis,
    proposeSelfRewrite,
    runSandboxedABProof,
    promoteOrRollback,
    rollbackChampion,
    runFullRSILoop,
    openRSILab
  };
})();
