const CACHE_NAME = 'itachi-ai-v114-modal-fix-cache';
const CDN_PRECACHE = [
  'https://cdnjs.cloudflare.com/ajax/libs/dompurify/3.5.0/purify.min.js'
];

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/pplx.css',
  './js/pplx-ui.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './css/main.css',
  './css/theme.css',
  './js/app-core.js',
  './js/core-memory-exports.js',
  './js/core-autonomy-hubs.js',
  './js/knowledge-lab.js',
  './js/mini-gpt.js',
  './js/re-engine.js',
  './js/ui-views.js',
  './js/extensions.js',
  './js/video-editor.js',
  './js/rea-lab.js',
  './js/video-live-preview.js',
  './js/agent-log.js',
  './js/autonomous-agent.js',
  './js/swarm-evolution.js',
  './js/a2a-graph-dag.js',
  './js/observability-timetravel.js',
  './js/mcp-memory-context.js',
  './js/voice-autonomy.js',
  './js/live-voice-call.js',
  './js/self-evolving-collective.js',
  './js/v110-ecosystem-agi.js',
  './js/v111-live-screen-copilot.js',
  './js/v112-recursive-self-improve.js',
  './js/v113-superalignment-safety.js',
  './js/v114-debate-hypothesis-lab.js',
  './js/coding-verify-vision.js',
  './js/video-dubbing.js',
  './js/reverse-twin.js',
  './js/vault.js',
  './js/csp-bindings.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).then(() => Promise.allSettled(CDN_PRECACHE.map((u) => cache.add(u))))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const isAllowedCdn = url.hostname === 'cdnjs.cloudflare.com';
  if (url.origin !== self.location.origin && !isAllowedCdn) return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.ok && (url.origin === self.location.origin || isAllowedCdn)) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone)).catch(() => {});
        }
        return resp;
      });
    })
  );
});
        
