/* 모사팝 홈 화면 설치용. 아무것도 저장하지 않아서 항상 최신 화면을 받아요. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
