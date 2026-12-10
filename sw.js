/* Thanawya Plus push service worker.
   Payload carries only an announcement id. Everything shown is read from the
   live feed.json on this origin, so a push can never inject text or links. */
var FEED = './feed.json';
var VAPID = 'BFF1nKODwPy9tQSl_A7xopFJ2Rk4u0IyanGu1Z0xp0mU1NeaJR4TgT1aPeo2WZn3J1GTNoHUDKb21ebAIsbNUfI';
var INBOX = 'https://ntfy.sh/thanawya-plus-push-1ojwtukrbe';
var TEACHERS = {
  salah: 'مستر محمد صلاح', mai: 'ميس مي مجدي', essam: 'مستر أحمد عصام',
  abdelgwad: 'مستر عبدالجواد', abdelmaaboud: 'مستر عبدالمعبود',
  john: 'دكتور جون', kirollos: 'دكتور كيرلس', gohary: 'د. أحمد الجوهري',
  englishawy: 'مستر انجلشاوي'
};

self.addEventListener('install', function (e) { self.skipWaiting(); });
/* A no-op fetch handler keeps the app installable; it deliberately caches nothing,
   so every deploy of index.html / app-*.js reaches the phone as usual. */
self.addEventListener('fetch', function () {});

self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', function (event) {
  event.waitUntil((async function () {
    var id = null;
    try {
      var d = event.data ? event.data.json() : null;
      if (d && d.id != null) id = d.id;
      else if (event.data) id = parseInt(event.data.text(), 10);
    } catch (e) {}
    if (id == null || isNaN(id)) return;            /* nothing to identify: stay silent */
    var n = null;
    try {
      var r = await fetch(FEED + '?c=' + Date.now(), { cache: 'no-store' });
      var j = await r.json();
      var items = (j && j.items) || [];
      var item = items.filter(function (x) { return String(x.id) === String(id); })[0];
      if (!item) return;                            /* not a real announcement: stay silent */
      var who = TEACHERS[item.t] || '';
      var body = item.text || '';
      if (body.length > 180) body = body.slice(0, 177) + '…';
      n = {
        title: (who ? who + ': ' : '') + (item.title || 'إعلان جديد'),
        body: body,
        tag: 'ann-' + item.id,
        url: './'
      };
    } catch (e) {
      /* feed unreachable: say only that something new landed */
      n = { title: 'إعلان جديد في البرنامج', body: 'افتح البرنامج تشوف التفاصيل.', tag: 'ann-new', url: './' };
    }
    await self.registration.showNotification(n.title, {
      body: n.body,
      tag: n.tag,
      icon: './icon-192.png',
      badge: './icon-192.png',
      dir: 'rtl',
      lang: 'ar',
      renotify: false,
      data: { url: n.url }
    });
  })());
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil((async function () {
    var list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (var i = 0; i < list.length; i++) {
      if (list[i].url.indexOf(self.registration.scope) === 0) { try { await list[i].focus(); } catch (e) {} return; }
    }
    await self.clients.openWindow(url);
  })());
});

/* Chrome rotates subscriptions occasionally; re-subscribe and report the new one. */
self.addEventListener('pushsubscriptionchange', function (event) {
  event.waitUntil((async function () {
    try {
      var sub = await self.registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: (function (b) {
          var s = (b + '='.repeat((4 - b.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/');
          var raw = atob(s), out = new Uint8Array(raw.length);
          for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
          return out;
        })(VAPID)
      });
      await fetch(INBOX, { method: 'POST', body: JSON.stringify({ k: 'sub', endpoint: sub.endpoint, keys: sub.toJSON().keys }) });
    } catch (e) {}
  })());
});
