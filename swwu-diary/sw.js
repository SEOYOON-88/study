const CACHE_NAME = 'swwu-nursing-diary-v29';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg'];
// 화면을 그리는 외부 파일도 저장해야 오프라인에서 열린다
const LIBS = [
  'https://cdn.tailwindcss.com/3.4.17',
  'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js',
  'https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js'
];
const LIB_HOSTS = ['cdn.tailwindcss.com', 'cdn.jsdelivr.net', 'unpkg.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => Promise.all([
      cache.addAll(ASSETS),
      ...LIBS.map((u) => fetch(u, { mode: 'no-cors' }).then((res) => cache.put(u, res)))
    ])).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith('swwu-nursing-diary-') && k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const isLib = LIB_HOSTS.includes(url.host);
  if (url.origin !== self.location.origin && !isLib) return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && (res.ok || (isLib && res.type === 'opaque'))) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
