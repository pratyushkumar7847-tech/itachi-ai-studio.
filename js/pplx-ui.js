(function () {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const LS = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (_) {} return null; };
  let root, stack = [], tabs = { pl: 'Plugins', pd: 'Discover', dc: 'For You' };
  const toast = (m) => { const t = document.createElement('div'); t.className = 'pp-toast'; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 1800); };
  const sheet = (id) => { const e = document.getElementById(id); if (!e) return toast('Is device par available nahi'); closeAll(); if (id === 'workflowsSheet' && window.renderRoutinesUI) window.renderRoutinesUI(); e.classList.add('open'); };
  const closeAll = () => { stack = []; root.classList.remove('on'); };
  const ask = (agent) => { closeAll(); if (agent) $('[data-mode="agent"]')?.click(); setTimeout(() => $('#chatInput')?.focus(), 80); };
  const row = (ic, t, s, a) => `<div class="pp-row" ${a}><span>${ic}</span><div class="g">${t}${s ? `<small>${s}</small>` : ''}</div></div>`;
  const sw = (k, on) => `<div class="pp-sw ${on ? 'on' : ''}" data-tg="${k}"><i></i></div>`;
  const tg = (k, d) => (LS('pp_' + k) === null ? d : LS('pp_' + k) === '1');
  const sr = (t, s, a, k) => `<div class="pp-row" ${a || ''}><div class="g">${t}${s ? `<small>${s}</small>` : ''}</div>${k ? sw(k, tg(k, k === 'ret')) : ''}</div>`;
  const chips = (key, arr) => arr.map((c) => `<button class="pp-chip ${tabs[key] === c ? 'on' : ''}" data-tab="${key}:${c}">${c}</button>`).join('');
  const go = (n) => `data-go="${n}"`, sh = (id) => `data-sheet="${id}"`;
  const TPL = [['📰', 'Industry news digest', 'Send a rundown of relevant news to my industry.'], ['💬', 'Morning Telegram digest', 'Every morning, send me a summary of my notifications.'], ['✍️', 'Draft weekly notes', 'Scan relevant information and draft standup notes.'], ['🐙', 'Auto-review PRs', 'Automatically review PRs from specified repositories.'], ['✅', 'Daily to-do list', 'Create to-do list from outstanding items each day.'], ['📊', 'Weekly metrics report', 'Summarize key metrics and notable changes each week.'], ['🔭', 'Competitor news monitor', 'Track competitor announcements and summarize updates.'], ['📝', 'Meeting follow-up', 'Draft follow-up notes and action items.'], ['🎬', 'Daily episode writer', 'Series Writer: write one episode every day.'], ['🛡️', 'Weekly security audit', 'Audit your repos and report risks each week.']];
  const PL = { Plugins: [['🐙', 'GitHub', 'Search and manage your GitHub repositories (github_issue tool)', 'sub_mcp'], ['🔌', 'MCP Servers', 'Connect multi-server MCP tools with poisoning defense', 'sub_mcp'], ['☁️', 'Cloudflare Worker', 'Proxy, cron and /tts for background tasks', 'sub_worker'], ['🤖', 'Telegram Bot', 'Send missions and results to your chat', 'sub_worker'], ['🧩', 'API Slots', 'Gemini, Groq, OpenRouter and more', 'sub_account']], Skills: [['🕵️', 'Reverse Engineer', 'Reverse-engineer authorized apps, bundles and browser behavior', 'reSheet'], ['🛡️', 'security-audit', 'Vulnerability review for codebases and APIs', 'controlCenterSheet'], ['📖', 'Series Writer', 'Daily episodes with characters and research', 'seriesWriterSheet'], ['🎙️', 'Video Dubbing', '3-min multi-speaker dubbing studio', 'videoEditorSheet'], ['🧠', 'Knowledge Lab', 'RAG over your documents and notes', 'klSheet'], ['🧬', 'Self-Evolving AI', 'Lesson distillation, fitness scorer & 3-agent council', 'evolve'], ['🧬', 'Memory Hub', '3-tier memory with write policy', 'memoryHubSheet']] };
  const top = (l, t, r) => `<div class="pp-top"><button class="pp-circ" ${l}>${l.includes('close') ? '✕' : '←'}</button><h2>${t}</h2>${r || ''}</div>`;

  /* ---- line icons (replace emoji with Perplexity-style strokes) ---- */
  const P = {
    user: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18c1.5-2.5 9.5-2.5 11 0"/>',
    ring: '<circle cx="12" cy="12" r="9" stroke-dasharray="1 3.4" stroke-linecap="round"/>',
    inc: '<path d="M3.5 11h17M6 11l1.6-5.5h8.8L18 11"/><circle cx="8" cy="16" r="2.7"/><circle cx="16" cy="16" r="2.7"/><path d="M10.7 15.6h2.6"/>',
    news: '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    bell: '<path d="M6 16v-5a6 6 0 0112 0v5l1.5 2h-15zM10 20.5a2 2 0 004 0"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    copy: '<rect x="8" y="3" width="11" height="14" rx="2"/><path d="M5 7v12a2 2 0 002 2h9"/>',
    plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 01-12 0zM12 17v4"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    pc: '<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M9 20h6M12 16v4"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    fwd: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    dots: '<g fill="currentColor" stroke="none"><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/></g>',
    heart: '<path d="M12 19s-7-4.4-7-9.5a4 4 0 017-2.5 4 4 0 017 2.5"/><path d="M18 14v6M15 17h6"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M8 5l-2 4M14 5l-2 4"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5zM6 11.5V16c3 2.5 9 2.5 12 0v-4.5"/>',
    hex: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><circle cx="12" cy="12" r="3"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
    pen: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',
    cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    img: '<rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="9" cy="9" r="1.6"/><path d="M5 18l5-5 4 4 2-2 3 3"/>',
    file: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M12 12v5M9.5 14.5h5"/>',
    ok: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    spark: '<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>',
    tele: '<path d="M3 13l12-6 2 4-12 6zM15 7l-1-2 3-1 1 2M9 17l-2 4M13 15l2 6"/>',
    scale: '<path d="M12 4v16M7 20h10M5 8h14M5 8l-2.5 6a3 3 0 005 0zM19 8l-2.5 6a3 3 0 005 0z"/>',
    up: '<circle cx="12" cy="12" r="9"/><path d="M12 16V8M8.5 11.5L12 8l3.5 3.5"/>',
    head: '<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
    share: '<circle cx="6" cy="12" r="2.3"/><circle cx="18" cy="6" r="2.3"/><circle cx="18" cy="18" r="2.3"/><path d="M8 11l8-4M8 13l8 4"/>',
    lib: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'
  };
  const svg = (n) => `<svg class="pi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;
  const EM = { '⚙': 'gear', '🔔': 'bell', '→': 'fwd', '🕐': 'clock', '🗂️': 'copy', '🔌': 'plug', '✕': 'x', '←': 'back', '＋': 'plus', '▣': 'pc', '⋮': 'dots', '♡': 'heart', '🔍': 'search', '📷': 'cam', '🖼️': 'img', '📄': 'file', '⚖️': 'scale', '🔭': 'tele', '✓': 'ok', '👤': 'user', '🕶': 'inc', '📰': 'news', '✦': 'spark' };
  const fix = (h) => { for (const k in EM) { h = h.split('>' + k + '<').join('>' + svg(EM[k]) + '<'); } return h.split('>✦ ').join('>' + svg('spark') + ' ').split('>▣ ').join('>' + svg('pc') + ' '); };

  /* ---- Discover feed (needs Worker /news route; see worker/news-route.js) ---- */
  const wk = () => { try { const v = (localStorage.getItem('itachi_worker_url') || '').trim().replace(/^"|"$/g, '').replace(/\/+$/, ''); return /^https?:\/\//.test(v) ? v : ''; } catch (_) { return ''; } };
  const ago = (t) => { const m = Math.max(1, Math.round((Date.now() - new Date(t)) / 60000)); return m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' hr ago' : Math.round(m / 1440) + ' d ago'; };
  const esc = (x) => String(x || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const card = (a, i) => `<div class="pp-news"><div class="pp-nimg" style="${a.image ? `background-image:url('${esc(a.image)}')` : ''}"><b>${esc((a.source || 'News').slice(0, 24))}</b></div><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p><div class="pp-nf"><span>${a.ts ? ago(a.ts) : ''}</span><span class="g"></span><button data-nl="${i}">${svg('head')} Listen</button><i></i><button data-ns="${i}">${svg('share')}</button><button data-nm="${i}">${svg('dots')}</button></div></div>`;
  let feedItems = [];
  async function loadFeed() {
    const box = $('#ppFeed'); if (!box) return; const base = wk();
    if (!base) { box.innerHTML = `<div class="pp-empty" style="margin-top:14vh"><b>Connect your Worker to see news</b>Add your Cloudflare Worker URL in Plugins, then deploy worker/news-route.js<button class="pp-btn w" style="margin-top:18px" data-go="plugins">Open Plugins</button></div>`; return; }
    box.innerHTML = '<div class="pp-empty" style="margin-top:20vh">Loading…</div>';
    try { const r = await fetch(`${base}/news?topic=${encodeURIComponent(tabs.dc)}`); feedItems = await r.json(); box.innerHTML = feedItems.length ? feedItems.map(card).join('') : '<div class="pp-empty">No stories right now</div>'; }
    catch (_) { box.innerHTML = '<div class="pp-empty" style="margin-top:20vh"><b>Couldn’t load stories</b>Check Worker URL and /news route</div>'; }
  }
  const S = {
    hub: () => `<div class="pp-top"><button class="pp-circ" data-act="real-settings">⚙</button><button class="pp-circ" ${go('inbox')}>🔔</button><h2 style="margin-left:6px">Itachi User</h2><button class="pp-circ" data-act="close">→</button></div><div class="pp-body">${row('🕐', 'Automations', '', go('automations'))}${row('🗂️', 'Artifacts', '', go('artifacts'))}${row('🔌', 'Plugins', '', go('plugins'))}${row('🧬', 'Evolution Hub', 'Self-Evolving & Collective AI', 'data-act="evolve"')}${row('🌐', 'Genius Ecosystem', 'External AI Teammates & Long-Horizon Goals', 'data-act="ecosystem"')}${row('🖥️', 'Live Screen Co-Pilot', 'Screen Share + Floating PiP Voice Guide', 'data-act="screenshare"')}${row('🔁', 'RSI Self-Improve Lab', 'Pillar 1: Diagnose → Rewrite → A/B Proof → Promote', 'data-act="rsilab"')}${row('🛡️', 'Superalignment & Red-Team', 'Pillar 2: Constitution Lock & Auto Safety Audit', 'data-act="safetylab"')}${row('⚔️', 'Debate & Hypothesis Lab', 'Pillar 3: Multi-Round Tournament & Judge Verdict', 'data-act="debatelab"')}${row('📄', 'Library & Chats', '', 'data-act="lib"')}<div class="pp-h">Tools</div>${[['img','Images'],['film','Videos'],['cap','Students'],['hex','Customise'],['code','Python Lab'],['pen','Series Writer'],['star','Bookmarks'],['lock','Private Vault']].map((t) => `<div class="pp-row" data-act="dn:${t[1]}"><span>${svg(t[0])}</span><div class="g">${t[1]}</div></div>`).join('')}
      <div class="pp-h">Projects<span>View all ⌄</span></div><div class="pp-card" style="width:44%;min-height:110px" ${sh('workspaceSheet')}>＋<br><br>New Project</div>
      <div class="pp-h">Teammates<span>View all ⌄</span></div><div class="pp-card" style="position:relative"><svg class="pp-ill" viewBox="0 0 80 70"><circle cx="22" cy="38" r="10" fill="#d98a3d"/><path d="M22 24v28M10 38h24M13 29l18 18M31 29L13 47" stroke="#d98a3d" stroke-width="5" stroke-linecap="round"/><circle cx="58" cy="14" r="9" fill="#2aa7b5"/><circle cx="70" cy="20" r="6" fill="#3cc3d0"/><path d="M48 60l8-22 18 18z" fill="#9b5de5" stroke="#9b5de5" stroke-width="6" stroke-linejoin="round"/></svg><div style="font-size:16px">Hire your first teammate</div><small style="color:var(--pp-mut)">Teammates are persistent agents that work for you</small><button class="pp-btn" data-act="ecosystem">Open Genius Teammates &amp; A2A</button></div>
      <div class="pp-h">Sessions<span>All ⌄</span></div><div class="pp-hero"><h3>Start something new</h3><div style="margin-bottom:60px">Create a session and dive into a new world of curiosity and knowledge</div><button class="pp-btn" style="background:#0d0f12" data-act="ask">✦ Ask anything…</button><button class="pp-btn" style="background:#0d0f12" data-act="do">▣ Do anything…</button></div></div>`,
    settings: () => `${top('data-act="close"', 'Settings')}<div class="pp-body">
      <div class="pp-sec">Account &amp; Models</div>${sr('Manage Account', 'Name, chats &amp; active APIs', 'data-act="gview:sub_account"')}${sr('Models &amp; API Keys', '10+ API Slots (Gemini, Groq, OpenRouter)', sh('modeSheet'))}${sr('Usage &amp; Quota Limits', 'Daily token &amp; request counters', sh('quotaSheet'))}${sr('Incognito Mode', 'Private sessions that do not save to history', '', 'inc')}
      <div class="pp-sec">Security &amp; Backup</div>${sr('Private Vault &amp; Passcode Lock', 'Lock API keys, Worker &amp; private chats', 'data-act="gview:sub_security"')}${sr('Cloudflare Worker Proxy', 'Custom Worker URL &amp; X-Nexa-Key', 'data-act="gview:sub_worker"')}${sr('Backup, Restore &amp; PWA', 'Export/Import full snapshot', 'data-act="gview:sub_backup"')}${sr('<span class="pp-red">Clear Chat History</span>', 'Remove normal chats cleanly', 'data-act="clear"')}
      <div class="pp-sec">Voice &amp; Assistant</div>${sr('Voice &amp; Speech', 'Kavya / Kabir, Neural &amp; Auto-Speak', 'data-act="gview:sub_voice"')}${sr('Live Voice Call Mode', 'Hands-free continuous AI voice call', 'data-act="voice"')}${sr('Memory &amp; Notes', 'Permanent IndexedDB memories', sh('memoryHubSheet'))}${sr('Idle Autopilot', 'Background proactive checks', sh('idleAutopilotSheet'))}
      <div class="pp-sec">Appearance &amp; Diagnostics</div>${sr('Theme &amp; Premium Look', 'Obsidian, Pure Black, Pure White, Liquid Glass', 'data-act="theme"')}${sr('Run Self-Test', 'Verify Calculator, Sandbox &amp; Guard', 'data-act="selftest"')}${sr('App version', 'Itachi AI Studio V114 (Final Stable)', '')}</div>`,
    automations: () => `${top('data-act="back"', 'Automations', `<button class="pp-circ" ${sh('workflowsSheet')}>＋</button>`)}<div class="pp-body"><div style="text-align:center;margin:28px 0 8px;font-size:64px">🕐</div><h3 style="font:400 30px Georgia,serif;text-align:center;margin:10px 0">Set it and forget it</h3><p style="text-align:center;color:var(--pp-mut)">Automate work on a schedule or when conditions are met, and stay hands-off.</p><div style="text-align:center"><button class="pp-btn w" ${sh('workflowsSheet')}>＋ Create new</button></div><div class="pp-h" style="font-size:18px">Templates</div><div class="pp-grid">${TPL.map((t) => `<div class="pp-tpl" ${sh('workflowsSheet')}><span style="font-size:22px">${t[0]}</span><b>${t[1]}</b>${t[2]}</div>`).join('')}</div></div>`,
    artifacts: () => `${top('data-act="back"', 'Artifacts')}<div class="pp-body">${chips('ar', ['Your artifacts', 'Shared with you'])}<div class="pp-empty"><b>No files yet</b>Your generated files will appear here<button class="pp-btn w" style="margin-top:18px" ${sh('workspaceSheet')}>Open Agent Workspace</button></div></div>`,
    plugins: () => `${top('data-act="back"', 'Plugins')}<div class="pp-body"><p style="color:var(--pp-mut)">Extend what Itachi can do with custom plugin bundles</p><div class="pp-card" style="border-radius:16px;color:var(--pp-mut)">🔍 Search plugins, skills, and connectors</div>${chips('pl', ['Plugins', 'Skills'])}${chips('pd', ['Discover', 'Installed'])}<div class="pp-h" style="font-size:19px">${tabs.pd === 'Installed' ? 'Installed' : 'Recommended for you'}</div>${PL[tabs.pl].map((p) => `<div class="pp-row" style="padding:10px 0" ${p[3] === 'evolve' ? 'data-act="evolve"' : p[3].endsWith('Sheet') ? sh(p[3]) : go('settings')}><div class="pp-ico">${p[0]}</div><div class="g"><div>${p[1]}</div><small>${p[2]}</small></div><span class="pp-plus">＋</span></div>`).join('')}</div>`,
    inbox: () => `${top('data-act="back"', 'Inbox', '<button class="pp-circ">⋮</button>')}<div class="pp-body">${chips('ib', ['Unread', 'All'])}<div class="pp-empty" style="margin-top:34vh">You’re all caught up</div></div>`,
    discover: () => `${top('data-act="back"', 'Discover', '<button class="pp-circ" data-act="feed">♡</button>')}<div class="pp-body"><div class="pp-chips">${chips('dc', ['For You', 'Top Stories', 'Tech & Science', 'Business', 'Arts & Culture', 'Sports', 'Entertainment'])}</div><div id="ppFeed"></div></div>`
  };
  function render() { const n = stack[stack.length - 1]; root.innerHTML = fix(S[n]()); root.classList.add('on'); if (n === 'discover') loadFeed(); }
  const push = (n) => { stack.push(n); render(); };
  function onClick(e) {
    const nb = e.target.closest('[data-nl],[data-ns],[data-nm]');
    if (nb) { const a = feedItems[+(nb.dataset.nl ?? nb.dataset.ns ?? nb.dataset.nm)]; if (!a) return; if (nb.dataset.nl !== undefined) { try { speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(a.title + '. ' + a.summary)); } catch (_) {} } else if (nb.dataset.ns !== undefined) { (navigator.share ? navigator.share({ title: a.title, url: a.url }) : Promise.resolve()).catch(() => {}); } else if (a.url) window.open(a.url, '_blank', 'noopener'); return; }
    const t = e.target.closest('[data-go],[data-sheet],[data-act],[data-tg],[data-tab],[data-url]'); if (!t) return;
    const d = t.dataset;
    if (d.go) push(d.go);
    else if (d.sheet) sheet(d.sheet);
    else if (d.tg === 'inc') { document.getElementById('incognitoBtn')?.click(); t.classList.toggle('on'); }
    else if (d.tg) { LS('pp_' + d.tg, tg(d.tg, d.tg === 'ret') ? '0' : '1'); t.classList.toggle('on'); if (d.tg === 'inc') toast(tg('inc') ? 'Incognito ON' : 'Incognito OFF'); }
    else if (d.tab) { const [k, v] = d.tab.split(':'); tabs[k] = v; render(); }
    else if (d.url) window.open(d.url, '_blank', 'noopener');
    else if (d.act === 'back') { stack.pop(); stack.length ? render() : closeAll(); }
    else if (d.act && d.act.startsWith('dn:')) { closeAll(); const x = [...document.querySelectorAll('.g-dnav-item')].find((e) => e.textContent.includes(d.act.slice(3))); x ? x.click() : toast('Not available'); }
    else if (d.act && d.act.startsWith('btn:')) { closeAll(); const x = [...document.querySelectorAll('#navDrawer button')].find((e) => e.textContent.includes(d.act.slice(4))); x ? x.click() : toast('Not available'); }
    else if (d.act === 'feed') sheet2('feed');
    else if (d.act === 'lib') { closeAll(); $('#menuBtn')?.click(); }
    else if (d.act === 'close') closeAll();
    else if (d.act === 'ask') ask(false);
    else if (d.act === 'do') ask(true);
    else if (d.act === 'evolve') { closeAll(); window.ItachiV109Collective?.openEvolutionHub(); }
    else if (d.act === 'ecosystem') { closeAll(); window.__KEEP__ItachiV114Ecosystem__?.openEcosystemHub(); }
    else if (d.act === 'screenshare') { closeAll(); window.__KEEP__ItachiV114ScreenCopilot__?.openScreenCopilotHub(); }
    else if (d.act === 'rsilab') { closeAll(); window.__KEEP__ItachiV114RSI__?.openRSILab(); }
    else if (d.act === 'safetylab') { closeAll(); window.__KEEP__ItachiV114Safety__?.openSafetyLab(); }
    else if (d.act === 'debatelab') { closeAll(); window.ItachiV114Debate?.openDebateLab(); }
    else if (d.act === 'voice') { closeAll(); ((window.ItachiLiveCall?.open || window.ItachiLiveCall?.start || window.ItachiLiveCall?.toggle) || (() => toast('Voice call mode')))(); }
    else if (d.act === 'real-settings') { closeAll(); if (typeof window.openGView === 'function') window.openGView('settings'); }
    else if (d.act && d.act.startsWith('gview:')) { closeAll(); const gv = d.act.slice(6); if (typeof window.openGView === 'function') window.openGView(gv); }
    else if (d.act === 'selftest') { closeAll(); if (typeof window.runInAppSelfTest === 'function') window.runInAppSelfTest(); }
    else if (d.act === 'theme') { closeAll(); if (typeof window.openThemePicker === 'function') window.openThemePicker(); else toast('Theme picker: Settings'); }
    else if (d.act === 'clear') { if (confirm('Clear all chat history?')) { try { indexedDB.deleteDatabase('itachi_chats'); } catch (_) {} toast('History cleared (reload)'); } }
  }
  let init = function () {
    if ($('#pplxRoot')) return;
    root = document.createElement('div'); root.id = 'pplxRoot'; root.addEventListener('click', onClick); document.body.appendChild(root);
    const L = $('.header-left'), R = $('.header-right');
    const mk = (id, ic, fn) => { const b = document.createElement('button'); b.className = 'pp-circ'; b.id = id; b.innerHTML = svg(EM[ic] || 'user'); b.addEventListener('click', fn); return b; };
    if (L) L.insertBefore(mk('pplxHubBtn', '👤', () => push('hub')), L.firstChild);
    if (R) { R.insertBefore(mk('pplxIncBtn', '🕶', () => {}), R.firstChild); }
    const w = $('#welcomeScreen');
    // Itachi Agent OS banner removed per user request
    const br = $('#headerBrandTitle'); if (br) br.textContent = 'itachi';
    const inp0 = $('#chatInput'); if (inp0) inp0.placeholder = 'Ask anything…';
    const clean = () => { document.querySelectorAll('#welcomeScreen *').forEach((e) => { if (e.children.length < 4 && /Agent Studio/.test(e.textContent) && /Pro Tools/.test(e.textContent) && e.offsetHeight < 80) e.style.display = 'none'; }); };
    clean(); setTimeout(clean, 800);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('on')) closeAll(); });
    window.addEventListener('popstate', () => { if (root.classList.contains('on')) { stack.pop(); stack.length ? render() : closeAll(); } });
  };

  /* ---- bottom sheets: Options / Models / Personalize ---- */
  let sh2, mode = LS('pp_mode') || 'Search';
  const MODES = [['🔍', 'Search', 'Fast answers from your chosen AI', null], ['🔭', 'Deep research', 'In-depth reports and analysis', 'agent'], ['⚖️', 'Model council', 'Multiple AI models at once', 'team', 'Max'], ['▣', 'Computer', 'Autonomous agent for complex tasks', 'agent']];
  const MODELS = [['✦', 'Best', 'Selects the best available model (Smart Router).', 'auto-fallback'], ['♊', 'Gemini', '', 'single'], ['⚡', 'Groq', '', 'single'], ['🌐', 'OpenRouter', '', 'single'], ['🐋', 'DeepSeek', '', 'single'], ['🌬️', 'Mistral', '', 'single'], ['🧠', 'Mini-GPT (offline)', 'Runs on your phone, no API', 'single']];
  const SH = {
    opts: () => `<div class="pp-top" style="padding:0"><h2 style="font-size:20px">Options</h2><button class="pp-circ" data-sx="x">✕</button></div><div class="pp-3"><div data-sx="cam"><span>📷</span>Camera</div><div data-sx="img"><span>🖼️</span>Image</div><div data-sx="file"><span>📄</span>File</div></div><div class="pp-sec" style="color:var(--pp-tx);margin:0 0 8px">Add</div><div class="pp-list"><div class="pp-row" data-sx="conn"><span>🔌</span><div class="g">Connectors & Sources</div><span>›</span></div><div class="pp-row" data-sx="screen"><span>🖥️</span><div class="g">Live Screen Share<small>Background Co-Pilot + Floating PiP</small></div><span>›</span></div></div><div class="pp-sec" style="color:var(--pp-tx);margin:18px 0 8px">Modes</div><div class="pp-list">${MODES.map((m) => `<div class="pp-row" data-sx="mode:${m[1]}"><span>${m[0]}</span><div class="g">${m[1]}${m[4] ? `<span class="pp-tag">${m[4]}</span>` : ''}<small>${m[2]}</small></div>${mode === m[1] ? '<span class="pp-ck">✓</span>' : ''}</div>`).join('')}</div>`,
    models: () => `<div class="pp-top" style="padding:0"><h2 style="font-size:20px">Models</h2><button class="pp-circ" data-sx="x">✕</button></div><div class="pp-card" style="margin-top:14px"><div class="pp-row" style="padding:4px" data-sx="m:0"><span>${MODELS[0][0]}</span><div class="g">Best<small>${MODELS[0][2]}</small></div><span class="pp-ck">✓</span></div></div>${MODELS.slice(1).map((m, i) => `<div class="pp-row" data-sx="m:${i + 1}"><span>${m[0]}</span><div class="g">${m[1]}${m[2] ? `<small>${m[2]}</small>` : ''}</div></div>`).join('')}`,
    feed: () => `<div class="pp-top" style="padding:0"><span class="g" style="flex:1"></span><button class="pp-circ" data-sx="x">✕</button></div><h3 style="font:400 26px Georgia,serif;text-align:center;margin:10px 0 6px">Personalize your feed</h3><p style="text-align:center;color:var(--pp-mut);font:18px Georgia,serif">Choose topics to see stories curated just for you</p><div style="text-align:center;margin:22px 0">${['🧬 Tech & Science', '🌐 Business', '🎭 Arts & Culture', '⚽ Sports', '🖥️ Entertainment'].map((t) => `<span class="pp-topic ${(LS('pp_topics') || '').includes(t) ? 'on' : ''}" data-sx="t:${t}">${t}</span>`).join('')}</div><button class="pp-btn" data-sx="save" style="${LS('pp_topics') ? 'background:#e4e5e8;color:#111' : 'opacity:.5'}">Save</button>`
  };
  const sheet2 = (n) => { sh2.innerHTML = fix(`<div class="pp-sheet">${SH[n]()}</div>`); sh2.dataset.n = n; sh2.classList.add('on'); };
  const clickMode = (m) => $(`[data-mode="${m}"]`)?.click();
  function onSheet(e) {
    if (e.target === sh2) return sh2.classList.remove('on');
    const t = e.target.closest('[data-sx]'); if (!t) return; const v = t.dataset.sx;
    if (v === 'x') sh2.classList.remove('on');
    else if (v === 'cam') { sh2.classList.remove('on'); $('#cameraInput')?.click(); }
    else if (v === 'img') { sh2.classList.remove('on'); $('#photoInput')?.click(); }
    else if (v === 'file') { sh2.classList.remove('on'); $('#fileInput')?.click(); }
    else if (v === 'conn') { sh2.classList.remove('on'); stack = []; push('plugins'); }
    else if (v === 'screen') { sh2.classList.remove('on'); window.__KEEP__ItachiV114ScreenCopilot__?.openScreenCopilotHub(); }
    else if (v.startsWith('mode:')) { mode = v.slice(5); LS('pp_mode', mode); const m = MODES.find((x) => x[1] === mode); if (mode === 'Model council' && window.ItachiV109Collective) { sh2.classList.remove('on'); window.ItachiV109Collective.openEvolutionHub(); return; } if (m[3]) clickMode(m[3]); toast(mode); sheet2('opts'); syncSeg(); }
    else if (v.startsWith('m:')) { const m = MODELS[+v.slice(2)]; clickMode(m[3]); const pb = $('#pplxModelPill'); if (pb) pb.textContent = m[1].split(' ')[0]; sh2.classList.remove('on'); if (m[3] === 'single') sheet('modeSheet'); }
    else if (v.startsWith('t:')) { const cur = (LS('pp_topics') || '').split('|').filter(Boolean), x = v.slice(2); const n = cur.includes(x) ? cur.filter((y) => y !== x) : cur.concat(x); LS('pp_topics', n.join('|')); sheet2('feed'); }
    else if (v === 'save') { toast('Feed saved'); sh2.classList.remove('on'); }
  }
  function syncSeg() { document.querySelectorAll('#pplxSeg button').forEach((b) => b.classList.toggle('on', (b.dataset.k === 'agent') === (mode === 'Computer'))); }
  function initSheets() {
    sh2 = document.createElement('div'); sh2.id = 'pplxSheet'; sh2.addEventListener('click', onSheet); document.body.appendChild(sh2);
    const plus = $('#plusBtn'); if (plus) plus.addEventListener('click', (e) => { e.stopImmediatePropagation(); e.preventDefault(); sheet2('opts'); }, true);
    const pb2 = $('#primaryActionBtn'), inp = $('#chatInput'); if (!inp) return;
    if (pb2) { const wv = $('#waveIcon'); if (wv) wv.innerHTML = '<path d="M5 10v4M9 6v12M13 3v18M17 8v8M21 11v2"/>';
      pb2.addEventListener('click', (e) => { const si = $('#stopIcon'), cs = si && getComputedStyle(si), busy = !!si && cs.display !== 'none' && cs.visibility !== 'hidden' && si.getBoundingClientRect().width > 0; const att = $('#attachmentPreview'); if (busy || inp.value.trim() || (att && att.children.length)) return; e.stopImmediatePropagation(); e.preventDefault(); (window.ItachiLiveCall?.open || (() => sheet('modeSheet')))(); }, true); }
    const box = inp.closest('[class*="composer"],[class*="input-wrap"],[class*="input-bar"],[class*="input-area"]') || inp.parentElement; box.classList.add('pp-comp');
    if (plus && !$('#pplxSeg')) {
      const seg = document.createElement('span'); seg.className = 'pp-seg'; seg.id = 'pplxSeg'; seg.innerHTML = '<button data-k="chat" class="on">'+svg('search')+'</button><button data-k="agent">'+svg('pc')+'</button>';
      seg.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; mode = b.dataset.k === 'agent' ? 'Computer' : 'Search'; LS('pp_mode', mode); clickMode(b.dataset.k === 'agent' ? 'agent' : 'auto-fallback'); syncSeg(); });
      const pill = document.createElement('button'); pill.className = 'pp-pill'; pill.id = 'pplxModelPill'; pill.textContent = 'Model'; pill.addEventListener('click', () => sheet2('models'));
      plus.after(seg); seg.after(pill); syncSeg();
    }
    /* real incognito: mirror app's own #incognitoBtn */
    const ib = $('#incognitoBtn'), mb = $('#pplxIncBtn'), hb = $('#pplxHubBtn');
    if (ib && mb) {
      mb.onclick = null; mb.addEventListener('click', () => ib.click());
      const sync = () => { const on = ib.classList.contains('active-incognito'); mb.classList.toggle('on', on); if (hb) hb.innerHTML = svg(on ? 'ring' : 'user'); const w = $('#welcomeScreen'); let n = $('#pplxInc'); if (on && w && !n) { n = document.createElement('div'); n.id = 'pplxInc'; n.className = 'pp-inc'; n.innerHTML = '<b>Incognito Mode</b>Itachi doesn’t save your activity in incognito mode, and sessions won’t appear in your library after you close them.'; w.appendChild(n); } else if (!on && n) n.remove(); };
      new MutationObserver(sync).observe(ib, { attributes: true, attributeFilter: ['class'] }); sync();
    }
  }
  const prevInit = init; init = function () { prevInit(); initSheets(); };

  function tidyDrawer() {
    const dr = $('#navDrawer'); if (!dr) return;
    dr.querySelectorAll('.g-dnav-item').forEach((e) => { if (/Images|Students|Customise|Videos|Python Lab|Series Writer|Private Vault|Bookmarks/.test(e.textContent)) e.classList.add('pp-hide'); });
    dr.querySelectorAll('button').forEach((b) => { if (/Export chats|Feedback \(training\)/.test(b.textContent)) b.classList.add('pp-hide'); });
    dr.querySelectorAll('.g-drawer-sec-head').forEach((e) => { if (/Series & Vault/.test(e.textContent)) e.classList.add('pp-hide'); });
    [['#gDrawerTopSetBtn', 'gear'], ['#gDrawerTopNotifBtn', 'bell'], ['#gDrawerSearchBtn', 'search']].forEach(([q, n]) => { const b = $(q); if (b && !b.querySelector('svg')) b.innerHTML = svg(n); });
  }
  let _td; const prevInit2 = init; init = function () { prevInit2(); tidyDrawer(); setTimeout(tidyDrawer, 700); const dr = $('#navDrawer'); if (dr) new MutationObserver(() => { clearTimeout(_td); _td = setTimeout(tidyDrawer, 120); }).observe(dr, { childList: true, subtree: true }); };
  window.ItachiPplxUI = { open: (n) => push(n || 'hub'), version: 'pplx-1' };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
