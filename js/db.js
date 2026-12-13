/*
 * Tsiaro local database.
 * 2.0: everything lives on the device in IndexedDB (no 5 MB limit). The app keeps a fast in-memory copy,
 * so DB.get/put/all stay synchronous; changes are written to IndexedDB a moment later (only what changed).
 * The old localStorage copy is migrated once and then kept as a small safety mirror while it fits.
 * Sync-ready: every record has a stable id, createdAt, updatedAt and a soft
 * "deleted" flag, so a future cloud sync can merge devices with
 * "last write wins" (see DB.merge, used today for backup import).
 */
(function (global) {
  'use strict';

  var KEY = 'tsiaro.db.v1';
  var BOOT_NEXT = 'js/i18n.js,js/xlsx.js,js/app.js';
  var COLLECTIONS = ['tasks', 'transactions', 'routines', 'routineChecks', 'focus', 'meds', 'medLogs', 'accounts', 'transfers', 'loans', 'notes', 'projects', 'folders', 'fixed'];
  // Medical reminders stay on this device: a future cloud sync must skip these collections.
  var LOCAL_ONLY = ['meds', 'medLogs'];
  // 2.0 sync: settings that belong to one device (lock, text size...) are never sent to the other devices.
  var DEVICE_KEYS = ['lock', 'lockMode', 'fontSize', 'seenVersion', 'lastAutoBackup', 'autoBackup', 'guideSeen', 'syncAuto', 'theme', 'lastAccount', 'cashMade', 'updatedAt'];

  var DEFAULT_SETTINGS = {
    name: '',
    currency: 'Ar',
    dayStart: 5,
    dayEnd: 23,
    defaultReminder: 0,
    pomodoro: { work: 25, short: 5, long: 15, every: 4 },
    plans: {},           // 'YYYY-MM' -> { budget, expectedIncome }
    onboarded: false,
    slotMin: 15,         // planner slot length (15 or 30 minutes)
    fontSize: 'm',       // s | m | l
    autoBackup: true,
    lastAutoBackup: ''
  };

  var data = null;
  var listeners = [];
  var saveTimer = null;

  function uuid() {
    if (global.crypto && global.crypto.randomUUID) return global.crypto.randomUUID();
    var d = Date.now();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = (d + Math.random() * 16) % 16 | 0;
      d = Math.floor(d / 16);
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  }

  function blank() {
    var d = { schema: 1, deviceId: uuid(), createdAt: Date.now(), settings: clone(DEFAULT_SETTINGS) };
    COLLECTIONS.forEach(function (c) { d[c] = {}; });
    return d;
  }

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function normalize() {
    if (!data || typeof data !== 'object') data = blank();
    COLLECTIONS.forEach(function (c) { if (!data[c]) data[c] = {}; });
    data.settings = Object.assign(clone(DEFAULT_SETTINGS), data.settings || {});
    data.settings.pomodoro = Object.assign(clone(DEFAULT_SETTINGS.pomodoro), data.settings.pomodoro || {});
  }

  function readLocal() {
    try { return JSON.parse(global.localStorage.getItem(KEY)); } catch (e) { return null; }
  }

  /* ---------- IndexedDB ---------- */
  var IDB_NAME = 'tsiaro', idb = null, backend = 'local';
  var dirty = {}, dirtyAll = {}, metaDirty = false, flushTimer = null, mirrorTimer = null;
  function rkey(c, id) { return c + '\u0001' + id; }

  function openIdb(cb) {
    var done = false, finish = function (db) { if (done) return; done = true; cb(db); };
    try {
      if (!global.indexedDB) return finish(null);
      var rq = global.indexedDB.open(IDB_NAME, 1);
      rq.onupgradeneeded = function () {
        var db = rq.result;
        if (!db.objectStoreNames.contains('rec')) db.createObjectStore('rec');
        if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta');
      };
      rq.onsuccess = function () { finish(rq.result); };
      rq.onerror = function () { finish(null); };
      rq.onblocked = function () { finish(null); };
      setTimeout(function () { finish(null); }, 4000);
    } catch (e) { finish(null); }
  }

  /** Reads everything from IndexedDB. cb(obj or null when empty) */
  function readIdb(cb) {
    try {
      var tx = idb.transaction(['rec', 'meta'], 'readonly'), out = { };
      var hasMeta = false;
      tx.objectStore('meta').get('root').onsuccess = function (e) { var m = e.target.result; if (m) { hasMeta = true; Object.assign(out, m); } };
      var cur = tx.objectStore('rec').openCursor();
      cur.onsuccess = function (e) {
        var c = e.target.result; if (!c) return;
        var k = String(c.key), i = k.indexOf('\u0001');
        var coll = k.slice(0, i), id = k.slice(i + 1);
        (out[coll] = out[coll] || {})[id] = c.value;
        c.continue();
      };
      tx.oncomplete = function () { cb(hasMeta ? out : null); };
      tx.onerror = function () { cb(null); };
    } catch (e) { cb(null); }
  }

  function metaObj() {
    var m = {};
    Object.keys(data).forEach(function (k) { if (COLLECTIONS.indexOf(k) < 0) m[k] = data[k]; });
    return m;
  }

  /** Writes the whole copy (migration, merge, clear). */
  function writeAllIdb(cb) {
    try {
      var tx = idb.transaction(['rec', 'meta'], 'readwrite'), st = tx.objectStore('rec');
      st.clear();
      COLLECTIONS.forEach(function (c) { Object.keys(data[c]).forEach(function (id) { st.put(data[c][id], rkey(c, id)); }); });
      tx.objectStore('meta').put(metaObj(), 'root');
      tx.oncomplete = function () { if (cb) cb(true); };
      tx.onerror = tx.onabort = function () { if (cb) cb(false); };
    } catch (e) { if (cb) cb(false); }
  }

  function flush() {
    clearTimeout(flushTimer); flushTimer = null;
    if (backend !== 'idb') return;
    var d = dirty, da = dirtyAll, md = metaDirty;
    dirty = {}; dirtyAll = {}; metaDirty = false;
    var full = Object.keys(da).length > 0;
    if (full) { writeAllIdb(function (ok) { if (!ok) problem(); }); return; }
    var keys = Object.keys(d);
    if (!keys.length && !md) return;
    try {
      var tx = idb.transaction(['rec', 'meta'], 'readwrite'), st = tx.objectStore('rec');
      keys.forEach(function (k) {
        var i = k.indexOf('\u0001'), c = k.slice(0, i), id = k.slice(i + 1), r = data[c] && data[c][id];
        if (r) st.put(r, k); else st.delete(k);
      });
      if (md || keys.length) tx.objectStore('meta').put(metaObj(), 'root');
      tx.onerror = tx.onabort = function () { problem(); };
    } catch (e) { problem(); }
  }
  var warned = false;
  function problem() {
    // keep the data safe in the old storage if the new one refuses a write
    mirror(true);
    if (!warned && global.console) { warned = true; console.error('IndexedDB write failed'); }
  }

  /** Safety copy in localStorage while it fits (about 5 MB). */
  function mirror(now) {
    clearTimeout(mirrorTimer);
    var run = function () {
      var js = JSON.stringify(data), ls = global.localStorage;
      // above 2 MB the copy is dropped: localStorage must keep room for the timers and the lock
      if (js.length > 2000000) { try { ls.removeItem(KEY); ls.setItem(KEY + '.stale', '1'); } catch (e) { /* ignore */ } return; }
      try { ls.setItem(KEY, js); ls.removeItem(KEY + '.stale'); }
      catch (e) { try { ls.removeItem(KEY); ls.setItem(KEY + '.stale', '1'); } catch (e2) { /* full */ } }
    };
    if (now) run(); else mirrorTimer = setTimeout(run, 2500);
  }

  function persist(coll, id) {
    data.savedAt = Date.now();
    if (backend === 'idb') {
      if (coll === 'settings') metaDirty = true;
      else if (id == null) dirtyAll[coll] = 1;
      else dirty[rkey(coll, id)] = 1;
      if (!flushTimer) flushTimer = setTimeout(flush, 120);
      mirror(false);
      return;
    }
    try {
      global.localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {
      if (global.alert) global.alert('Stockage plein : exporte une sauvegarde puis supprime des anciennes données.');
    }
  }

  function changed(coll, id) {
    persist(coll, id);
    listeners.forEach(function (fn) { try { fn(coll); } catch (e) { console.error(e); } });
  }

  /** Starts the database, then calls ready(). Migrates the old localStorage data once. */
  function boot(ready) {
    openIdb(function (db) {
      if (!db) { data = readLocal(); normalize(); backend = 'local'; return ready(); }
      idb = db;
      readIdb(function (stored) {
        if (stored) {
          // the safety copy is newer (the app was closed before IndexedDB finished writing): trust it
          var loc = global.localStorage.getItem(KEY + '.stale') ? null : readLocal();
          if (loc && (loc.savedAt || 0) > (stored.savedAt || 0)) {
            data = loc; normalize(); backend = 'idb';
            writeAllIdb(function (ok) { if (!ok) problem(); });
            return ready();
          }
          data = stored; normalize(); backend = 'idb'; return ready();
        }
        // first start of 2.0: copy the old data (kept as it was in localStorage, as a backup)
        var old = readLocal();
        data = old; normalize();
        if (old) data.migratedAt = Date.now();
        writeAllIdb(function (ok) {
          if (!ok) { backend = 'local'; return ready(); }
          // check the copy before trusting it
          readIdb(function (back) {
            var good = !!back && COLLECTIONS.every(function (c) { return Object.keys(back[c] || {}).length === Object.keys(data[c]).length; });
            backend = good ? 'idb' : 'local';
            if (good && old) { try { global.localStorage.setItem(KEY + '.premigration', '1'); } catch (e) { /* ignore */ } }
            ready();
          });
        });
      });
    });
    try { if (global.navigator && navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* ignore */ }
    var save = function () { if (flushTimer) flush(); };
    global.addEventListener('pagehide', save);
    global.document.addEventListener('visibilitychange', function () { if (global.document.visibilityState === 'hidden') save(); });
  }

  var DB = {
    uuid: uuid,

    all: function (coll) {
      var o = data[coll] || {};
      return Object.keys(o).map(function (k) { return o[k]; }).filter(function (r) { return !r.deleted; });
    },

    get: function (coll, id) {
      var r = (data[coll] || {})[id];
      return r && !r.deleted ? r : null;
    },

    put: function (coll, rec) {
      var now = Date.now();
      var old = rec.id ? data[coll][rec.id] : null;
      var r = Object.assign({}, old || {}, rec);
      if (!r.id) r.id = uuid();
      if (!r.createdAt) r.createdAt = now;
      r.updatedAt = now;
      r.deleted = false;
      r.device = data.deviceId;
      data[coll][r.id] = r;
      changed(coll, r.id);
      return r;
    },

    remove: function (coll, id) {
      var r = data[coll][id];
      if (!r) return;
      r.deleted = true;
      r.updatedAt = Date.now();
      changed(coll, id);
    },

    /** Delete for good: the content is erased, only an empty marker stays (needed later by the sync). */
    purge: function (coll, id) {
      var r = data[coll] && data[coll][id];
      if (!r) return;
      data[coll][id] = { id: id, createdAt: r.createdAt, updatedAt: Date.now(), deleted: true, purged: true, device: data.deviceId };
      changed(coll, id);
    },

    /** Deleted records (soft delete), for the trash. */
    deleted: function (coll) {
      var o = data[coll] || {};
      return Object.keys(o).map(function (k) { return o[k]; }).filter(function (r) { return r.deleted; });
    },

    localOnly: LOCAL_ONLY,
    settings: function () { return data.settings; },

    setSettings: function (patch) {
      data.settings = Object.assign(data.settings, patch);
      // only shared settings make this copy "newer" for the sync
      if (Object.keys(patch).some(function (k) { return DEVICE_KEYS.indexOf(k) < 0; })) data.settings.updatedAt = Date.now();
      changed('settings');
    },

    onChange: function (fn) { listeners.push(fn); },

    exportAll: function () {
      var out = clone(data);
      out.exportedAt = new Date().toISOString();
      out.app = 'Tsiaro';
      return out;
    },

    /** Merge another copy of the data (backup file or, later, the cloud). Last write wins. */
    merge: function (other) {
      if (!other || typeof other !== 'object') throw new Error('Fichier invalide');
      var added = 0, updated = 0;
      COLLECTIONS.forEach(function (c) {
        var src = other[c] || {};
        Object.keys(src).forEach(function (id) {
          var theirs = src[id];
          var mine = data[c][id];
          if (!mine) { data[c][id] = theirs; added++; }
          else if ((theirs.updatedAt || 0) > (mine.updatedAt || 0)) { data[c][id] = theirs; updated++; }
        });
      });
      if (other.settings && (other.settings.updatedAt || 0) > (data.settings.updatedAt || 0)) {
        data.settings = Object.assign(data.settings, other.settings);
      }
      changed('*');
      return { added: added, updated: updated };
    },

    /** 2.0 sync: what is sent to Google Drive (no medical data, no device-only settings). */
    syncPayload: function () {
      var out = { schema: data.schema || 1, app: 'Tsiaro', from: data.deviceId, sentAt: Date.now(), settings: {} };
      COLLECTIONS.forEach(function (c) { if (LOCAL_ONLY.indexOf(c) < 0) out[c] = data[c]; });
      Object.keys(data.settings).forEach(function (k) { if (DEVICE_KEYS.indexOf(k) < 0) out.settings[k] = data.settings[k]; });
      out.settings.updatedAt = data.settings.updatedAt || 0;
      return out;
    },

    /** 2.0 sync: merges the Drive copy into this device. Last write wins, record by record. */
    mergeSync: function (other) {
      if (!other || typeof other !== 'object' || other.app !== 'Tsiaro') throw new Error('bad sync file');
      var added = 0, updated = 0, touched = [];
      COLLECTIONS.forEach(function (c) {
        if (LOCAL_ONLY.indexOf(c) >= 0) return;
        var src = other[c] || {}, n = 0;
        Object.keys(src).forEach(function (id) {
          var theirs = src[id], mine = data[c][id];
          if (!theirs || typeof theirs !== 'object') return;
          if (!mine) { data[c][id] = theirs; added++; n++; }
          else if ((theirs.updatedAt || 0) > (mine.updatedAt || 0)) { data[c][id] = theirs; updated++; n++; }
        });
        if (n) touched.push(c);
      });
      var os = other.settings || {};
      if ((os.updatedAt || 0) > (data.settings.updatedAt || 0)) {
        Object.keys(os).forEach(function (k) { if (DEVICE_KEYS.indexOf(k) < 0) data.settings[k] = os[k]; });
        data.settings.updatedAt = os.updatedAt;
        normalize();
        touched.push('settings');
      }
      if (touched.length) changed('*');
      return { added: added, updated: updated, touched: touched };
    },

    /** time of the last local change (ms) */
    savedAt: function () { return data.savedAt || 0; },

    /** Permanently erases the given collections (the user asked to delete their data). */
    clear: function (colls) {
      // 2.0: shared data keeps an empty "deleted" marker so the sync deletes it on the other devices too
      var now = Date.now();
      colls.forEach(function (c) {
        if (!data[c]) return;
        if (LOCAL_ONLY.indexOf(c) >= 0) { data[c] = {}; return; }
        Object.keys(data[c]).forEach(function (id) {
          var r = data[c][id];
          data[c][id] = { id: id, createdAt: r.createdAt, updatedAt: now, deleted: true, purged: true, device: data.deviceId };
        });
      });
      changed('*');
    },

    /** Erases everything, settings included. */
    wipeAll: function () {
      global.localStorage.removeItem(KEY);
      global.localStorage.removeItem(KEY + '.stale');
      ['tsiaro.timer', 'tsiaro.chrono', 'tsiaro.rates', 'tsiaro.cd', 'tsiaro.sync.last'].forEach(function (k) { global.localStorage.removeItem(k); });
      data = blank();
      if (backend === 'idb') { dirtyAll['*'] = 1; flush(); }
    },

    stats: function () {
      var o = {};
      COLLECTIONS.forEach(function (c) { o[c] = DB.all(c).length; });
      o.bytes = JSON.stringify(data).length;
      o.backend = backend;
      return o;
    },

    /** 'idb' (IndexedDB) or 'local' (old localStorage fallback) */
    backend: function () { return backend; },
    /** writes pending changes now (app going to background) */
    flush: function () { if (flushTimer) flush(); },
    collections: COLLECTIONS
  };

  global.DB = DB;

  /* The app scripts need the data: they are loaded once the database is ready.
     Calls from Android that arrive before (a widget asking for a screen) are kept and replayed. */
  global.__tsiaroQueue = [];
  ['tsiaroOpen', 'tsiaroResume', 'tsiaroPause', 'tsiaroBack'].forEach(function (n) {
    global[n] = function () { global.__tsiaroQueue.push([n, Array.prototype.slice.call(arguments)]); return n === 'tsiaroBack' ? false : undefined; };
  });
  boot(function () {
    var list = (global.document.currentScript && global.document.currentScript.getAttribute('data-next')) || BOOT_NEXT;
    var files = list.split(',');
    (function next(i) {
      if (i >= files.length) {
        var q = global.__tsiaroQueue; global.__tsiaroQueue = [];
        q.forEach(function (c) { if (c[0] !== 'tsiaroBack' && typeof global[c[0]] === 'function') { try { global[c[0]].apply(null, c[1]); } catch (e) { console.error(e); } } });
        return;
      }
      var sc = global.document.createElement('script');
      sc.src = files[i];
      sc.onload = function () { next(i + 1); };
      sc.onerror = function () { next(i + 1); };
      global.document.body.appendChild(sc);
    })(0);
  });
})(window);
