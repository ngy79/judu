/* 句读 · 音频缓存 Service Worker
   把本地语音包 MP3 缓存到本地，第二次起播放不再走网络。
   语音包更新时只需改动 CACHE 版本号。 */
var CACHE = "judu-audio-20261212b";

self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (!/\/audio\/pack\//.test(url.pathname)) return;
  e.respondWith(
    caches.open(CACHE).then(function (cache) {
      return cache.match(req).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) {
          if (res && res.ok) {
            try { cache.put(req, res.clone()); } catch (err) {}
          }
          return res;
        });
      });
    })
  );
});
