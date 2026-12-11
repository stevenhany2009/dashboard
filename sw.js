/* Thanawya Plus push service worker.
   Payload carries only an announcement id. Everything shown is read from the
   live feed.json on this origin, so a push can never inject text or links. */
var FEED = './feed.json';
var VAPID = 'BN7Zd8mKRpVSoxvIQ8jeBgrGxHxS4gdBnNAHbdSZDgFxPxDX03kGPz0pvR1muZ5Bd2YVZbzQ2IB2c9NTqEGjlKY';
var INBOX = 'https://ntfy.sh/thn-fb1ae1a8deeb1bc2431c0d2ddb6a198662dda91a';
var INTAKE_PUB='0rQJnuAJI2D20doqraErpj6HkIPRpw1KeLd8YeT4yEY';
async function sealIntake(o){var c=crypto.subtle,ep=await c.generateKey({name:'X25519'},true,['deriveBits']),epk=new Uint8Array(await c.exportKey('raw',ep.publicKey)),txt=INTAKE_PUB.replace(/-/g,'+').replace(/_/g,'/'),pkbytes=Uint8Array.from(atob(txt+'='.repeat((4-txt.length%4)%4)),function(x){return x.charCodeAt(0)}),pk=await c.importKey('raw',pkbytes,{name:'X25519'},false,[]),shared=await c.deriveBits({name:'X25519',public:pk},ep.privateKey,256),salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),key=await c.deriveKey({name:'HKDF',hash:'SHA-256',salt:salt,info:new TextEncoder().encode('thn-push-intake-v1')},await c.importKey('raw',shared,'HKDF',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt']),data=await c.encrypt({name:'AES-GCM',iv:iv},key,new TextEncoder().encode(JSON.stringify({...o,ts:Date.now()}))),b=function(a){var s='';for(var i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};return JSON.stringify({v:1,epk:b(epk),salt:b(salt),iv:b(iv),data:b(new Uint8Array(data))})}
async function postIntake(o){return fetch(INBOX,{method:'POST',body:await sealIntake(o),headers:{'Content-Type':'text/plain'}})}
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
      await postIntake({ k: 'sub', endpoint: sub.endpoint, keys: sub.toJSON().keys });
    } catch (e) {}
  })());
});
