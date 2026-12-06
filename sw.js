/* Roundcast 서비스 준비 중 (2026-12-06): 예전에 설치된 앱 화면을 지우고 안내 화면으로 바꿈.
   로그인·기록(브라우저 저장 공간)은 건드리지 않음. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    try { const ks = await caches.keys(); await Promise.all(ks.map((k) => caches.delete(k))); } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try { const cs = await self.clients.matchAll({ type: "window" }); cs.forEach((c) => c.navigate("/")); } catch (err) {}
  })());
});
