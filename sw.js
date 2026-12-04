importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAacUHreBjFEInjjxojOcOW9-VT8Ys17m8",
  authDomain: "bunker-1155e.firebaseapp.com",
  databaseURL: "https://bunker-1155e-default-rtdb.firebaseio.com",
  projectId: "bunker-1155e",
  storageBucket: "bunker-1155e.firebasestorage.app",
  messagingSenderId: "209108379149",
  appId: "1:209108379149:web:3c5ca41174d5db218f5744"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = (payload.data && payload.data.title) || "bunker-br";
  const body = (payload.data && payload.data.body) || "nova mensagem no bunker";

  self.registration.showNotification(title, {
    body: body,
    tag: "bunker-msg",
    renotify: true,
    vibrate: [200, 100, 200]
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      if (clientList.length > 0) {
        return clientList[0].focus();
      }
      return clients.openWindow("./index.html");
    })
  );
});
