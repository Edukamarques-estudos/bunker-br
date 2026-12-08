self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  let title = "bunker-br";
  let body = "nova mensagem no bunker";

  if (event.data) {
    try {
      const payload = event.data.json();
      title = payload.title || title;
      body = payload.message || payload.body || body;
    } catch (e) {
      body = event.data.text() || body;
    }
  }

  event.waitUntil(
    self.registration.showNotification(title, {
      body: body,
      icon: "https://dummyimage.com/192x192/0d0d0d/eeeeee.png&text=BR",
      badge: "https://dummyimage.com/192x192/0d0d0d/eeeeee.png&text=BR",
      tag: "bunker-msg",
      renotify: true,
      vibrate: [200, 100, 200]
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          return client.focus();
        }
      }
      return clients.openWindow("./index.html");
    })
  );
});
