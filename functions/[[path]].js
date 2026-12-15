// Photo relay: receives one photo from the public page and forwards it to a
// Telegram bot. The bot token lives here as a Worker secret, never in the page.
//
// Secrets (wrangler secret put ...):
//   BOT_TOKEN    Telegram bot token from @BotFather
//   CHAT_ID      Telegram chat/user id that receives the photos
//   PHOTO_KEY    the key the page passes in ?k=... and in the X-Photo-Key header
// Vars:
//   ALLOWED_ORIGIN  the page origin, e.g. https://stevenhany2009.github.io

const MAX_BYTES = 8 * 1024 * 1024;
const WINDOW_MS = 60000;
const MAX_PER_WINDOW = 6; // per IP per minute; keeps carrier NAT users working
const hits = new Map();

function json(body, status, cors) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...cors }
  });
}

function sameKey(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !b) return false;
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function cairoStamp() {
  try {
    return new Intl.DateTimeFormat('ar-EG', {
      timeZone: 'Africa/Cairo', dateStyle: 'short', timeStyle: 'short'
    }).format(new Date());
  } catch (e) {
    return new Date().toISOString();
  }
}

const worker = {
  async fetch(request, env) {
    const allowed = env.ALLOWED_ORIGIN || 'https://stevenhany2009.github.io';
    const origin = request.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': allowed,
      'Vary': 'Origin'
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          ...cors,
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'X-Photo-Key, Content-Type',
          'Access-Control-Max-Age': '86400'
        }
      });
    }

    const url = new URL(request.url);

    if (url.pathname === '/health') {
      return json({ ok: true, service: 'photo-relay' }, 200, cors);
    }

    // Key-protected diagnostic: confirms the bot token works and lists the chats
    // that have messaged the bot, so the chat id can be set without the token
    // ever leaving this Worker.
    if (url.pathname === '/diag') {
      if (!sameKey(url.searchParams.get('k') || '', env.PHOTO_KEY || '')) {
        return json({ ok: false, error: 'key' }, 403, cors);
      }
      if (!env.BOT_TOKEN) {
        return json({ ok: false, error: 'no_token' }, 503, cors);
      }
      let me = null, chats = [], err = null;
      try {
        const r = await fetch('https://api.telegram.org/bot' + env.BOT_TOKEN + '/getMe');
        const d = await r.json();
        if (d && d.ok) me = { id: d.result.id, username: d.result.username, name: d.result.first_name };
        else err = (d && d.description) || 'getMe failed';
        const u = await (await fetch('https://api.telegram.org/bot' + env.BOT_TOKEN + '/getUpdates')).json();
        if (u && u.ok) {
          chats = (u.result || []).map(function (x) {
            const m = x.message || x.edited_message || x.channel_post || {};
            const c = m.chat || {};
            return { id: c.id, type: c.type, name: [c.first_name, c.last_name].filter(Boolean).join(' ') || c.title || '', username: c.username || '', date: m.date || null };
          });
        }
      } catch (e) {
        err = 'network';
      }
      return json({ ok: !!me, bot: me, chats: chats, error: err }, 200, cors);
    }

    if (url.pathname !== '/send') {
      return json({ ok: false, error: 'not_found' }, 404, cors);
    }
    if (request.method !== 'POST') {
      return json({ ok: false, error: 'method_not_allowed' }, 405, cors);
    }
    if (origin && origin !== allowed) {
      return json({ ok: false, error: 'origin' }, 403, cors);
    }

    if (!sameKey(request.headers.get('X-Photo-Key') || '', env.PHOTO_KEY || '')) {
      return json({ ok: false, error: 'key' }, 403, cors);
    }


    const declared = Number(request.headers.get('content-length') || 0);
    if (declared && declared > MAX_BYTES + 64 * 1024) {
      return json({ ok: false, error: 'too_large' }, 413, cors);
    }

    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const now = Date.now();
    let bucket = hits.get(ip);
    if (!bucket || now - bucket.start > WINDOW_MS) {
      bucket = { start: now, count: 0 };
      hits.set(ip, bucket);
    }
    if (bucket.count >= MAX_PER_WINDOW) {
      return json({ ok: false, error: 'slow_down' }, 429, cors);
    }
    bucket.count++;
    if (hits.size > 5000) hits.clear();

    let form;
    try {
      form = await request.formData();
    } catch (e) {
      return json({ ok: false, error: 'bad_body' }, 400, cors);
    }

    const photo = form.get('photo');
    if (!photo || typeof photo === 'string' || !photo.size) {
      return json({ ok: false, error: 'no_photo' }, 400, cors);
    }
    if (photo.size > MAX_BYTES) {
      return json({ ok: false, error: 'too_large' }, 413, cors);
    }
    const type = photo.type || '';
    if (type && !/^image\//.test(type)) {
      return json({ ok: false, error: 'not_an_image' }, 415, cors);
    }

    if (!env.BOT_TOKEN || !env.CHAT_ID) {
      return json({ ok: false, error: 'relay_not_configured' }, 503, cors);
    }

    const tg = new FormData();
    tg.append('chat_id', env.CHAT_ID);
    tg.append('caption', '📷 صورة جديدة من صفحة التصوير\n' + cairoStamp());
    tg.append('photo', photo, 'photo.jpg');

    let tgRes, tgData = {};
    try {
      tgRes = await fetch('https://api.telegram.org/bot' + env.BOT_TOKEN + '/sendPhoto', {
        method: 'POST',
        body: tg
      });
      tgData = await tgRes.json().catch(() => ({}));
    } catch (e) {
      return json({ ok: false, error: 'telegram_unreachable' }, 502, cors);
    }

    if (!tgRes.ok || !tgData.ok) {
      const description = (tgData && tgData.description) || '';
      // Never echo the token; Telegram's error text does not contain it.
      return json({ ok: false, error: 'telegram_error', description: description.slice(0, 200) }, 502, cors);
    }

    return json({
      ok: true,
      message_id: tgData.result && tgData.result.message_id
    }, 200, cors);
  }
};

// Pages Functions entry point: same logic as the Worker.
export const onRequest = (context) => worker.fetch(context.request, context.env);
