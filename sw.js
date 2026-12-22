self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(clients.claim());
});

self.addEventListener("notificationclick", event => {
  event.notification.close();

  event.waitUntil(
    clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(clientList => {
      if (clientList.length > 0) {
        return clientList[0].focus();
      }

      return clients.openWindow("./");
    })
  );
});

// Background push notifications from a push server.
self.addEventListener("push", event => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = {};
  }

  event.waitUntil(
    self.registration.showNotification(
      data.title || "🔔 CAS NOTIFICATION",
      {
        body: data.body || "It's 00:00! A new day has started.",
        icon: "./icon-192.png",
        badge: "./icon-192.png",
        tag: "cas-midnight",
        requireInteraction: true
      }
    )
  );
});
