/*
 * Tsiaro web version (PWA: Windows, Mac, iPhone, any browser).
 * Loaded BEFORE db.js/app.js: it plays the role of the Android bridge (window.TsiaroNative)
 * for what makes sense on the web:
 *   - Google sign-in + sync with the SAME Drive file as Android (tsiaro-sync.json.gz in appDataFolder)
 *   - reminders while Tsiaro is open (notification + sound + on-screen card)
 *   - theme colour of the window, short vibration on phones
 * Android-only features (widget, floating windows, PDF/Excel viewers, system lock) stay absent:
 * app.js already checks each one before using it.
 */
(function (W) {
  'use strict';
  var CFG = W.TSIARO_WEB || {};
  var SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
  var FILE = 'tsiaro-sync.json.gz';
  var K = { tok: 'tsiaro.g.token', exp: 'tsiaro.g.exp', mail: 'tsiaro.g.email', fid: 'tsiaro.g.fileId', state: 'tsiaro.g.state', silent: 'tsiaro.g.silentAt', fired: 'tsiaro.web.fired' };
  var LS = W.localStorage;
  var events = [], pulled = null, busy = false, lastTouch = 0, loadedAt = Date.now();

  function ev(k, ok, i) { events.push(JSON.stringify({ k: k, ok: !!ok, i: i || '' })); setTimeout(function () { if (W.tsiaroG) W.tsiaroG(); }, 0); }
  ['pointerdown', 'keydown'].forEach(function (t) { W.addEventListener(t, function () { lastTouch = Date.now(); }, true); });

  /* ---------- Google sign-in: OAuth "token" flow by redirect (no library, no popup, works in an installed app on iPhone) ---------- */
  function redirectUri() { return location.origin + location.pathname.replace(/index\.html$/, ''); }
  function tokenOk() { return !!LS.getItem(K.tok) && +(LS.getItem(K.exp) || 0) > Date.now() + 60000; }
  var leaving = false;
  function goGoogle(silent) {
    if (leaving) return;   // already on the way to Google
    if (!CFG.clientId) { ev('signin', false, 'noclient'); return; }
    leaving = true;
    var st = Math.random().toString(36).slice(2) + Date.now().toString(36);
    LS.setItem(K.state, st + (silent ? ':s' : ''));
    var q = {
      client_id: CFG.clientId, redirect_uri: redirectUri(), response_type: 'token', scope: SCOPE,
      include_granted_scopes: 'true', state: st
    };
    var mail = LS.getItem(K.mail);
    if (silent) { q.prompt = 'none'; if (mail) q.login_hint = mail; LS.setItem(K.silent, String(Date.now())); }
    else q.prompt = 'select_account';
    try { if (W.DB) W.DB.flush(); } catch (e) { }
    setTimeout(function () {
      location.href = 'https://accounts.google.com/o/oauth2/v2/auth?' + Object.keys(q).map(function (k) { return k + '=' + encodeURIComponent(q[k]); }).join('&');
    }, 250);
  }
  /** back from Google: the answer is in the address (#access_token=... or #error=...) */
  (function readReturn() {
    var h = location.hash || '';
    if (!/(^#|&)(access_token|error)=/.test(h)) return;
    var p = {};
    h.slice(1).split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) p[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); });
    history.replaceState(null, '', location.pathname + location.search);
    var saved = LS.getItem(K.state) || '', silent = /:s$/.test(saved);
    LS.removeItem(K.state);
    if (!p.state || saved.replace(/:s$/, '') !== p.state) { ev('signin', false, 'state'); return; }
    if (p.error) { ev('signin', false, silent ? 'relogin' : (p.error === 'access_denied' ? 'denied' : p.error)); return; }
    if ((' ' + (p.scope || '') + ' ').indexOf(' ' + SCOPE + ' ') < 0) {
      fetch('https://oauth2.googleapis.com/revoke?token=' + encodeURIComponent(p.access_token), { method: 'POST' }).catch(function () { });
      ev('signin', false, 'noscope'); return;
    }
    LS.setItem(K.tok, p.access_token);
    LS.setItem(K.exp, String(Date.now() + (+p.expires_in || 3600) * 1000));
    if (silent && LS.getItem(K.mail)) { ev('signin', true, LS.getItem(K.mail)); return; }
    api('GET', 'https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)').then(function (r) { return r.json(); })
      .then(function (j) { LS.setItem(K.mail, (j.user && j.user.emailAddress) || 'Google'); ev('signin', true, LS.getItem(K.mail)); })
      .catch(function () { LS.setItem(K.mail, LS.getItem(K.mail) || 'Google'); ev('signin', true, ''); });
  })();

  /* ---------- Drive ---------- */
  function Err(code) { var e = new Error(code); e.code = code; return e; }
  function api(method, url, body, type) {
    var hd = { Authorization: 'Bearer ' + LS.getItem(K.tok) };
    if (type) hd['Content-Type'] = type;
    return fetch(url, { method: method, headers: hd, body: body }).catch(function () { throw Err('offline'); }).then(function (r) {
      if (r.ok) return r;
      return r.text().then(function (t) {
        var reason = ''; try { var j = JSON.parse(t); reason = (j.error.errors && j.error.errors[0] && j.error.errors[0].reason) || j.error.status || ''; } catch (e) { }
        if (r.status === 401) { LS.removeItem(K.tok); throw Err('later'); }
        if (r.status === 403 && /insufficient|PERMISSION_DENIED/i.test(reason + t) && !/accessNotConfigured|SERVICE_DISABLED/.test(reason + t)) throw Err('noscope');
        if (/accessNotConfigured|SERVICE_DISABLED/.test(reason + t)) throw Err('api');
        if (/storageQuotaExceeded/.test(reason)) throw Err('quota');
        if (r.status === 404) throw Err('404');
        if (r.status === 429 || r.status >= 500 || /rateLimit/i.test(reason)) throw Err('busy');
        throw Err('http' + r.status);
      });
    });
  }
  function fileId(force) {
    var id = LS.getItem(K.fid);
    if (id && !force) return Promise.resolve(id);
    var q = encodeURIComponent("name='" + FILE + "' and trashed=false");
    return api('GET', 'https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&orderBy=modifiedTime%20desc&pageSize=10&fields=files(id,modifiedTime)&q=' + q)
      .then(function (r) { return r.json(); }).then(function (j) {
        var f = j.files && j.files[0]; if (f) LS.setItem(K.fid, f.id); else LS.removeItem(K.fid);
        return f ? f.id : null;
      });
  }
  function streamBytes(bytes, T) { return new Response(new Blob([bytes]).stream().pipeThrough(new T('gzip'))).arrayBuffer(); }
  function download() {
    return fileId(true).then(function (id) {
      if (!id) return null;
      return api('GET', 'https://www.googleapis.com/drive/v3/files/' + id + '?alt=media').then(function (r) { return r.arrayBuffer(); }).then(function (buf) {
        var b = new Uint8Array(buf);
        if (b.length > 1 && b[0] === 0x1f && b[1] === 0x8b) return streamBytes(b, DecompressionStream).then(function (out) { return new TextDecoder().decode(out); });
        return new TextDecoder().decode(b);
      });
    });
  }
  function upload(json) {
    return streamBytes(new TextEncoder().encode(json), CompressionStream).then(function (gz) {
      var create = function () {
        var b = 'tsiaro' + Date.now();
        var enc = new TextEncoder(), head = enc.encode('--' + b + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' +
          JSON.stringify({ name: FILE, parents: ['appDataFolder'] }) + '\r\n--' + b + '\r\nContent-Type: application/gzip\r\n\r\n'),
          data = new Uint8Array(gz), tail = enc.encode('\r\n--' + b + '--\r\n'), body = new Uint8Array(head.length + data.length + tail.length);
        body.set(head, 0); body.set(data, head.length); body.set(tail, head.length + data.length);
        return api('POST', 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id', body, 'multipart/related; boundary=' + b)
          .then(function (r) { return r.json(); }).then(function (j) { if (j.id) LS.setItem(K.fid, j.id); });
      };
      return fileId(false).then(function (id) {
        if (!id) return create();
        return api('PATCH', 'https://www.googleapis.com/upload/drive/v3/files/' + id + '?uploadType=media', new Uint8Array(gz), 'application/gzip')
          .catch(function (e) { if (e.code === '404') { LS.removeItem(K.fid); return create(); } throw e; });
      });
    });
  }
  function signOutLocal() { [K.tok, K.exp, K.mail, K.fid].forEach(function (k) { LS.removeItem(k); }); }
  function fail(kind, e) {
    busy = false;
    var code = (e && e.code) || 'erreur';
    if (code === 'noscope') signOutLocal();
    ev(kind, false, code);
  }

  /* ---------- reminders while Tsiaro is open ---------- */
  var defs = [], timers = {}, oneShots = {}, audio = null;
  function nextAt(d, from) {
    if (d.at) return d.at;
    if (!d.days || !d.days.length) return 0;
    var base = new Date(Math.max(from, (d.from || 0) - 1));
    for (var i = 0; i < 8; i++) {
      var c = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i, d.h, d.m, 0, 0);
      if (c.getTime() > from && d.days.indexOf(c.getDay()) >= 0) { var t = c.getTime(); return d.until && t > d.until ? 0 : t; }
    }
    return 0;
  }
  function firedKey(id, at) { return id + '@' + at; }
  function wasFired(id, at) { try { return (JSON.parse(LS.getItem(K.fired) || '[]')).indexOf(firedKey(id, at)) >= 0; } catch (e) { return false; } }
  function markFired(id, at) {
    var a = []; try { a = JSON.parse(LS.getItem(K.fired) || '[]'); } catch (e) { }
    a.push(firedKey(id, at)); LS.setItem(K.fired, JSON.stringify(a.slice(-200)));
  }
  function schedule() {
    Object.keys(timers).forEach(function (k) { clearTimeout(timers[k]); }); timers = {};
    var now = Date.now(), until = now + 26 * 3600000;
    defs.concat(Object.keys(oneShots).map(function (k) { return oneShots[k]; })).forEach(function (d) {
      var at = nextAt(d, now - 120000);   // up to 2 min late (computer asleep, tab slowed down)
      if (!at || at > until || wasFired(d.id, at)) return;
      timers[d.id] = setTimeout(function () { ring(d, at); }, Math.max(0, at - Date.now()));
    });
  }
  function sound(on) {
    try {
      if (!audio) { audio = new Audio('web/alarm.wav'); audio.loop = true; }
      if (on) { audio.currentTime = 0; var p = audio.play(); if (p && p.catch) p.catch(function () { }); } else audio.pause();
    } catch (e) { }
  }
  function notify(title, body, tag) {
    if (!('Notification' in W) || Notification.permission !== 'granted') return;
    var o = { body: body || '', tag: tag, icon: 'web/icon-192.png', badge: 'web/icon-192.png', requireInteraction: true };
    if (navigator.serviceWorker && navigator.serviceWorker.ready) navigator.serviceWorker.ready.then(function (r) { r.showNotification(title, o); }).catch(function () { try { new Notification(title, o); } catch (e) { } });
    else { try { new Notification(title, o); } catch (e) { } }
  }
  function ring(d, at) {
    markFired(d.id, at); delete timers[d.id];
    if (d.oneShot) delete oneShots[d.id];
    notify(d.title || 'Tsiaro', d.body || '', d.id);
    sound(true);
    if (navigator.vibrate) navigator.vibrate([400, 200, 400, 200, 400]);
    var card = document.createElement('div');
    card.className = 'webring';
    card.innerHTML = '<div class="wr-in"><div class="wr-t"></div><div class="wr-b"></div><button class="btn primary block">OK</button></div>';
    card.querySelector('.wr-t').textContent = '⏰ ' + (d.title || 'Tsiaro');
    card.querySelector('.wr-b').textContent = d.body || '';
    var stop = function () { sound(false); card.remove(); };
    card.querySelector('button').onclick = stop;
    document.body.appendChild(card);
    setTimeout(function () { sound(false); }, 60000);   // never rings more than a minute
    setTimeout(schedule, 1500);
  }
  setInterval(schedule, 15 * 60000);

  /* ---------- the bridge ---------- */
  W.TsiaroNative = {
    web: true,
    vibrate: function (ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { } if (ms >= 300) { sound(true); setTimeout(function () { sound(false); }, 2500); } },
    setBars: function (hex) { var m = document.querySelector('meta[name=theme-color]'); if (m && hex) m.setAttribute('content', hex); },
    setLang: function () { },
    setAlarms: function (json) { try { defs = JSON.parse(json) || []; } catch (e) { defs = []; } schedule(); },
    ringIn: function (id, title, body, seconds) { oneShots[id] = { id: id, title: title, body: body, at: Date.now() + seconds * 1000, oneShot: true }; schedule(); },
    cancelAlarm: function (id) { delete oneShots[id]; if (timers[id]) { clearTimeout(timers[id]); delete timers[id]; } },
    testAlarm: function (seconds) {
      if ('Notification' in W && Notification.permission === 'default') Notification.requestPermission();
      W.TsiaroNative.ringIn('test', 'Tsiaro', 'Test du rappel ✓', seconds);
    },
    /** Settings > "Vérifier les alarmes" in the web version */
    drawStatus: function (el) {
      var has = 'Notification' in W, perm = has ? Notification.permission : 'none';
      var iosTab = /iPhone|iPad/.test(navigator.userAgent) && !W.matchMedia('(display-mode: standalone)').matches;
      el.innerHTML = '<div class="status-row"><span class="' + (perm === 'granted' ? 'ok' : 'ko') + '">' + (perm === 'granted' ? '✓' : '!') + '</span><div class="grow" style="flex:1">Notifications autorisées</div>' +
        (perm === 'default' ? '<button class="btn primary sm" id="wn-ask">Autoriser</button>' : '') + '</div>' +
        '<div class="small muted" style="padding-top:8px">' +
        (iosTab ? 'Sur iPhone, installe d’abord Tsiaro : bouton Partager › « Sur l’écran d’accueil ». Les notifications marchent ensuite. ' :
          perm === 'denied' ? 'Les notifications sont bloquées : clique sur le cadenas à gauche de l’adresse pour les autoriser. ' : '') +
        'Version web : les rappels sonnent seulement quand Tsiaro est ouvert (même en arrière-plan). Fenêtre fermée = pas de rappel. Pour les vraies alarmes, garde l’app Android.</div>';
      var b = el.querySelector('#wn-ask');
      if (b) b.onclick = function () { Notification.requestPermission().then(function () { W.TsiaroNative.drawStatus(el); }); };
    },

    gStatus: function () { return JSON.stringify({ signed: !!LS.getItem(K.mail), email: LS.getItem(K.mail) || '', busy: busy }); },
    gEvents: function () { var a = events; events = []; return JSON.stringify(a); },
    gSignIn: function () { goGoogle(false); },
    gSignOut: function () {
      var t = LS.getItem(K.tok);
      if (t) fetch('https://oauth2.googleapis.com/revoke?token=' + encodeURIComponent(t), { method: 'POST' }).catch(function () { });
      signOutLocal();
    },
    gPull: function () {
      busy = true;
      if (!navigator.onLine) return fail('pull', Err('offline'));
      if (!tokenOk()) {
        busy = false;
        // the Google pass lasts 1 hour: get a new one quietly, but only when it cannot disturb
        // (just opened, or the person pressed a button), and never twice in 5 minutes
        var calm = !document.hidden && (Date.now() - loadedAt < 15000 || Date.now() - lastTouch < 3000);
        var pressed = Date.now() - lastTouch < 3000;
        if (calm && Date.now() - +(LS.getItem(K.silent) || 0) > 300000 && (pressed || !document.querySelector('.sheet, .full'))) { goGoogle(true); return; }
        if (pressed && !document.hidden) { goGoogle(false); return; }   // quiet try already failed: show Google's page
        return ev('pull', false, 'later');
      }
      download().then(function (txt) { pulled = txt; ev('pull', true, txt == null ? 'empty' : ''); }).catch(function (e) { fail('pull', e); });
    },
    gTake: function () { var s = pulled; pulled = null; return s; },
    gPush: function (json) {
      busy = true;
      upload(json).then(function () { busy = false; ev('push', true, ''); }).catch(function (e) { fail('push', e); });
    }
  };

  /* ---------- app life: leaving / coming back (Android does it natively) ---------- */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (W.tsiaroPause) W.tsiaroPause(); }
    else if (W.tsiaroResume) W.tsiaroResume();
  });
  W.addEventListener('pagehide', function () { try { if (W.DB) W.DB.flush(); } catch (e) { } });

  /* ---------- offline + install ---------- */
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    W.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        reg.addEventListener('updatefound', function () {
          var nw = reg.installing; if (!nw) return;
          nw.addEventListener('statechange', function () {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              var b = document.createElement('button');
              b.className = 'webupd'; b.textContent = 'Nouvelle version de Tsiaro prête · Recharger';
              b.onclick = function () { try { if (W.DB) W.DB.flush(); } catch (e) { } navigator.serviceWorker.addEventListener('controllerchange', function () { location.reload(); }); if (reg.waiting) reg.waiting.postMessage('skip'); else location.reload(); };
              document.body.appendChild(b);
            }
          });
        });
      }).catch(function () { });
    });
  }
  // shortcuts of the installed app (right click on the icon): ./#open=day|expense|focus|notes
  W.addEventListener('load', function () {
    var m = /^#open=(\w+)$/.exec(location.hash || '');
    if (!m) return;
    history.replaceState(null, '', location.pathname + location.search);
    setTimeout(function () { if (W.tsiaroOpen) W.tsiaroOpen(m[1]); }, 1800);
  });
  // ask the browser to keep Tsiaro's data (not cleaned when the disk is full)
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () { });
  document.documentElement.classList.add('web');
})(window);
