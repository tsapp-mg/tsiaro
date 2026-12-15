/* Tsiaro: planner, tasks, money and focus. Offline. */
(function () {
  'use strict';

  var N = window.TsiaroNative || null; // Android bridge (absent in a normal browser)
  var VERSION = '2.0.6';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var view = $('#view');

  /* ---------- helpers ---------- */
  var ICONS = {"calendar": "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M8 3v4M16 3v4", "clock": "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 7v5l3 2", "alarm": "M12 5a8 8 0 1 0 0 16a8 8 0 1 0 0-16zM12 9v4l2.5 1.5M3 5l3-2.5M21 5l-3-2.5", "bell": "M6 9a6 6 0 0 1 12 0c0 6 2.5 8 2.5 8h-17S6 15 6 9M10.3 20.5a2 2 0 0 0 3.4 0", "belloff": "M6 9a6 6 0 0 1 12 0c0 6 2.5 8 2.5 8h-17S6 15 6 9M10.3 20.5a2 2 0 0 0 3.4 0M3 3l18 18", "book": "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5", "trash": "M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6", "download": "M12 3v12M7 10l5 5l5-5M5 21h14", "upload": "M12 21V9M7 14l5-5l5 5M5 3h14", "search": "M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14zM21 21l-5-5", "alert": "M12 3L2 20h20zM12 10v4M12 17h.01", "check": "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM8 12l3 3l5-6", "checksq": "M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM8 12l3 3l5-6", "file": "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5", "box": "M21 8l-9-5l-9 5v8l9 5l9-5zM3 8l9 5l9-5M12 13v8", "utensils": "M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10M17 3c-2.2 2-2.2 7 0 9v9", "pill": "M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7zM7 10l7 7", "spoon": "M12 3c-2.5 0-4 2.2-4 4.5S9.5 12 12 12s4-2.2 4-4.5S14.5 3 12 3zM12 12v9", "syringe": "M18 2l4 4M17 7l3-3M19 9L9 19l-4 1l1-4L16 6zM9 13l2 2M12 10l2 2", "drop": "M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z", "tube": "M9 3h6v3l2 3v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l2-3zM7 12h10", "wind": "M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7", "car": "M5 17h14v-5l-2-5H7l-2 5zM5 12h14M7.5 17v2M16.5 17v2M8 14.5h.01M16 14.5h.01", "home": "M3 11l9-7l9 7M5 10v10h14V10M10 20v-6h4v6", "users": "M9 11a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6", "usercheck": "M9 11a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 11l2 2l4-4", "briefcase": "M4 7h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18", "phone": "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2", "dumbbell": "M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12", "star": "M12 3l2.8 5.7l6.2.9l-4.5 4.4l1 6.2L12 17.3l-5.5 2.9l1-6.2L3 9.6l6.2-.9z", "receipt": "M6 2h12v20l-3-2l-3 2l-3-2l-3 2zM9 7h6M9 11h6M9 15h4", "bank": "M3 21h18M4 10h16M12 3l9 5H3zM6 10v8M10 10v8M14 10v8M18 10v8", "dot": "M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4z", "cash": "M3 6h18v12H3zM12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6zM6.5 9v.01M17.5 15v.01", "cart": "M3 4h2l2.4 11h11l2-8H6.3M9 20a1 1 0 1 0 0-.01M18 20a1 1 0 1 0 0-.01", "gift": "M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8S10.5 3 8 3a2.5 2.5 0 0 0 0 5M12 8s1.5-5 4-5a2.5 2.5 0 0 1 0 5", "wallet": "M4 6h15a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6zM3 6l12-3v3M16 12h4v4h-4a2 2 0 0 1 0-4z", "target": "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10zM12 11a1 1 0 1 0 0 2a1 1 0 1 0 0-2z", "chart": "M3 3v18h18M7 15l4-5l3 3l5-7", "grid": "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", "save": "M5 3h11l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM7 3v6h8V3M7 21v-7h10v7", "hourglass": "M6.5 3h11M6.5 21h11M8 3v3.2a4 4 0 0 0 1.6 3.2L12 12l2.4-2.6A4 4 0 0 0 16 6.2V3M8 21v-3.2a4 4 0 0 1 1.6-3.2L12 12l2.4 2.6A4 4 0 0 1 16 17.8V21", "stopwatch": "M12 6a7.5 7.5 0 1 0 0.01 0zM12 9.5v4l2.5 1.5M10 2.5h4M12 2.5v3.5M18.2 5.8l1.4-1.4", "edit": "M4 20h4L19 9l-4-4L4 16zM14 6l4 4", "flag": "M5 21V4M5 4h11l-2 4l2 4H5", "card": "M5 6h14a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5H5a2.5 2.5 0 0 1-2.5-2.5v-7A2.5 2.5 0 0 1 5 6zM2.5 10.5h19M6 15h4", "swap": "M7 4L3 8l4 4M3 8h14M17 12l4 4l-4 4M21 16H7", "gear": "M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6zM12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1", "layers": "M12 3l9 5l-9 5l-9-5zM3 13l9 5l9-5", "chev": "M6 9l6 6l6-6", "x": "M6 6l12 12M18 6L6 18", "pen": "M3 21l3.5-1L19 7.5a2.1 2.1 0 0 0-3-3L3.5 17zM14 6l4 4", "plus": "M12 5v14M5 12h14", "back": "M15 6l-6 6l6 6", "word": "M4 4h16v16H4zM7 8l2 8l3-6l3 6l2-8", "undo": "M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3", "redo": "M15 14l5-5l-5-5M20 9H9a5 5 0 0 0 0 10h3", "image": "M4 5h16v14H4zM4 15l5-5l4 4l3-3l4 4", "marker": "M9 15l-4 4h6l2-2M9 15l6-10l4 3l-6 10zM9 15l4 3", "highlighter": "M4 20h8M7 16l9-12l4 3l-9 12H7z", "eraser": "M7 20h12M4 15l9-9l6 6l-8 8H8z", "shapeline": "M5 19L19 5", "shaperect": "M5 5h14v14H5z", "shapecircle": "M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z", "shapetri": "M12 4.5L21 19.5H3z", "lasso": "M12 4c5 0 9 2.5 9 5.5S17 15 12 15S3 12.5 3 9.5S7 4 12 4zM6 13.5c-1 1.5-.5 3.5 1.5 4M7.5 17.5l-1 3", "copy": "M9 9h11v11H9zM5 15H4V4h11v1", "user": "M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM4 21v-1a7 7 0 0 1 14 0v1", "chat": "M4 20l1.4-4.2A8 8 0 1 1 8.6 19z", "sms": "M4 5h16v11H9l-5 4z", "type": "M5 6V4h14v2M12 4v16M9 20h6", "hand": "M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5a6 6 0 0 1-5-2.7L3 15a1.5 1.5 0 0 1 2.4-1.8L8 16", "note": "M5 3h10l4 4v14H5zM8 10h8M8 14h8M8 18h5", "columns": "M4 4h16v16H4zM13 4v16", "pin": "M12 16v6M8 3h8l-1 6l3 4H6l3-4z", "menu": "M4 6h16M4 12h16M4 18h16", "folder": "M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z", "list": "M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01", "expand": "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5", "lock": "M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zM8 11V8a4 4 0 0 1 8 0v3", "sync": "M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4", "cloud": "M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5z", "unlock": "M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zM8 11V8a4 4 0 0 1 7.8-1.2"};
  /** Inline vector icon (stroke, follows the text colour). */
  function ic(n, cls) { return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (ICONS[n] || ICONS.dot) + '"/></svg>'; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function today() { return iso(new Date()); }
  function addDays(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return iso(d); }
  function dow(s) { return parse(s).getDay(); } // 0 = Sunday
  function mondayOf(s) { var w = dow(s); return addDays(s, w === 0 ? -6 : 1 - w); }
  function monthKey(s) { return s.slice(0, 7); }
  function monthStart(mk) { return mk + '-01'; }
  function daysInMonth(mk) { var p = mk.split('-'); return new Date(+p[0], +p[1], 0).getDate(); }
  function addMonths(mk, n) { var p = mk.split('-'); var d = new Date(+p[0], +p[1] - 1 + n, 1); return iso(d).slice(0, 7); }
  function toMin(t) { if (!t) return null; var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function fromMin(m) { return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
  function nowHM() { var d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function cur() { return DB.settings().currency || 'Ar'; }
  var tr = I18N.tr, EN = I18N.lang === 'en';
  function decimals() { return cur() === 'Ar' ? 0 : 2; }
  function fmtN(n) {
    var d = decimals(), v = d ? Math.round((n || 0) * 100) / 100 : Math.round(n || 0);
    return v.toLocaleString(I18N.locale, { maximumFractionDigits: d }).replace(/\u202f|\u00a0/g, ' ');
  }
  /** Reads an amount typed by the user ("12 500", "12,50", "12.50"). */
  function parseAmt(v) {
    v = String(v || '').replace(/[\s\u202f\u00a0]/g, '');
    if (!decimals()) { var i = parseInt(v.replace(/\D/g, ''), 10); return isNaN(i) ? 0 : i; }
    v = EN ? v.replace(/,/g, '') : v.replace(/\./g, '').replace(',', '.');
    var f = parseFloat(v.replace(/[^\d.]/g, ''));
    return isNaN(f) ? 0 : Math.round(f * 100) / 100;
  }
  /** Live formatting of an amount field (only for whole Ariary amounts). */
  function fmtInput(el) {
    if (decimals()) return;
    var n = parseInt(el.value.replace(/\D/g, ''), 10);
    el.value = isNaN(n) ? '' : fmtN(n);
  }
  function money(n) { return fmtN(n) + ' ' + cur(); }
  function signed(n, type) { return (type === 'in' ? '+' : '−') + fmtN(n) + ' ' + cur(); }
  function h(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fr(s, o) { return I18N.date(parse(s), o); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  var DAY_LETTERS = I18N.dayLetters;
  var WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];

  var OUT_CATS = [
    { k: 'food', l: tr('Alimentation'), e: ic('utensils') }, { k: 'transport', l: tr('Transport'), e: ic('car') },
    { k: 'home', l: tr('Logement'), e: ic('home') }, { k: 'health', l: tr('Santé'), e: ic('pill') },
    { k: 'family', l: tr('Famille'), e: ic('users') }, { k: 'work', l: tr('Travail / Pro'), e: ic('briefcase') },
    { k: 'phone', l: tr('Crédit / Internet'), e: ic('phone') }, { k: 'sport', l: tr('Sport'), e: ic('dumbbell') },
    { k: 'fun', l: tr('Loisirs'), e: ic('star') }, { k: 'fees', l: tr('Frais'), e: ic('receipt') },
    { k: 'loan', l: tr('Remboursement de prêt'), e: ic('bank') }, { k: 'other', l: tr('Autre'), e: '•' }
  ];
  var IN_CATS = [
    { k: 'salary', l: tr('Salaire'), e: ic('cash') }, { k: 'sale', l: tr('Vente'), e: ic('cart') },
    { k: 'client', l: tr('Client / Projet'), e: ic('usercheck') }, { k: 'gift', l: tr('Cadeau / Aide'), e: ic('gift') },
    { k: 'other_in', l: tr('Autre'), e: '•' }
  ];
  function catOf(k) {
    var all = OUT_CATS.concat(IN_CATS);
    for (var i = 0; i < all.length; i++) if (all[i].k === k) return all[i];
    return { k: k, l: tr('Autre'), e: '•' };
  }
  var CURRENCIES = [['Ar', 'Ariary (Ar · MGA)'], ['€', 'Euro (€ · EUR)'], ['$', 'Dollar US ($ · USD)'], ['CA$', 'Dollar canadien (CA$ · CAD)']];
  var REMINDERS = [[null, 'Pas de rappel'], [0, "À l'heure"], [5, '5 min avant'], [10, '10 min avant'], [15, '15 min avant'], [30, '30 min avant'], [60, '1 h avant']];

  /* ---------- state ---------- */
  var HINTS = true;
  var S = {
    tab: 'day', date: today(), calMonth: monthKey(today()), calSel: today(),
    moneyMode: 'week', weekStart: mondayOf(today()), month: monthKey(today()),
    focusMode: 'pomo', rmode: 'routines', sheets: [], scrolled: null, whatIfCat: 'food', whatIfPct: 20
  };

  /* ---------- data queries ---------- */
  function tasksOn(d) { return DB.all('tasks').filter(function (t) { return t.date === d; }); }
  function routinesOn(d) {
    var w = dow(d);
    return DB.all('routines').filter(function (r) { return r.active !== false && (r.days || []).indexOf(w) >= 0; });
  }
  function routineDone(rid, d) { var c = DB.get('routineChecks', rid + '_' + d); return !!(c && c.done); }
  // balance corrections ("adjust") change account balances but are not real income or spending
  function txBetween(a, b) { return DB.all('transactions').filter(function (t) { return !t.adjust && t.date >= a && t.date <= b; }); }
  function txOn(d) { return txBetween(d, d); }
  function txOfTask(id) { return DB.all('transactions').filter(function (t) { return t.taskId === id && !t.adjust; }); }
  function sums(list) {
    var o = { in: 0, out: 0 };
    list.forEach(function (t) { o[t.type === 'in' ? 'in' : 'out'] += +t.amount || 0; });
    o.bal = o.in - o.out;
    return o;
  }
  function byStart(a, b) { return (toMin(a.start) || 0) - (toMin(b.start) || 0); }

  /* ---------- UI primitives ---------- */
  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'toast';
    t.textContent = tr(msg);
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2600);
  }

  function openSheet(html, mount) {
    var bd = document.createElement('div');
    bd.className = 'backdrop';
    var sh = document.createElement('div');
    sh.className = 'sheet';
    sh.innerHTML = '<div class="grab"></div>' + html;
    document.body.appendChild(bd);
    document.body.appendChild(sh);
    bd.addEventListener('click', closeSheet);
    S.sheets.push({ bd: bd, sh: sh });
    if (mount) mount(sh);
    return sh;
  }
  function closeSheet() {
    var s = S.sheets.pop();
    if (!s) return;
    if (s.onClose) { try { s.onClose(); } catch (e) { console.error(e); } }
    s.bd.remove();
    s.sh.remove();
  }
  function closeAllSheets() { while (S.sheets.length) closeSheet(); }

  function SLOT() { return DB.settings().slotMin === 30 ? 30 : 15; }
  function timeOptions(sel, from, to) {
    var o = '', step = SLOT();
    for (var m = from; m <= to; m += step) {
      var v = m === 1440 ? '24:00' : fromMin(m);
      o += '<option value="' + v + '"' + (v === sel ? ' selected' : '') + '>' + v + '</option>';
    }
    if (sel && toMin(sel) % step !== 0) o = '<option value="' + sel + '" selected>' + sel + '</option>' + o;
    return o;
  }
  function reminderOptions(sel) {
    return REMINDERS.map(function (r) {
      var v = r[0] === null ? '' : String(r[0]);
      var s = (sel === null || sel === undefined ? '' : String(sel)) === v;
      return '<option value="' + v + '"' + (s ? ' selected' : '') + '>' + r[1] + '</option>';
    }).join('');
  }
  function readRem(v) { return v === '' ? null : +v; }

  /* ---------- header + tabs ---------- */
  function header() {
    var st = DB.settings();
    var titles = { day: 'Agenda', calendar: 'Agenda', money: 'Portefeuille', focus: 'Focus', routines: 'Agenda', notes: 'Notes' };
    $('#title').textContent = tr(titles[S.tab]);
    var navTab = AGENDA[S.tab] ? 'day' : S.tab;
    // the round logo is replaced by the icon of the open tab
    var tb = document.querySelector('#tabs button[data-tab="' + navTab + '"] svg'), ti = $('#tabic');
    if (tb && ti) ti.innerHTML = tb.outerHTML;
    var hr = new Date().getHours();
    var hello = hr < 12 ? 'Bonjour' : hr < 18 ? 'Bon après-midi' : 'Bonsoir';
    $('#subtitle').textContent = (st.name ? hello + ' ' + st.name + ' · ' : '') + cap(fr(today(), { weekday: 'long', day: 'numeric', month: 'long' }));
    Array.prototype.forEach.call(document.querySelectorAll('#tabs button'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-tab') === navTab);
    });
    $('#fab').classList.toggle('hidden', S.tab === 'focus');
  }

  function setTab(t) {
    closePop();
    S.tab = t;
    view.scrollTop = 0;
    if (t === 'day') S.scrolled = null;
    render();
  }

  /* 1.6.8: Jour, Calendrier, Routines and health reminders are one "Agenda" tab with a switch at the top */
  var AGENDA = { day: 1, calendar: 1, routines: 1 };
  function agendaKey() { return S.tab === 'routines' ? (S.rmode === 'meds' ? 'meds' : 'routines') : S.tab; }
  function agendaSeg() {
    var k = agendaKey();
    return '<div class="seg aseg">' + [['day', 'Jour'], ['calendar', 'Mois'], ['routines', 'Routines'], ['meds', 'Santé']].map(function (x) {
      return '<button data-action="aview" data-m="' + x[0] + '" class="' + (k === x[0] ? 'on' : '') + '">' + tr(x[1]) + '</button>'; }).join('') + '</div>';
  }
  function render() {
    header();
    var fn = { day: renderDay, calendar: renderCalendar, money: renderMoney, focus: renderFocus, routines: renderRoutines, notes: renderNotes }[S.tab];
    view.innerHTML = (AGENDA[S.tab] ? agendaSeg() : '') + fn();
    if (S.tab === 'notes') bindNotes();
    var fb = document.getElementById('fabn'); if (fb) fb.classList.toggle('hidden', S.tab === 'notes' || S.tab === 'money');
    if (S.tab === 'day') afterDay();
    if (S.tab === 'focus') tickFocus();
  }

  /* ---------- DAY ---------- */
  function dayItems(d) {
    var items = [];
    tasksOn(d).forEach(function (t) {
      var sub = t.subtasks || [];
      var txs = txOfTask(t.id), s = sums(txs);
      var meta = [];
      if (t.start) meta.push(t.start + (t.end ? '–' + t.end : ''));
      if (sub.length) meta.push(ic('checksq') + ' ' + sub.filter(function (x) { return x.done; }).length + '/' + sub.length);
      if (s.out) meta.push('−' + fmtN(s.out));
      if (s.in) meta.push('+' + fmtN(s.in));
      items.push({ kind: 'task', id: t.id, title: t.title, start: t.start, end: t.end, done: !!t.done, p: t.priority || 1, meta: meta.join(' · ') });
    });
    routinesOn(d).forEach(function (r) {
      items.push({ kind: 'routine', id: r.id, title: r.title, start: r.start, end: r.end, done: routineDone(r.id, d), p: 0, meta: '↻ ' + r.start + (r.end ? '–' + r.end : '') });
    });
    medsOn(d).forEach(function (m) {
      (m.times || []).forEach(function (tm) {
        var st = medStatus(m.id, d, tm);
        items.push({ kind: 'med', id: m.id + '|' + tm, title: m.name, start: tm, end: null, done: st === 'taken', skipped: st === 'skipped', p: 0, meta: [tm, h(medSub(m))].filter(Boolean).join(' · ') });
      });
    });
    return items;
  }

  function weekStrip(sel) {
    var mon = mondayOf(sel), t = today(), o = '<div class="week">';
    for (var i = 0; i < 7; i++) {
      var d = addDays(mon, i);
      var has = tasksOn(d).length > 0;
      o += '<button data-action="pickday" data-d="' + d + '" class="' + (d === sel ? 'on ' : '') + (d === t ? 'today' : '') + '">' +
        cap(fr(d, { weekday: 'short' }).replace('.', '')) + '<b>' + parse(d).getDate() + '</b>' + (has ? '<i class="dot"></i>' : '') + '</button>';
    }
    return o + '</div>';
  }

  function renderDay() {
    var d = S.date, st = DB.settings();
    var items = dayItems(d);
    var timed = items.filter(function (i) { return i.start; }).sort(byStart);
    var untimed = items.filter(function (i) { return !i.start; });
    var done = items.filter(function (i) { return i.done; }).length;
    var money_ = sums(txOn(d));
    var rel = d === today() ? "Aujourd'hui" : d === addDays(today(), 1) ? 'Demain' : d === addDays(today(), -1) ? 'Hier' : '';

    var o = '<div class="datenav"><button class="round" data-action="dayprev">‹</button>' +
      '<div class="title" data-action="daytoday">' + cap(fr(d, { weekday: 'long', day: 'numeric', month: 'long' })) +
      '<small>' + (rel || 'Revenir à aujourd’hui') + '</small></div>' +
      '<button class="round" data-action="daynext">›</button></div>';
    o += weekStrip(d);

    o += '<div class="card yellow"><div class="grid3">' +
      '<div class="stat"><div class="lbl">Fait</div><div class="val">' + done + ' / ' + items.length + '</div></div>' +
      '<div class="stat" data-action="money-day"><div class="lbl">Dépensé</div><div class="val">' + fmtN(money_.out) + '</div></div>' +
      '<div class="stat" data-action="money-day"><div class="lbl">Reçu</div><div class="val">' + fmtN(money_.in) + '</div></div>' +
      '</div>' + (items.length ? '<div class="progress" style="margin-top:12px"><i style="width:' + Math.round(done * 100 / items.length) + '%"></i></div>' : '') + '</div>';

    o += lowStockBanner();
    if (untimed.length) {
      o += '<div class="section-title"><h2>Sans heure</h2></div><div class="card">';
      untimed.forEach(function (i) {
        o += '<div class="list-item"' + (i.kind === 'task' || i.kind === 'routine' ? lpAttr(i.kind, i.id) : '') + '><button class="check ' + (i.done ? 'on' : '') + '" style="color:var(--y1)" data-action="toggle" data-kind="' + i.kind + '" data-id="' + i.id + '"></button>' +
          '<div class="grow"><div class="t"' + (i.done ? ' style="text-decoration:line-through;opacity:.5"' : '') + '>' + h(i.title) + noteBadge(i.kind, i.id) + '</div><div class="small muted">' + i.meta + '</div></div>' + arrowBtn(i.kind, i.id, d) + '</div>';
      });
      o += '</div>';
    }

    var dayMoney = txOn(d).filter(function (t) { return !t.taskId; });
    if (dayMoney.length) {
      o += '<div class="section-title"><h2>Portefeuille du jour</h2><button class="link" data-action="tx-new">+ Ajouter</button></div><div class="card">';
      dayMoney.sort(function (a, b) { return (a.time || '').localeCompare(b.time || ''); }).forEach(function (t) { o += txRow(t); });
      o += '</div>';
    }

    // timeline range
    var startH = st.dayStart, endH = st.dayEnd + 1;
    timed.forEach(function (i) {
      startH = Math.min(startH, Math.floor(toMin(i.start) / 60));
      endH = Math.max(endH, Math.ceil((toMin(i.end) || toMin(i.start) + 30) / 60));
    });
    endH = Math.min(endH, 24);
    S.range = [startH * 60, endH * 60];

    var step = SLOT(), sh = slotH();
    o += '<div class="section-title"><h2>' + tr('Planning · créneaux de ' + step + ' min') + '</h2></div><div class="timeline" id="timeline">';
    for (var m = startH * 60; m < endH * 60; m += step) {
      var full = m % 60 === 0;
      o += '<div class="slot' + (full ? ' hour' : '') + (step === 15 ? ' q' : '') + '" style="height:' + sh + 'px" data-action="slot" data-t="' + fromMin(m) + '"><span class="lbl' + (full ? '' : ' half') + '">' + fromMin(m) + '</span></div>';
    }
    o += layoutItems(timed, startH * 60);
    if (d === today()) {
      var nm = new Date().getHours() * 60 + new Date().getMinutes();
      if (nm >= startH * 60 && nm <= endH * 60) o += '<div class="now-line" id="nowline" style="top:' + ((nm - startH * 60) / step * sh) + 'px"></div>';
    }
    o += '</div>';
    if (!items.length) o += '<div class="empty">Touche un créneau pour ajouter une tâche, ou le bouton <b style="color:var(--y1)">+</b>.</div>';
    return o;
  }

  function slotH() {
    var v = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--slot'), 10) || 46;
    return SLOT() === 15 ? Math.round(v * 0.62) : v;
  }

  function layoutItems(items, base) {
    var H = slotH(), o = '', step = SLOT();
    var ev = items.map(function (i) {
      var s = toMin(i.start), e = toMin(i.end);
      if (e === null || e <= s) e = s + step;
      return { i: i, s: s, e: Math.max(e, s + step) };
    });
    // clusters of overlapping items share the width
    var clusters = [], curC = null, curEnd = -1;
    ev.forEach(function (x) {
      if (!curC || x.s >= curEnd) { curC = []; clusters.push(curC); curEnd = x.e; }
      curC.push(x); curEnd = Math.max(curEnd, x.e);
    });
    clusters.forEach(function (c) {
      var cols = [];
      c.forEach(function (x) {
        for (var k = 0; k < cols.length; k++) if (cols[k] <= x.s) break;
        cols[k] = x.e; x.col = k;
      });
      var n = cols.length;
      c.forEach(function (x) {
        var i = x.i;
        var top = (x.s - base) / step * H + 2, ht = (x.e - x.s) / step * H - 4;
        // a 48px gutter on the right stays free so the user can still tap the slot to add a task
        var style = 'top:' + top + 'px;height:' + ht + 'px;left:calc(8px + (100% - 64px) * ' + (x.col / n) + ');width:calc((100% - 64px) / ' + n + ' - 4px);right:auto';
        var compact = ht < 40, tiny = ht < 30;
        o += '<div class="item ' + i.kind + (i.done ? ' done' : '') + (i.skipped ? ' skipped' : '') + (i.kind === 'task' ? ' p' + i.p : '') + '" style="' + style + (compact ? ';padding:' + (tiny ? '1px' : '4px') + ' 4px 1px 10px;align-items:center' : '') + '"' + (i.kind === 'task' || i.kind === 'routine' ? lpAttr(i.kind, i.id) : '') + '>' +
          '<button class="check ' + (i.done ? 'on' : '') + '" data-action="toggle" data-kind="' + i.kind + '" data-id="' + i.id + '"' + (compact ? ' style="width:' + (tiny ? 18 : 22) + 'px;height:' + (tiny ? 18 : 22) + 'px"' : '') + '></button>' +
          '<div class="body"><div class="t">' + h(i.title) + noteBadge(i.kind, i.id) + '</div>' + (tiny || (compact && n > 1) ? '' : '<div class="m">' + i.meta + '</div>') + '</div>' + arrowBtn(i.kind, i.id, S.date, tiny ? 'tiny' : '') + '</div>';
      });
    });
    return o;
  }

  function afterDay() {
    if (S.scrolled === S.date) return;
    S.scrolled = S.date;
    var tl = $('#timeline');
    if (!tl) return;
    var target;
    var nl = $('#nowline');
    if (nl) target = nl.offsetTop;
    else {
      var first = tl.querySelector('.item');
      target = first ? first.offsetTop : (8 * 60 - S.range[0]) / SLOT() * slotH();
    }
    view.scrollTop = Math.max(0, tl.offsetTop + target - 140);
  }

  function toggleItem(kind, id, date) {
    date = date || S.date;
    if (kind === 'med') {
      var mp = id.split('|');
      setMedStatus(mp[0], date, mp[1], 'taken');
      if (N) N.vibrate(30);
      return;
    }
    if (kind === 'task') {
      var t = DB.get('tasks', id);
      if (t) DB.put('tasks', { id: id, done: !t.done });
    } else {
      DB.put('routineChecks', { id: id + '_' + S.date, routineId: id, date: S.date, done: !routineDone(id, S.date) });
    }
    if (N) N.vibrate(30);
  }

  /* ---------- TASK editor ---------- */
  function openTask(id, preset) {
    var st = DB.settings();
    var t = id ? clone(DB.get('tasks', id)) : Object.assign({
      title: '', date: S.date, start: '08:00', end: '08:30', priority: 1,
      reminder: st.defaultReminder, subtasks: [], notes: '', done: false
    }, preset || {});
    var timed = !!t.start;

    var html = '<h2>' + (id ? 'Modifier la tâche' : 'Nouvelle tâche') + '</h2>' +
      '<div class="field"><input class="input" id="f-title" placeholder="Ex. Marché de légumes" value="' + h(t.title) + '" maxlength="120"></div>' +
      '<div class="grid2"><div class="field"><label>Date</label><input class="input" type="date" id="f-date" value="' + t.date + '"></div>' +
      '<div class="field"><label>Horaire</label><button class="chip ' + (timed ? 'on' : '') + '" id="f-timed" style="height:50px;width:100%">' + (timed ? 'Avec heure' : 'Sans heure') + '</button></div></div>' +
      '<div class="grid2" id="f-times"' + (timed ? '' : ' style="display:none"') + '>' +
      '<div class="field"><label>Début</label><select class="input" id="f-start">' + timeOptions(t.start || '08:00', 0, 1410) + '</select></div>' +
      '<div class="field"><label>Fin</label><select class="input" id="f-end">' + timeOptions(t.end || '08:30', 30, 1440) + '</select></div></div>' +
      '<div class="field"><label>Rappel (alarme)</label><select class="input" id="f-rem">' + reminderOptions(t.reminder) + '</select></div>' +
      '<div class="field"><label>Priorité</label><div class="chips" id="f-prio">' +
      [[1, 'Normale'], [2, 'Haute'], [3, 'Urgente']].map(function (p) { return '<button class="chip ' + ((t.priority || 1) === p[0] ? 'on' : '') + '" data-p="' + p[0] + '">' + p[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="field"><label>Sous-tâches / liste</label><div id="f-subs"></div>' +
      '<div class="row" style="margin-top:8px"><input class="input" id="f-subnew" placeholder="Ajouter (ex. tomates, riz…)" style="flex:1"><button class="btn primary sm" id="f-subadd" style="height:50px">Ajouter</button></div></div>' +
      '<div class="field"><label>Argent lié à cette tâche</label><div id="f-money"></div>' +
      '<div class="row" style="margin-top:8px"><button class="btn dark sm" id="f-out">− Dépense</button><button class="btn dark sm" id="f-in">+ Entrée</button></div></div>' +
      '<div class="field"><label>Notes</label><textarea class="input" id="f-notes" placeholder="Détails…">' + h(t.notes) + '</textarea></div>' +
      '<div class="actions">' + (id ? '<button class="btn danger" id="f-del">Supprimer</button>' : '') + '<button class="btn primary" id="f-save">Enregistrer</button></div>';

    openSheet(html, function (sh) {
      var g = function (s) { return sh.querySelector(s); };

      function drawSubs() {
        g('#f-subs').innerHTML = (t.subtasks || []).map(function (s, k) {
          return '<div class="sub-row ' + (s.done ? 'done' : '') + '"><button class="check ' + (s.done ? 'on' : '') + '" data-k="' + k + '" data-sa="subtoggle"></button>' +
            '<div class="txt">' + h(s.text) + '</div><button class="x" data-k="' + k + '" data-sa="subdel">×</button></div>';
        }).join('') || '<div class="small muted" style="padding:4px">Aucune sous-tâche.</div>';
      }
      function drawMoney() {
        if (!t.id) { g('#f-money').innerHTML = '<div class="small muted" style="padding:4px">Ex. l’argent dépensé au marché.</div>'; return; }
        var txs = txOfTask(t.id), s = sums(txs);
        g('#f-money').innerHTML = txs.length ? '<div class="card" style="margin:0;padding:6px 12px">' + txs.map(txRow).join('') +
          '<div class="row between small" style="padding:8px 4px 4px"><span class="muted">Total</span><b>' + (s.in ? '<span class="in">+' + fmtN(s.in) + '</span> ' : '') + (s.out ? '<span class="out">−' + fmtN(s.out) + '</span>' : '') + '</b></div></div>'
          : '<div class="small muted" style="padding:4px">Rien pour l’instant.</div>';
      }
      function collect() {
        t.title = g('#f-title').value.trim();
        t.date = g('#f-date').value || S.date;
        if (timed) {
          t.start = g('#f-start').value;
          t.end = g('#f-end').value;
          if (toMin(t.end) <= toMin(t.start)) t.end = fromMin(Math.min(toMin(t.start) + 30, 1440)).replace('24:00', '23:59');
        } else { t.start = null; t.end = null; }
        t.reminder = readRem(g('#f-rem').value);
        t.notes = g('#f-notes').value;
      }
      function persist(silent) {
        collect();
        if (!t.title) { if (!silent) { toast('Donne un titre à la tâche'); g('#f-title').focus(); } return false; }
        var saved = DB.put('tasks', t);
        t.id = saved.id;
        return true;
      }
      function addSub() {
        var v = g('#f-subnew').value.trim();
        if (!v) return;
        v.split(/[\n,;]+/).forEach(function (x) { x = x.trim(); if (x) t.subtasks.push({ id: DB.uuid(), text: x, done: false }); });
        g('#f-subnew').value = '';
        drawSubs();
        if (t.id) persist(true);
        g('#f-subnew').focus();
      }

      drawSubs(); drawMoney();
      if (!id) setTimeout(function () { g('#f-title').focus(); }, 250);

      g('#f-timed').onclick = function () {
        timed = !timed;
        this.classList.toggle('on', timed);
        this.textContent = timed ? 'Avec heure' : 'Sans heure';
        g('#f-times').style.display = timed ? '' : 'none';
      };
      g('#f-start').onchange = function () {
        var s = toMin(this.value), e = toMin(g('#f-end').value);
        if (e <= s) g('#f-end').value = fromMin(Math.min(s + 30, 1440)) === '24:00' ? '24:00' : fromMin(s + 30);
      };
      g('#f-prio').onclick = function (e) {
        var b = e.target.closest('[data-p]'); if (!b) return;
        t.priority = +b.getAttribute('data-p');
        Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('on', c === b); });
      };
      g('#f-subadd').onclick = addSub;
      g('#f-subnew').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); addSub(); } };
      g('#f-subs').onclick = function (e) {
        var b = e.target.closest('[data-sa]'); if (!b) return;
        var k = +b.getAttribute('data-k');
        if (b.getAttribute('data-sa') === 'subtoggle') t.subtasks[k].done = !t.subtasks[k].done;
        else t.subtasks.splice(k, 1);
        drawSubs();
        if (t.id) persist(true);
      };
      g('#f-money').onclick = function (e) {
        var r = e.target.closest('[data-action="tx-open"]'); if (!r) return;
        e.stopPropagation();
        openTx(r.getAttribute('data-id'), null, drawMoney);
      };
      function moneyFor(type) {
        if (!persist(false)) return;
        openTx(null, { type: type, taskId: t.id, date: t.date, label: t.title }, drawMoney);
      }
      g('#f-out').onclick = function () { moneyFor('out'); };
      g('#f-in').onclick = function () { moneyFor('in'); };
      g('#f-save').onclick = function () { if (persist(false)) { closeSheet(); toast('Tâche enregistrée'); } };
      if (id) g('#f-del').onclick = function () {
        if (!confirm(tr('Supprimer cette tâche ?'))) return;
        DB.remove('tasks', id);
        txOfTask(id).forEach(function (x) { DB.put('transactions', { id: x.id, taskId: null }); });
        closeSheet();
      };
    });
  }

  /* ---------- MONEY entry ---------- */
  function txRow(t) {
    var c = catOf(t.cat);
    return '<div class="list-item" data-action="tx-open" data-id="' + t.id + '"><div class="badge">' + c.e + '</div>' +
      '<div class="grow"><div class="t">' + h(t.label || c.l) + noteBadge('tx', t.id) + (t.parts && t.parts.length > 1 ? ' <span class="pill sm">' + ic('layers') + ' ×' + t.parts.length + '</span>' : '') + '</div><div class="small muted">' + h([c.l, t.time, accName(t.account), t.contact && (t.contact.name || t.contact.phone) ? (t.type === 'in' ? '← ' : '→ ') + (t.contact.name || t.contact.phone) : ''].filter(Boolean).join(' · ')) + '</div></div>' +
      '<div class="amount ' + (t.type === 'in' ? 'in' : 'out') + '">' + signed(t.amount, t.type) + '</div>' + arrowBtn('tx', t.id) + '</div>';
  }

  function openTx(id, preset, onDone) {
    var t = id ? clone(DB.get('transactions', id)) : Object.assign({
      type: 'out', amount: '', cat: null, label: '', date: S.date, time: nowHM(), taskId: null
    }, preset || {});
    if (!t.cat) t.cat = t.type === 'in' ? 'salary' : 'food';
    if (!id && t.account === undefined) {
      var la = DB.settings().lastAccount;
      t.account = la && DB.get('accounts', la) && !DB.get('accounts', la).deleted ? la : ((accounts().filter(function (a) { return a.kind === 'cash'; })[0] || {}).id || '');
    }

    var html = (id ? '<div class="row between" style="align-items:center"><h2 style="margin:0">' + tr('Modifier') + '</h2><button class="btn danger sm" id="x-del2">' + ic('trash') + ' ' + tr('Supprimer') + '</button></div><div style="height:12px"></div>'
        : '<h2>' + (t.type === 'in' ? 'Nouvelle entrée' : 'Nouvelle dépense') + '</h2>') +
      '<div class="seg" id="x-type"><button data-t="out" class="' + (t.type !== 'in' ? 'on' : '') + '">Dépense</button><button data-t="in" class="' + (t.type === 'in' ? 'on' : '') + '">Entrée d’argent</button></div>' +
      '<div class="field"><input class="input amount-in" id="x-amount" inputmode="' + (decimals() ? 'decimal' : 'numeric') + '" placeholder="0 ' + cur() + '" value="' + (t.amount ? fmtN(t.amount) : '') + '"></div>' +
      (id ? '<div class="card cumul" id="x-cumul"></div>' : '') +
      '<div class="field"><label>Catégorie</label><div class="chips" id="x-cats"></div></div>' +
      (accounts().length ? '<div class="field"><label>' + tr('Compte') + '</label><div class="chips" id="x-acc"></div></div>' : '') +
      '<div class="field"><label>Libellé</label><input class="input" id="x-label" placeholder="Ex. légumes, taxi…" value="' + h(t.label) + '" maxlength="80"></div>' +
      contactFieldHtml() +
      '<div class="grid2"><div class="field"><label>Date</label><input class="input" type="date" id="x-date" value="' + t.date + '"></div>' +
      '<div class="field"><label>Heure</label><input class="input" type="time" id="x-time" value="' + (t.time || '') + '"></div></div>' +
      '<div class="field"><label>Lier à une tâche (facultatif)</label><select class="input" id="x-task"></select><div class="small muted" id="x-taskhint" style="margin-top:6px">' + tr('Le montant s’affiche alors dans la tâche (ex. ciment pour « Chantier »). On ne voit que les tâches du jour choisi.') + '</div></div>' +
      '<div class="actions">' + (id ? '<button class="btn danger" id="x-del">Supprimer</button>' : '') + '<button class="btn primary" id="x-save">Enregistrer</button></div>';

    openSheet(html, function (sh) {
      var g = function (s) { return sh.querySelector(s); };
      function drawCats() {
        var cats = t.type === 'in' ? IN_CATS : OUT_CATS;
        if (!cats.some(function (c) { return c.k === t.cat; })) t.cat = cats[0].k;
        g('#x-cats').innerHTML = cats.map(function (c) {
          return '<button class="chip ' + (c.k === t.cat ? 'on' : '') + '" data-c="' + c.k + '">' + c.e + ' ' + c.l + '</button>';
        }).join('');
      }
      function drawTasks() {
        var d = g('#x-date').value || t.date;
        var list = tasksOn(d);
        var opts = '<option value="">' + tr(list.length ? 'Aucune tâche' : 'Aucune tâche ce jour-là') + '</option>' + list.sort(byStart).map(function (k) {
          return '<option value="' + k.id + '"' + (k.id === t.taskId ? ' selected' : '') + '>' + (k.start ? k.start + ' · ' : '') + h(k.title) + '</option>';
        }).join('');
        g('#x-task').innerHTML = opts;
      }
      function drawAcc() {
        var box = g('#x-acc'); if (!box) return;
        if (!t.account || !DB.get('accounts', t.account) || DB.get('accounts', t.account).deleted) t.account = cashAccount().id;
        box.innerHTML = accounts().map(function (a) {
          return '<button class="chip ' + (t.account === a.id ? 'on' : '') + '" data-a="' + a.id + '">' + accIcon(a) + ' ' + h(a.name) + '</button>';
        }).join('');
        box.onclick = function (e) { var b = e.target.closest('[data-a]'); if (!b) return; t.account = b.getAttribute('data-a'); drawAcc(); };
      }
      /* 1.4.3 "cumul": one line that grows (5 000 + 3 000 + 2 000 = 10 000) instead of many small lines. */
      function drawCumul() {
        var box = g('#x-cumul'); if (!box) return;
        var parts = t.parts && t.parts.length ? t.parts : null;
        box.innerHTML = '<div class="row between"><b>' + ic('layers') + ' ' + tr('Cumul') + '</b>' + (parts ? '<span class="small muted">' + parts.length + ' ' + tr('ajouts') + '</span>' : '') + '</div>' +
          (parts ? '<div class="small muted cumul-parts">' + parts.map(function (p) { return fmtN(p.a) + ' <span style="opacity:.7">(' + fr(p.d, { day: 'numeric', month: 'short' }) + ')</span>'; }).join(' + ') + '</div>' : '') +
          '<div class="row" style="gap:8px;margin-top:8px"><input class="input" id="x-add" inputmode="' + (decimals() ? 'decimal' : 'numeric') + '" placeholder="' + tr('Montant') + '" style="flex:1">' +
          '<button class="btn primary sm" id="x-addbtn">+ ' + tr('Ajouter au cumul') + '</button></div>';
        g('#x-add').oninput = function () { fmtInput(this); };
        g('#x-addbtn').onclick = function () {
          var add = parseAmt(g('#x-add').value);
          if (!add) { toast('Indique un montant'); g('#x-add').focus(); return; }
          var cur0 = parseAmt(g('#x-amount').value) || 0;
          if (!t.parts || !t.parts.length) t.parts = [{ a: cur0, d: t.date }];
          t.parts.push({ a: add, d: today() });
          g('#x-amount').value = fmtN(cur0 + add);
          drawCumul();
          toast(tr('Ajouté. Total') + ' : ' + fmtN(cur0 + add) + ' — ' + tr('touche Enregistrer'));
        };
      }
      drawCats(); drawTasks(); drawAcc(); drawCumul();
      mountContactField(g('.ctbox'), function () { return t.contact; }, function (c) { t.contact = c; }, {
        label: function () { return t.type === 'in' ? 'Remercier' : 'Demander'; },
        text: function () { return txMessage(Object.assign({}, t, { amount: parseAmt(g('#x-amount').value) || t.amount, label: g('#x-label').value.trim(), date: g('#x-date').value || t.date })); }
      });
      if (!id) setTimeout(function () { g('#x-amount').focus(); }, 250);

      g('#x-type').onclick = function (e) {
        var b = e.target.closest('[data-t]'); if (!b) return;
        t.type = b.getAttribute('data-t');
        Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('on', c === b); });
        drawCats();
      };
      g('#x-cats').onclick = function (e) {
        var b = e.target.closest('[data-c]'); if (!b) return;
        t.cat = b.getAttribute('data-c');
        drawCats();
      };
      g('#x-amount').oninput = function () { fmtInput(this); };
      g('#x-date').onchange = drawTasks;
      g('#x-save').onclick = function () {
        var n = parseAmt(g('#x-amount').value);
        if (!n) { toast('Indique un montant'); g('#x-amount').focus(); return; }
        t.amount = n;
        t.label = g('#x-label').value.trim();
        t.date = g('#x-date').value || S.date;
        t.time = g('#x-time').value;
        t.taskId = g('#x-task').value || null;
        if (!t.contact) t.contact = null;
        if (t.account) DB.setSettings({ lastAccount: t.account });
        DB.put('transactions', t);
        closeSheet();
        toast(t.type === 'in' ? 'Entrée enregistrée' : 'Dépense enregistrée');
        if (onDone) onDone();
      };
      if (id) g('#x-del2').onclick = function () { g('#x-del').onclick(); };
      if (id) g('#x-del').onclick = function () {
        if (!confirm(tr('Supprimer cette opération ?'))) return;
        DB.remove('transactions', id);
        closeSheet();
        if (onDone) onDone();
      };
    });
  }

  /* ---------- CALENDAR ---------- */
  function renderCalendar() {
    var mk = S.calMonth, first = monthStart(mk), n = daysInMonth(mk), t = today();
    var start = mondayOf(first);
    var o = '<div class="datenav"><button class="round" data-action="calprev">‹</button><div class="title">' +
      cap(I18N.date(parse(first), { month: 'long', year: 'numeric' })) + '</div><button class="round" data-action="calnext">›</button></div>';
    o += '<div class="card"><div class="cal">' + WEEK_ORDER.map(function (w) { return '<div class="h">' + DAY_LETTERS[w] + '</div>'; }).join('');
    var last = mk + '-' + pad(n), d = start;
    var txs = txBetween(start, addDays(last, 7));
    while (d <= last || dow(d) !== 1) {
      var cnt = tasksOn(d).length;
      var spent = 0;
      txs.forEach(function (x) { if (x.date === d && x.type !== 'in') spent += +x.amount; });
      var dots = '';
      for (var i = 0; i < Math.min(cnt, 4); i++) dots += '<i></i>';
      o += '<button data-action="calpick" data-d="' + d + '" class="' + (monthKey(d) !== mk ? 'other ' : '') + (d === t ? 'today ' : '') + (d === S.calSel ? 'on' : '') + '">' +
        '<b>' + parse(d).getDate() + '</b><span class="dots">' + dots + '</span>' + (spent ? '<span class="spent">−' + (spent >= 1000 ? fmtN(spent / 1000) + 'k' : fmtN(spent)) + '</span>' : '') +
        (dayHasInfo(d) ? '<span class="calarr" data-action="pop" data-kind="day" data-id="' + d + '" data-d="' + d + '">' + ic('chev') + '</span>' : '') + '</button>';
      d = addDays(d, 1);
      if (d > addDays(last, 7)) break;
    }
    o += '</div></div>';

    var sel = S.calSel;
    var items = dayItems(sel).sort(function (a, b) { return (toMin(a.start) || -1) - (toMin(b.start) || -1); });
    var tx = txOn(sel), s = sums(tx);
    o += '<div class="section-title"><h2>' + cap(fr(sel, { weekday: 'long', day: 'numeric', month: 'long' })) + '</h2><button class="link" data-action="calopen">Ouvrir le planning ›</button></div>';
    o += '<div class="card white">';
    if (!items.length) o += '<div class="empty lmuted">Rien de prévu.</div>';
    items.forEach(function (i) {
      o += '<div class="list-item"' + (i.kind === 'task' || i.kind === 'routine' ? lpAttr(i.kind, i.id) : '') + '><div class="badge">' + (i.kind === 'routine' ? '↻' : i.done ? '✓' : '○') + '</div>' +
        '<div class="grow"><div class="t"' + (i.done ? ' style="text-decoration:line-through;opacity:.5"' : '') + '>' + h(i.title) + noteBadge(i.kind, i.id) + '</div><div class="small lmuted">' + (i.meta || tr('Sans heure')) + '</div></div>' + arrowBtn(i.kind, i.id, sel) + '</div>';
    });
    o += '</div>';
    if (tx.length) {
      o += '<div class="section-title"><h2>Argent · <span class="in">+' + fmtN(s.in) + '</span> <span class="out">−' + fmtN(s.out) + '</span></h2></div><div class="card">' + tx.map(txRow).join('') + '</div>';
    }
    return o;
  }

  /* ---------- MONEY views ---------- */
  function renderMoney() {
    if (S.moneyMode === 'loans') S.moneyMode = 'accounts';
    var o = '<div class="seg">' + [['week', 'Semaine'], ['month', 'Mois'], ['accounts', 'Comptes']].map(function (m) {
      return '<button data-action="mmode" data-m="' + m[0] + '" class="' + (S.moneyMode === m[0] ? 'on' : '') + '">' + tr(m[1]) + '</button>';
    }).join('') + '</div>';
    o += fixedCard();
    if (S.moneyMode === 'accounts') return o + ratesCard() + moneyAccounts() + fixedSection() + '<div class="section-title" id="loans-sec"><h2>' + tr('Prêts') + '</h2></div>' + moneyLoans();
    return o + ratesCard() + (S.moneyMode === 'week' ? moneyWeek() : moneyMonth());
  }

  /* ---------- exchange rates (the only feature that uses internet) ---------- */
  var RKEY = 'tsiaro.rates', ratesAsked = false, ratesManual = false;
  function rates() { return lget(RKEY, null); }
  function arPer(code, r) { r = r || rates(); if (!r) return 0; return code === 'eur' ? 1 / r.eur : code === 'usd' ? 1 / r.usd : code === 'cad' ? (r.cad ? 1 / r.cad : 0) : 1; }
  function fmtRate(n) { return Math.round(n).toLocaleString(I18N.locale).replace(/\u202f|\u00a0/g, ' '); }
  function refreshRates(manual) {
    ratesManual = !!manual;
    if (N && N.fetchRates) { N.fetchRates(); return; }
    fetch('https://open.er-api.com/v6/latest/MGA').then(function (r) { return r.json(); }).then(function (j) {
      window.tsiaroRates(JSON.stringify({ eur: j.rates.EUR, usd: j.rates.USD, cad: j.rates.CAD, updated: j.time_last_update_unix * 1000, fetched: Date.now() }));
    }).catch(function () { window.tsiaroRates(null); });
  }
  window.tsiaroRates = function (json) {
    var r = null;
    try { r = json ? JSON.parse(json) : null; } catch (e) { r = null; }
    if (r && r.eur > 0 && r.usd > 0) {
      lset(RKEY, r);
      if (ratesManual) toast('Cours mis à jour');
    } else if (ratesManual) toast(rates() ? 'Pas de connexion. Dernier cours gardé.' : 'Pas de connexion et aucun cours enregistré.');
    ratesManual = false;
    if (S.tab === 'money' && !S.sheets.length) render();
  };
  function ratesCard() {
    var r = rates();
    if (!ratesAsked && (!r || Date.now() - (r.fetched || 0) > 6 * 3600000)) { ratesAsked = true; setTimeout(function () { refreshRates(false); }, 50); }
    var when = r ? I18N.date(new Date(r.updated || r.fetched), { day: 'numeric', month: 'short', year: 'numeric' }) : '';
    // 2.0.6: one line, always visible; tap = converter, round arrow = refresh
    return '<div class="card rate1" data-action="rates-open">' + ic('swap') +
      (r ? '<span class="grow rl"><b>1 € = ' + fmtRate(arPer('eur', r)) + '</b><b>1 $ = ' + fmtRate(arPer('usd', r)) + '</b>' + (r.cad ? '<b>1 CA$ = ' + fmtRate(arPer('cad', r)) + '</b>' : '') + '<i>Ar · ' + h(when) + '</i></span>'
        : '<span class="grow small muted">' + tr('Cours du jour : pas encore téléchargé') + '</span>') +
      '<button class="round sm" data-action="rates-refresh" aria-label="' + tr('Actualiser') + '">' + ic('sync') + '</button></div>';
  }
  function openConverter() {
    var r = rates();
    if (!r) { refreshRates(true); return; }
    var html = '<h2>Convertisseur</h2>' +
      '<div class="field"><label>Montant</label><input class="input amount-in" id="c-amt" inputmode="decimal" value="1"></div>' +
      '<div class="seg" id="c-from"><button data-c="mga" class="on">Ar</button><button data-c="eur">€</button><button data-c="usd">$</button><button data-c="cad">CA$</button></div>' +
      '<div class="card white" id="c-out"></div>' +
      '<div class="small muted">Cours indicatif du marché (ExchangeRate-API), pas le cours officiel BFM.</div>';
    openSheet(html, function (sh) {
      var from = 'mga', g = function (q) { return sh.querySelector(q); };
      function draw() {
        var raw = g('#c-amt').value.replace(/[\s\u202f\u00a0]/g, '').replace(',', '.');
        var a = parseFloat(raw) || 0, ar = a * arPer(from, r);
        var line = function (lbl, v, d) { return '<div class="list-item"><div class="grow"><b>' + lbl + '</b></div><b class="amount" style="font-size:20px">' + v.toLocaleString(I18N.locale, { maximumFractionDigits: d }).replace(/\u202f|\u00a0/g, ' ') + '</b></div>'; };
        g('#c-out').innerHTML = (from !== 'mga' ? line('Ariary (Ar)', ar, 0) : '') + (from !== 'eur' ? line('Euro (€)', ar / arPer('eur', r), 2) : '') + (from !== 'usd' ? line('Dollar ($)', ar / arPer('usd', r), 2) : '') + (from !== 'cad' && r.cad ? line('Dollar canadien (CA$)', ar / arPer('cad', r), 2) : '');
      }
      g('#c-amt').oninput = draw;
      g('#c-from').onclick = function (e) {
        var b = e.target.closest('[data-c]'); if (!b) return;
        from = b.getAttribute('data-c');
        Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('on', c === b); });
        draw();
      };
      draw();
      setTimeout(function () { g('#c-amt').select(); }, 250);
    });
  }

  function catBreakdown(list, type) {
    var by = {}, total = 0;
    list.filter(function (t) { return (t.type === 'in') === (type === 'in'); }).forEach(function (t) {
      by[t.cat] = (by[t.cat] || 0) + +t.amount; total += +t.amount;
    });
    return Object.keys(by).map(function (k) { return { cat: catOf(k), v: by[k], pct: total ? by[k] / total : 0 }; })
      .sort(function (a, b) { return b.v - a.v; });
  }

  /* Categories side by side: income on the left, expenses on the right. Tap a row for details. */
  function catCol(list, type) {
    var rows = catBreakdown(list, type);
    var title = type === 'in' ? 'Entrées par catégorie' : 'Dépenses par catégorie';
    var o = '<div class="card white col-card"><h3>' + title + '</h3>';
    if (!rows.length) return o + '<div class="small lmuted" style="padding:6px 2px">—</div></div>';
    var max = rows[0].v;
    return o + rows.map(function (r) {
      return '<div class="cat-row"><div class="row"><div class="cat-name grow">' + r.cat.e + ' ' + h(r.cat.l) + '</div>' + arrowBtn('cat', r.cat.k + '|' + type, null, 'sm') + '</div>' +
        '<div class="row between"><span class="amount ' + (type === 'in' ? 'in' : 'out') + '">' + fmtN(r.v) + '</span><span class="lmuted small">' + Math.round(r.pct * 100) + '%</span></div>' +
        '<div class="hbar' + (type === 'in' ? ' inbar' : '') + '"><i style="width:' + Math.round(r.v * 100 / max) + '%"></i></div></div>';
    }).join('') + '</div>';
  }
  function catCard(list) {
    if (!list.length) return '';
    return '<div class="section-title"><h2>Par catégorie</h2>' + (HINTS ? '<span class="small muted">Touche une catégorie</span>' : '') + '</div>' +
      '<div class="cols2">' + catCol(list, 'in') + catCol(list, 'out') + '</div>';
  }

  function currentRange() {
    if (S.moneyMode === 'week') return [S.weekStart, addDays(S.weekStart, 6)];
    return [monthStart(S.month), S.month + '-' + pad(daysInMonth(S.month))];
  }

  /** Floating detail card for one category: numbered list of its entries in the current period. */
  function catDetail(catKey, type) {
    var rg = currentRange(), c = catOf(catKey);
    var list = txBetween(rg[0], rg[1]).filter(function (t) { return t.cat === catKey && (t.type === 'in') === (type === 'in'); })
      .sort(function (x, y) { return (x.date + (x.time || '')).localeCompare(y.date + (y.time || '')); });
    var total = list.reduce(function (a, t) { return a + +t.amount; }, 0);
    var all = sums(txBetween(rg[0], rg[1]))[type === 'in' ? 'in' : 'out'];
    var period = fr(rg[0], { day: 'numeric', month: 'short' }) + ' – ' + fr(rg[1], { day: 'numeric', month: 'short' });
    var html = '<div class="row between" style="align-items:flex-start"><div><div class="small muted">' + tr(type === 'in' ? 'Entrée' : 'Dépense') + ' · ' + period + '</div>' +
      '<h2 style="margin:4px 0 0">' + c.e + ' ' + h(c.l) + '</h2></div><button class="x" data-fa="close" style="font-size:26px">×</button></div>' +
      '<div class="grid3" style="margin:14px 0">' +
      '<div class="stat"><div class="lbl">' + tr('Total') + '</div><div class="val ' + (type === 'in' ? 'in' : 'out') + '">' + fmtN(total) + '</div></div>' +
      '<div class="stat"><div class="lbl">' + tr('Opérations') + '</div><div class="val">' + list.length + '</div></div>' +
      '<div class="stat"><div class="lbl">' + tr('Part') + '</div><div class="val">' + (all ? Math.round(total * 100 / all) : 0) + '%</div></div></div>' +
      '<div class="enum">' + list.map(function (t, i) {
        return '<div class="enum-row" data-fa="tx" data-id="' + t.id + '"><span class="enum-n">' + (i + 1) + '.</span>' +
          '<div class="grow"><div class="t">' + h(t.label || c.l) + '</div><div class="small muted">' + fr(t.date, { weekday: 'short', day: 'numeric', month: 'short' }) + (t.time ? ' · ' + t.time : '') + '</div></div>' +
 '<b class="amount ' + (type === 'in' ? 'in' : 'out') + '">' + fmtN(t.amount) + '</b>' +
          (!webNoCt() && t.contact && t.contact.phone ? '<button class="round sm enum-act" data-fa="ask" data-id="' + t.id + '" aria-label="' + tr(type === 'in' ? 'Remercier' : 'Demander') + '">' + ic('chat') + '</button>' : '') +
          '<button class="round sm enum-act" data-fa="tx" data-id="' + t.id + '" aria-label="' + tr('Modifier') + '">' + ic('edit') + '</button>' +
          '<button class="round sm enum-act del" data-fa="del" data-id="' + t.id + '" aria-label="' + tr('Supprimer') + '">' + ic('trash') + '</button></div>';
      }).join('') + '</div>' +
      '<div class="small muted" style="margin-top:8px">' + ic('edit') + ' ' + tr('modifier') + ' · ' + ic('trash') + ' ' + tr('supprimer') + '</div>' +
      '<div class="small muted" style="text-align:right;margin-top:8px">' + money(total) + '</div>';
    openSheet(html, function (sh) {
      sh.classList.add('float');
      sh.onclick = function (e) {
        var b = e.target.closest('[data-fa]'); if (!b) return;
        var fa = b.getAttribute('data-fa'), tid = b.getAttribute('data-id');
        if (fa === 'close') closeSheet();
        else if (fa === 'ask') { var tx0 = DB.get('transactions', tid); if (tx0 && tx0.contact) contactMsgMenu(b, tx0.contact, txMessage(tx0)); }
        else if (fa === 'del') {
          if (!confirm(tr('Supprimer cette opération ?'))) return;
          DB.remove('transactions', tid); closeSheet(); toast('Opération supprimée');
          if (list.length > 1) catDetail(catKey, type);
        }
        else { closeSheet(); openTx(tid); }
      };
    });
  }

  /* Entries side by side: income on the left, expenses on the right, grouped by day. */
  function txMini(t) {
    var c = catOf(t.cat);
    return '<div class="tx-mini" data-action="tx-open" data-id="' + t.id + '"><div class="row"><div class="t grow">' + c.e + ' ' + h(t.label || c.l) + noteBadge('tx', t.id) + '</div>' + arrowBtn('tx', t.id, null, 'sm') + '</div>' +
      '<div class="row between"><span class="small muted">' + (t.time || '') + (accName(t.account) ? ' · ' + h(accName(t.account)) : '') + (t.parts && t.parts.length > 1 ? ' · ×' + t.parts.length : '') + '</span><b class="amount ' + (t.type === 'in' ? 'in' : 'out') + '">' + (t.type === 'in' ? '+' : '−') + fmtN(t.amount) + '</b></div></div>';
  }
  function txList(list) {
    if (!list.length) return '<div class="card"><div class="empty">Aucune opération. Touche <b style="color:var(--y1)">+</b> pour noter une dépense ou une entrée.</div></div>';
    var days = {};
    list.forEach(function (t) { (days[t.date] = days[t.date] || []).push(t); });
    var byTime = function (a, b) { return (b.time || '').localeCompare(a.time || ''); };
    return '<div class="section-title"><h2>Opérations</h2></div><div class="cols2 cols-head"><div class="in">▲ ' + tr('Entrées') + '</div><div class="out">▼ ' + tr('Dépenses') + '</div></div>' +
      Object.keys(days).sort().reverse().map(function (d) {
        var s = sums(days[d]);
        var ins = days[d].filter(function (t) { return t.type === 'in'; }).sort(byTime);
        var outs = days[d].filter(function (t) { return t.type !== 'in'; }).sort(byTime);
        return '<div class="day-head"><span>' + cap(fr(d, { weekday: 'long', day: 'numeric', month: 'short' })) + '</span><span class="small"><span class="in">+' + fmtN(s.in) + '</span> · <span class="out">−' + fmtN(s.out) + '</span></span></div>' +
          '<div class="cols2"><div class="card col-card">' + (ins.map(txMini).join('') || '<div class="small muted" style="padding:6px 2px">—</div>') + '</div>' +
          '<div class="card col-card">' + (outs.map(txMini).join('') || '<div class="small muted" style="padding:6px 2px">—</div>') + '</div></div>';
      }).join('');
  }

  function moneyWeek() {
    var a = S.weekStart, b = addDays(a, 6);
    var list = txBetween(a, b), s = sums(list);
    var prev = sums(txBetween(addDays(a, -7), addDays(a, -1)));
    var o = '<div class="datenav"><button class="round" data-action="wprev">‹</button><div class="title">Semaine du ' +
      parse(a).getDate() + ' au ' + fr(b, { day: 'numeric', month: 'short' }) + '<small>' + (a === mondayOf(today()) ? 'Cette semaine' : 'Revenir à cette semaine') + '</small></div>' +
      '<button class="round" data-action="wnext">›</button></div>';
    o += '<div class="card yellow"><h3>Récap de la semaine</h3><div class="grid3">' +
      '<div class="stat"><div class="lbl">Entrées</div><div class="val">' + fmtN(s.in) + '</div></div>' +
      '<div class="stat"><div class="lbl">Dépenses</div><div class="val">' + fmtN(s.out) + '</div></div>' +
      '<div class="stat"><div class="lbl">Solde</div><div class="val">' + (s.bal < 0 ? '−' : '') + fmtN(Math.abs(s.bal)) + '</div></div></div>';
    if (prev.out || s.out) {
      var diff = prev.out ? Math.round((s.out - prev.out) * 100 / prev.out) : null;
      o += '<div class="small" style="margin-top:10px;font-weight:600">' + (diff === null ? 'Pas de dépenses la semaine dernière.' :
        diff > 0 ? '▲ ' + diff + ' % de dépenses par rapport à la semaine dernière' : diff < 0 ? '▼ ' + (-diff) + ' % de dépenses par rapport à la semaine dernière. Bien joué !' : 'Même niveau de dépenses que la semaine dernière.') + '</div>';
    }
    o += '</div>';
    o += tradeChart(periodPoints(a, b), tr(accounts().length ? 'Solde de mes comptes' : 'Solde cumulé de la semaine'));
    o += perAccount(list, a, b);
    // bars
    var days = [], max = 1;
    for (var i = 0; i < 7; i++) {
      var d = addDays(a, i), ds = sums(txOn(d));
      days.push({ d: d, s: ds }); max = Math.max(max, ds.out, ds.in);
    }
    o += '<div class="card"><h3>Jour par jour</h3><div class="bars">' + days.map(function (x) {
      return '<div class="b" data-action="calpick-money" data-d="' + x.d + '"><div class="stack"><i style="height:' + Math.round(x.s.out * 100 / max) + '%" title="Dépenses"></i><i class="inb" style="height:' + Math.round(x.s.in * 100 / max) + '%"></i></div><span>' + DAY_LETTERS[dow(x.d)] + '</span></div>';
    }).join('') + '</div><div class="row small muted" style="margin-top:10px;gap:16px"><span><b class="out">■</b> Dépenses</span><span><b class="in">■</b> Entrées</span></div></div>';
    o += catCard(list);
    o += txList(list);
    return o;
  }

  /** 1.4.3: what came in and went out of each account during the period, next to its balance today. */
  function perAccount(list, a, b) {
    var accs = accounts(); if (!accs.length) return '';
    var rows = accs.map(function (ac) {
      var r = { a: ac, in: 0, out: 0 };
      list.forEach(function (t) { if (t.account === ac.id) r[t.type === 'in' ? 'in' : 'out'] += +t.amount; });
      DB.all('transfers').forEach(function (x) {
        if (x.date < a || x.date > b) return;
        if (x.to === ac.id) r.in += +x.amount;
        if (x.from === ac.id) r.out += +x.amount;
      });
      return r;
    });
    var none = { in: 0, out: 0 };
    list.forEach(function (t) { if (!t.account || !DB.get('accounts', t.account) || DB.get('accounts', t.account).deleted) none[t.type === 'in' ? 'in' : 'out'] += +t.amount; });
    var o = '<div class="section-title"><h2>' + tr('Par compte') + '</h2>' + (HINTS ? '<span class="small muted">' + tr('Touche un compte') + '</span>' : '') + '</div><div class="card" style="padding:4px 14px">';
    o += rows.map(function (r) {
      var bal = accBalance(r.a);
      return '<div class="list-item"><div class="badge">' + accIcon(r.a) + '</div>' +
        '<div class="grow"><div class="t">' + h(r.a.name) + '</div><div class="small"><span class="in">+' + fmtN(r.in) + '</span> · <span class="out">−' + fmtN(r.out) + '</span></div></div>' +
        '<div style="text-align:right"><div class="small muted">' + tr('Solde') + '</div><b class="' + (bal < 0 ? 'out' : '') + '">' + signedMoney(bal) + '</b></div>' + arrowBtn('acc', r.a.id) + '</div>';
    }).join('');
    if (none.in || none.out) o += '<div class="list-item"><div class="badge">' + ic('dot') + '</div><div class="grow"><div class="t">' + tr('Sans compte') + '</div><div class="small"><span class="in">+' + fmtN(none.in) + '</span> · <span class="out">−' + fmtN(none.out) + '</span></div></div></div>';
    return o + '</div>';
  }

  function planOf(mk) { var p = DB.settings().plans || {}; return p[mk] || { budget: 0, expectedIncome: 0 }; }

  function simulate(mk) {
    var list = txBetween(monthStart(mk), mk + '-' + pad(daysInMonth(mk)));
    var s = sums(list), n = daysInMonth(mk), t = today(), plan = planOf(mk);
    var elapsed = monthKey(t) === mk ? parse(t).getDate() : (mk < monthKey(t) ? n : 0);
    var avg = elapsed ? s.out / elapsed : 0;
    var projOut = elapsed ? avg * n : 0;
    var remaining = n - elapsed;
    var projBal = s.in + (+plan.expectedIncome || 0) - projOut;
    var r = { list: list, s: s, n: n, elapsed: elapsed, avg: avg, projOut: projOut, remaining: remaining, projBal: projBal, plan: plan };
    if (plan.budget) {
      r.left = plan.budget - s.out;
      r.perDay = remaining > 0 ? r.left / remaining : 0;
      if (avg > 0 && projOut > plan.budget) {
        var dayOver = Math.ceil(plan.budget / avg);
        r.overDay = Math.min(dayOver, n);
      }
    }
    return r;
  }

  /* ---------- 2.0.1: month recap, day by day (all accounts) ---------- */
  function openRecap(mk) {
    var a = monthStart(mk), b = mk + '-' + pad(daysInMonth(mk));
    var list = txBetween(a, b), days = {};
    list.forEach(function (t) { var d = days[t.date] = days[t.date] || { in: 0, out: 0, list: [] }; d[t.type === 'in' ? 'in' : 'out'] += +t.amount || 0; d.list.push(t); });
    var label = cap(I18N.date(parse(a), { month: 'long', year: 'numeric' }));
    var run = 0, tin = 0, tout = 0;
    var rows = Object.keys(days).sort().map(function (d) {
      var x = days[d]; run += x.in - x.out; tin += x.in; tout += x.out;
      return '<tr class="rc-day" data-d="' + d + '"><td><b>' + cap(fr(d, { weekday: 'short' })).replace('.', '') + ' ' + (+d.slice(8)) + '</b><div class="rc-n">' + x.list.length + ' ' + tr('op.') + '</div></td>' +
        '<td class="rc-in">' + (x.in ? '+' + fmtN(x.in) : '·') + '</td><td class="rc-out">' + (x.out ? '−' + fmtN(x.out) : '·') + '</td>' +
        '<td class="rc-run">' + (run < 0 ? '−' : '') + fmtN(Math.abs(run)) + '</td></tr>' +
        '<tr class="rc-det hidden" data-for="' + d + '"><td colspan="4"></td></tr>';
    }).join('');
    var bal = tin - tout;
    var html = '<div class="rc-head"><h2>' + tr('Récap de') + ' ' + label.toLowerCase() + '</h2><button class="icon-btn rc-dl" aria-label="Excel">' + ic('download') + '</button></div>' +
      '<div class="small muted" style="margin:4px 0 6px">' + tr('Tous les comptes · jour par jour') + '</div>' +
      '<div class="rc-sum"><div><small>' + tr('Entrées') + '</small><b class="rc-in">+' + fmtN(tin) + '</b></div><div><small>' + tr('Sorties') + '</small><b class="rc-out">−' + fmtN(tout) + '</b></div>' +
      '<div><small>' + tr('Solde') + '</small><b>' + (bal < 0 ? '−' : '') + fmtN(Math.abs(bal)) + '</b></div></div>' +
      (rows ? '<table class="rc"><tr><th>' + tr('Date') + '</th><th>' + tr('Entrées') + '</th><th>' + tr('Sorties') + '</th><th>' + tr('Solde') + '</th></tr>' + rows +
        '<tr class="tot"><td>' + tr('Total') + '</td><td class="rc-in">+' + fmtN(tin) + '</td><td class="rc-out">−' + fmtN(tout) + '</td><td>' + (bal < 0 ? '−' : '') + fmtN(Math.abs(bal)) + '</td></tr></table>' +
        '<div class="small muted" style="margin-top:12px">' + tr('Touche un jour pour voir le détail de ses opérations.') + '</div>'
        : '<div class="empty small muted" style="padding:20px 0;text-align:center">' + tr('Aucune opération ce mois-ci.') + '</div>');
    openSheet(html, function (sh) {
      sh.querySelector('.rc-dl').onclick = function () { exportMonth(mk); };
      Array.prototype.forEach.call(sh.querySelectorAll('.rc-day'), function (r) {
        r.onclick = function () {
          var d = r.getAttribute('data-d'), det = sh.querySelector('[data-for="' + d + '"]');
          if (det.classList.contains('hidden')) {
            det.firstChild.innerHTML = days[d].list.sort(function (x, y) { return (x.time || '').localeCompare(y.time || ''); }).map(txRow).join('');
            det.classList.remove('hidden'); r.classList.add('open');
          } else { det.classList.add('hidden'); r.classList.remove('open'); }
        };
      });
    });
  }

  function moneyMonth() {
    var mk = S.month, sim = simulate(mk), s = sim.s, plan = sim.plan;
    var label = cap(I18N.date(parse(monthStart(mk)), { month: 'long', year: 'numeric' }));
    var o = '<div class="datenav"><button class="round" data-action="mprev">‹</button><div class="title">' + label + '<small>' + (mk === monthKey(today()) ? 'Ce mois-ci' : 'Revenir à ce mois') + '</small></div><button class="round" data-action="mnext">›</button></div>';
    o += '<div class="card yellow"><h3 class="rchd">Bilan du mois<button class="rcbtn" data-action="recap" aria-label="Récap jour par jour"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11M15 9v11"/></svg></button></h3><div class="grid3">' +
      '<div class="stat"><div class="lbl">Entrées</div><div class="val">' + fmtN(s.in) + '</div></div>' +
      '<div class="stat"><div class="lbl">Dépenses</div><div class="val">' + fmtN(s.out) + '</div></div>' +
      '<div class="stat"><div class="lbl">Solde</div><div class="val">' + (s.bal < 0 ? '−' : '') + fmtN(Math.abs(s.bal)) + '</div></div></div>';
    if (plan.budget) {
      var pct = Math.min(100, Math.round(s.out * 100 / plan.budget));
      o += '<div class="row between small" style="margin-top:12px;font-weight:700"><span>Budget : ' + money(plan.budget) + '</span><span>' + pct + ' % utilisé</span></div><div class="progress" style="margin-top:6px"><i style="width:' + pct + '%"></i></div>';
    }
    o += '</div>';
    if (monthStart(mk) <= today()) o += tradeChart(periodPoints(monthStart(mk), mk + '-' + pad(daysInMonth(mk))), tr(accounts().length ? 'Solde de mes comptes' : 'Solde cumulé du mois'));
    o += perAccount(txBetween(monthStart(mk), mk + '-' + pad(daysInMonth(mk))), monthStart(mk), mk + '-' + pad(daysInMonth(mk)));

    // Simulation
    o += '<div class="section-title"><h2>Simulation</h2></div><div class="card white">' +
      '<div class="grid2"><div class="field"><label class="lmuted">Budget dépenses du mois</label><input class="input light-input" inputmode="numeric" id="p-budget" value="' + (plan.budget ? fmtN(plan.budget) : '') + '" placeholder="Ex. 800 000"></div>' +
      '<div class="field"><label class="lmuted">Entrées encore attendues</label><input class="input light-input" inputmode="numeric" id="p-income" value="' + (plan.expectedIncome ? fmtN(plan.expectedIncome) : '') + '" placeholder="Ex. 500 000"></div></div>';
    if (sim.elapsed) {
      o += '<div class="list-item"><div class="grow">Dépense moyenne par jour</div><b class="amount">' + money(sim.avg) + '</b></div>' +
        '<div class="list-item"><div class="grow">Dépenses prévues fin du mois<div class="small lmuted">au rythme actuel</div></div><b class="amount">' + money(sim.projOut) + '</b></div>' +
        '<div class="list-item"><div class="grow">Solde prévu fin du mois<div class="small lmuted">entrées + attendues − dépenses prévues</div></div><b class="amount ' + (sim.projBal < 0 ? 'out' : 'in') + '">' + (sim.projBal < 0 ? '−' : '+') + money(Math.abs(sim.projBal)) + '</b></div>';
      if (plan.budget) {
        if (sim.left < 0) o += '<div class="card yellow" style="margin:10px 0 0">' + ic('alert') + ' Budget déjà dépassé de <b>' + money(-sim.left) + '</b>.</div>';
        else if (sim.overDay) o += '<div class="card yellow" style="margin:10px 0 0">' + ic('alert') + ' À ce rythme, ton budget sera épuisé vers le <b>' + sim.overDay + '</b>. Pour tenir : <b>' + money(sim.perDay) + ' / jour</b> maximum.</div>';
        else if (sim.remaining > 0) o += '<div class="card yellow" style="margin:10px 0 0">' + ic('check') + ' Tu es dans ton budget. Tu peux encore dépenser <b>' + money(sim.perDay) + ' / jour</b>.</div>';
      }
      // what-if
      var cats = catBreakdown(sim.list, 'out');
      if (cats.length) {
        if (!cats.some(function (c) { return c.cat.k === S.whatIfCat; })) S.whatIfCat = cats[0].cat.k;
        var catV = 0; cats.forEach(function (c) { if (c.cat.k === S.whatIfCat) catV = c.v; });
        var catProj = sim.elapsed ? catV / sim.elapsed * sim.n : 0;
        var save = catProj * S.whatIfPct / 100;
        o += '<div style="margin-top:16px"><b>Et si je réduisais…</b><div class="row" style="margin-top:8px"><select class="input light-input" id="w-cat" style="flex:1">' +
          cats.map(function (c) { return '<option value="' + c.cat.k + '"' + (c.cat.k === S.whatIfCat ? ' selected' : '') + '>' + c.cat.l + '</option>'; }).join('') +
          '</select><b style="width:60px;text-align:right" id="w-pct-l">−' + S.whatIfPct + ' %</b></div>' +
          '<input type="range" id="w-pct" min="5" max="60" step="5" value="' + S.whatIfPct + '" style="width:100%;margin-top:10px;accent-color:var(--y2)">' +
          '<div class="small" style="margin-top:6px">Tu économiserais environ <b id="w-save">' + money(save) + '</b> sur le mois, soit <b>' + money(save * 12) + '</b> sur un an.</div></div>';
      }
    } else {
      o += '<div class="small lmuted" style="padding:4px">Note tes premières dépenses du mois pour voir la projection.</div>';
    }
    o += '</div>';

    // weekly recap of the month
    var weeks = [], w = mondayOf(monthStart(mk)), last = mk + '-' + pad(sim.n);
    while (w <= last) {
      var a = w < monthStart(mk) ? monthStart(mk) : w, b = addDays(w, 6) > last ? last : addDays(w, 6);
      weeks.push({ a: a, b: b, s: sums(txBetween(a, b)) });
      w = addDays(w, 7);
    }
    o += '<div class="section-title"><h2>Récap par semaine</h2></div><div class="card">' + weeks.map(function (x) {
      return '<div class="list-item" data-action="gotoweek" data-d="' + x.a + '"><div class="grow"><div class="t">' + parse(x.a).getDate() + ' – ' + fr(x.b, { day: 'numeric', month: 'short' }) + '</div></div>' +
        '<div class="small" style="text-align:right"><div class="in">+' + fmtN(x.s.in) + '</div><div class="out">−' + fmtN(x.s.out) + '</div></div></div>';
    }).join('') + '</div>';
    o += catCard(sim.list);
    o += '<button class="btn primary block" data-action="export" style="margin-top:6px">' + ic('download') + ' Exporter ' + label + ' en Excel</button>';
    o += '<div class="small muted" style="text-align:center;margin-top:8px">Le fichier va dans Téléchargements/Tsiaro.</div>';
    return o;
  }

  function bindMonthInputs() {
    var b = $('#p-budget'), i = $('#p-income');
    function fmt() { fmtInput(this); }
    function save() {
      var plans = clone(DB.settings().plans || {});
      plans[S.month] = { budget: parseAmt(b.value), expectedIncome: parseAmt(i.value) };
      DB.setSettings({ plans: plans });
    }
    if (b) { b.oninput = fmt; b.onchange = save; }
    if (i) { i.oninput = fmt; i.onchange = save; }
    var wc = $('#w-cat'), wp = $('#w-pct');
    if (wc) wc.onchange = function () { S.whatIfCat = this.value; render(); };
    if (wp) wp.oninput = function () {
      S.whatIfPct = +this.value;
      $('#w-pct-l').textContent = '−' + this.value + ' %';
      var sim = simulate(S.month), v = 0;
      catBreakdown(sim.list, 'out').forEach(function (c) { if (c.cat.k === S.whatIfCat) v = c.v; });
      var save = (sim.elapsed ? v / sim.elapsed * sim.n : 0) * S.whatIfPct / 100;
      $('#w-save').textContent = money(save);
      $('#w-save').nextElementSibling.textContent = money(save * 12);
    };
  }

  /* ---------- Excel export ---------- */
  function exportMonth(mk) {
    var a = monthStart(mk), b = mk + '-' + pad(daysInMonth(mk));
    var list = txBetween(a, b).sort(function (x, y) { return (x.date + (x.time || '')).localeCompare(y.date + (y.time || '')); });
    var s = sums(list), sim = simulate(mk), C = cur();
    var H = function (v) { return { v: v, s: 'h' }; };
    var label = cap(I18N.date(parse(a), { month: 'long', year: 'numeric' }));

    var sumRows = [
      [{ v: 'Tsiaro · Bilan ' + label, s: 'b' }], [],
      [H('Indicateur'), H('Montant (' + C + ')')],
      ['Total des entrées', s.in], ['Total des dépenses', s.out], [{ v: 'Solde', s: 'b' }, { v: s.bal, s: 'nb' }],
      ['Budget prévu', sim.plan.budget || 0], ['Dépense moyenne / jour', Math.round(sim.avg)],
      ['Dépenses prévues fin de mois', Math.round(sim.projOut)], ['Solde prévu fin de mois', Math.round(sim.projBal)], [],
      [H('Dépenses par catégorie'), H('Montant (' + C + ')'), H('Part')]
    ];
    catBreakdown(list, 'out').forEach(function (c) { sumRows.push([c.cat.l, c.v, Math.round(c.pct * 100) + ' %']); });
    sumRows.push([]);
    sumRows.push([H('Entrées par catégorie'), H('Montant (' + C + ')'), H('Part')]);
    catBreakdown(list, 'in').forEach(function (c) { sumRows.push([c.cat.l, c.v, Math.round(c.pct * 100) + ' %']); });

    var txRows = [[H('Date'), H('Heure'), H('Type'), H('Catégorie'), H('Libellé'), H('Tâche liée'), H('Entrée (' + C + ')'), H('Dépense (' + C + ')')]];
    list.forEach(function (t) {
      var task = t.taskId ? DB.get('tasks', t.taskId) : null;
      txRows.push([t.date, t.time || '', t.type === 'in' ? 'Entrée' : 'Dépense', catOf(t.cat).l, t.label || '', task ? task.title : '',
        t.type === 'in' ? +t.amount : '', t.type === 'in' ? '' : +t.amount]);
    });
    txRows.push([{ v: 'TOTAL', s: 'b' }, '', '', '', '', '', { v: s.in, s: 'nb' }, { v: s.out, s: 'nb' }]);

    var dayRows = [[H('Date'), H('Jour'), H('Entrées'), H('Dépenses'), H('Solde du jour'), H('Solde cumulé')]], run = 0;
    for (var d = a; d <= b; d = addDays(d, 1)) {
      var ds = sums(list.filter(function (t) { return t.date === d; }));
      run += ds.bal;
      dayRows.push([d, cap(fr(d, { weekday: 'long' })), ds.in, ds.out, ds.bal, run]);
    }

    var weekRows = [[H('Semaine'), H('Du'), H('Au'), H('Entrées'), H('Dépenses'), H('Solde')]], w = mondayOf(a), k = 1;
    while (w <= b) {
      var wa = w < a ? a : w, wb = addDays(w, 6) > b ? b : addDays(w, 6);
      var ws = sums(list.filter(function (t) { return t.date >= wa && t.date <= wb; }));
      weekRows.push(['Semaine ' + k++, wa, wb, ws.in, ws.out, ws.bal]);
      w = addDays(w, 7);
    }

    var taskRows = [[H('Date'), H('Début'), H('Fin'), H('Tâche'), H('Priorité'), H('Statut'), H('Sous-tâches faites'), H('Notes')]];
    DB.all('tasks').filter(function (t) { return t.date >= a && t.date <= b; })
      .sort(function (x, y) { return (x.date + (x.start || '')).localeCompare(y.date + (y.start || '')); })
      .forEach(function (t) {
        var sub = t.subtasks || [];
        taskRows.push([t.date, t.start || '', t.end || '', t.title, ['', 'Normale', 'Haute', 'Urgente'][t.priority || 1], t.done ? 'Fait' : 'À faire',
          sub.length ? sub.filter(function (x) { return x.done; }).length + ' / ' + sub.length : '', t.notes || '']);
      });

    var focusRows = [[H('Date'), H('Minutes de focus'), H('Tâche')]];
    DB.all('focus').filter(function (f) { return f.date >= a && f.date <= b; }).sort(function (x, y) { return x.date.localeCompare(y.date); })
      .forEach(function (f) { var pj = String(f.taskId || '').indexOf('p:') === 0, t = f.taskId ? (pj ? DB.get('projects', f.taskId.slice(2)) : DB.get('tasks', f.taskId)) : null; focusRows.push([f.date, f.minutes, t ? (pj ? '● ' + t.name : t.title) : '']); });

    var trRows = function (rows) {
      return rows.map(function (r) { return r.map(function (c) {
        if (typeof c === 'string') return tr(c);
        if (c && typeof c === 'object' && typeof c.v === 'string') return { v: tr(c.v), s: c.s };
        return c;
      }); });
    };
    var bytes = XLSX.build([
      { name: tr('Résumé'), cols: [34, 20, 10], rows: trRows(sumRows) },
      { name: tr('Opérations'), cols: [12, 8, 10, 18, 28, 26, 16, 16], rows: trRows(txRows) },
      { name: tr('Par jour'), cols: [12, 12, 14, 14, 14, 14], rows: trRows(dayRows) },
      { name: tr('Par semaine'), cols: [12, 12, 12, 14, 14, 14], rows: trRows(weekRows) },
      { name: tr('Tâches'), cols: [12, 8, 8, 32, 10, 10, 16, 30], rows: trRows(taskRows) },
      { name: 'Focus', cols: [12, 16, 30], rows: trRows(focusRows) }
    ]);
    saveFile('Tsiaro-' + mk + '.xlsx', bytes, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  }

  function saveFile(name, bytes, mime) {
    if (N && N.saveFile) {
      toast(N.saveFile(name, XLSX.toBase64(bytes), mime));
      return;
    }
    var url = URL.createObjectURL(new Blob([bytes], { type: mime }));
    var a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    toast('Fichier téléchargé : ' + name);
  }

  /* ---------- ROUTINES ---------- */
  function renderRoutines() {
    var o = '';
    if (S.rmode === 'meds') return o + renderMeds();
    var list = DB.all('routines').sort(byStart);
    o += '<div class="card yellow"><h3>Tes routines</h3><div style="font-weight:600">Programme une fois, Tsiaro te le rappelle chaque jour choisi avec une alarme.</div></div>';
    if (!list.length) {
      o += '<div class="card"><div class="empty">Aucune routine pour l’instant.</div>' +
        '<button class="btn primary block" data-action="routine-template">Créer l’exemple : réveil 05h, gym, conduite</button></div>';
    }
    list.forEach(function (r) {
      var on = r.active !== false;
      o += '<div class="card' + (on ? '' : '" style="opacity:.55') + '"' + lpAttr('routine', r.id) + '><div class="row">' +
        '<div class="grow" style="flex:1;min-width:0">' +
        '<div class="row" style="gap:8px"><b style="font-size:20px;font-variant-numeric:tabular-nums">' + r.start + '</b><span class="muted">→ ' + (r.end || '') + '</span></div>' +
        '<div class="t" style="font-weight:700;margin:4px 0 8px">' + h(r.title) + noteBadge('routine', r.id) + '</div>' +
        '<div class="days">' + WEEK_ORDER.map(function (w) { return '<i class="' + ((r.days || []).indexOf(w) >= 0 ? 'on' : '') + '">' + DAY_LETTERS[w] + '</i>'; }).join('') + '</div>' +
        '<div class="small muted" style="margin-top:8px">' + (r.reminder === null || r.reminder === undefined ? ic('belloff') + ' Pas de rappel' : ic('alarm') + ' ' + REMINDERS.filter(function (x) { return x[0] === r.reminder; }).map(function (x) { return x[1]; })[0]) + '</div></div>' +
        '<div class="rcol"><button class="toggle ' + (on ? 'on' : '') + '" data-action="routine-toggle" data-id="' + r.id + '"></button>' + arrowBtn('routine', r.id, today()) + '</div></div></div>';
    });
    return o;
  }

  function openRoutine(id) {
    var r = id ? clone(DB.get('routines', id)) : { title: '', start: '06:00', end: '06:30', days: [1, 2, 3, 4, 5, 6, 0], reminder: 0, notes: '', active: true };
    var html = '<h2>' + (id ? 'Modifier la routine' : 'Nouvelle routine') + '</h2>' +
      '<div class="field"><input class="input" id="r-title" placeholder="Ex. Gym" value="' + h(r.title) + '" maxlength="80"></div>' +
      '<div class="grid2"><div class="field"><label>Début</label><input class="input" type="time" id="r-start" value="' + r.start + '"></div>' +
      '<div class="field"><label>Fin</label><input class="input" type="time" id="r-end" value="' + (r.end || '') + '"></div></div>' +
      '<div class="field"><label>Jours</label><div class="chips" id="r-days">' + WEEK_ORDER.map(function (w) {
        return '<button class="chip ' + (r.days.indexOf(w) >= 0 ? 'on' : '') + '" data-w="' + w + '" style="width:42px;padding:9px 0">' + DAY_LETTERS[w] + '</button>';
      }).join('') + '</div><div class="row" style="margin-top:8px;gap:8px"><button class="btn dark sm" data-q="all">Tous les jours</button><button class="btn dark sm" data-q="week">Lun–Ven</button><button class="btn dark sm" data-q="we">Week-end</button></div></div>' +
      '<div class="field"><label>Rappel (alarme)</label><select class="input" id="r-rem">' + reminderOptions(r.reminder) + '</select></div>' +
      '<div class="field"><label>Notes</label><textarea class="input" id="r-notes">' + h(r.notes) + '</textarea></div>' +
      '<div class="actions">' + (id ? '<button class="btn danger" id="r-del">Supprimer</button>' : '') + '<button class="btn primary" id="r-save">Enregistrer</button></div>';
    openSheet(html, function (sh) {
      var g = function (s) { return sh.querySelector(s); };
      function drawDays() {
        Array.prototype.forEach.call(g('#r-days').children, function (c) { c.classList.toggle('on', r.days.indexOf(+c.getAttribute('data-w')) >= 0); });
      }
      if (!id) setTimeout(function () { g('#r-title').focus(); }, 250);
      g('#r-days').onclick = function (e) {
        var b = e.target.closest('[data-w]'); if (!b) return;
        var w = +b.getAttribute('data-w'), k = r.days.indexOf(w);
        if (k >= 0) r.days.splice(k, 1); else r.days.push(w);
        drawDays();
      };
      sh.querySelector('#r-days').parentNode.onclick = function (e) {
        var q = e.target.closest('[data-q]'); if (!q) return;
        r.days = { all: [0, 1, 2, 3, 4, 5, 6], week: [1, 2, 3, 4, 5], we: [6, 0] }[q.getAttribute('data-q')].slice();
        drawDays();
      };
      g('#r-save').onclick = function () {
        r.title = g('#r-title').value.trim();
        r.start = g('#r-start').value;
        r.end = g('#r-end').value || null;
        r.reminder = readRem(g('#r-rem').value);
        r.notes = g('#r-notes').value;
        if (!r.title) { toast('Donne un nom à la routine'); return; }
        if (!r.start) { toast('Choisis une heure de début'); return; }
        if (!r.days.length) { toast('Choisis au moins un jour'); return; }
        DB.put('routines', r);
        closeSheet();
        toast('Routine enregistrée');
      };
      if (id) g('#r-del').onclick = function () {
        if (!confirm(tr('Supprimer cette routine ?'))) return;
        DB.remove('routines', id);
        closeSheet();
      };
    });
  }

  function routineTemplate() {
    var all = [0, 1, 2, 3, 4, 5, 6];
    DB.put('routines', { title: 'Réveil', start: '05:00', end: '05:30', days: all.slice(), reminder: 0, notes: '', active: true });
    DB.put('routines', { title: 'Gym', start: '05:30', end: '08:00', days: all.slice(), reminder: 0, notes: '', active: true });
    DB.put('routines', { title: 'Conduite', start: '08:00', end: '09:00', days: all.slice(), reminder: 5, notes: '', active: true });
    toast('Routine du matin créée. Modifie-la à ton goût.');
  }

  /* ---------- FOCUS (Pomodoro + chrono) ---------- */
  var TKEY = 'tsiaro.timer', CKEY = 'tsiaro.chrono';
  function lget(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function lset(k, v) { if (k === TKEY && v) { v.u = Date.now(); setTimeout(pushPomo, 0); } localStorage.setItem(k, JSON.stringify(v)); }
  function pomoDur(mode) { var p = DB.settings().pomodoro; return (mode === 'work' ? p.work : mode === 'short' ? p.short : p.long) * 60000; }
  function timer() { var t = lget(TKEY, null); if (!t) { t = { mode: 'work', running: false, remaining: pomoDur('work'), count: 0, taskId: '' }; } return t; }
  function mmss(ms) { var s = Math.max(0, Math.ceil(ms / 1000)); return pad(Math.floor(s / 60)) + ':' + pad(s % 60); }
  var MODE_L = { work: 'Concentration', short: 'Pause courte', long: 'Pause longue' };

  function renderFocus() {
    // 1.6.8: Focus = Pomodoro. Stopwatch and timer live in the widget (floating windows); opened from there, they show here with a way back.
    var o = '';
    if (S.focusMode === 'chrono' || S.focusMode === 'timer') return '<button class="link" data-action="fmode" data-m="pomo" style="margin-bottom:10px">‹ Pomodoro</button>' + (S.focusMode === 'chrono' ? renderChrono() : renderTimer());
    var t = timer(), p = DB.settings().pomodoro;
    var todayF = DB.all('focus').filter(function (f) { return f.date === today(); });
    var mins = todayF.reduce(function (a, f) { return a + (+f.minutes || 0); }, 0);
    var C = 2 * Math.PI * 120;
    o += '<div class="chips" style="justify-content:center;margin-bottom:6px">' + ['work', 'short', 'long'].map(function (m) {
      return '<button class="chip ' + (t.mode === m ? 'on' : '') + '" data-action="pmode" data-m="' + m + '">' + MODE_L[m] + '</button>';
    }).join('') + '</div>';
    o += '<div class="ring-wrap"><svg viewBox="0 0 270 270"><defs><linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--g1)"/><stop offset="1" style="stop-color:var(--g2)"/></linearGradient></defs>' +
      '<circle cx="135" cy="135" r="120" style="stroke:var(--card2)" stroke-width="16" fill="none"/>' +
      '<circle id="ring" cx="135" cy="135" r="120" stroke="url(#gr)" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="0"/></svg>' +
      '<div class="center"><div class="mode">' + MODE_L[t.mode] + '</div><div class="time" id="ptime">--:--</div><div class="small muted">Cycle ' + ((t.count % p.every) + 1) + ' / ' + p.every + '</div></div></div>';
    o += '<div class="controls"><button class="btn dark" data-action="preset">↺ Reset</button>' +
      '<button class="btn primary" data-action="ptoggle" id="pbtn" style="min-width:140px;height:58px;font-size:18px">' + (t.running ? '❚❚ Pause' : '▶ Démarrer') + '</button>' +
      '<button class="btn dark" data-action="pskip">Passer ›</button></div>';
    if (t.mode !== 'work' && t.medit) o += '<div class="breath"><div class="bc"><i></i></div><div class="bt" id="brtx">' + tr('Inspire…') + '</div><div class="small muted">' + tr('Pause méditation : suis le cercle, respire doucement.') + '</div></div>';
    o += queueCard(t);
    var tasks = tasksOn(today()).filter(function (k) { return !k.done; }).sort(byStart);
    var projs = DB.all('projects').sort(function (a, b) { return (a.name || '').localeCompare(b.name || ''); });
    var curP = String(t.taskId || '').indexOf('p:') === 0 ? DB.get('projects', t.taskId.slice(2)) : null;
    o += '<div class="card" style="margin-top:22px"><div class="field" style="margin:0"><label>Je travaille sur…</label><select class="input" id="ptask"><option value="">Rien de précis</option>' +
      (projs.length ? '<optgroup label="' + tr('Mes projets') + '">' + projs.map(function (pj) { return '<option value="p:' + pj.id + '"' + ('p:' + pj.id === t.taskId ? ' selected' : '') + '>● ' + h(pj.name) + '</option>'; }).join('') + '</optgroup>' : '') +
      (tasks.length ? '<optgroup label="' + tr('Tâches du jour') + '">' + tasks.map(function (k) { return '<option value="' + k.id + '"' + (k.id === t.taskId ? ' selected' : '') + '>' + (k.start ? k.start + ' · ' : '') + h(k.title) + '</option>'; }).join('') + '</optgroup>' : '') +
      '<option value="__new">+ ' + tr('Ajouter un projet') + '</option>' + (projs.length ? '<option value="__manage">' + tr('Gérer mes projets') + '…</option>' : '') + '</select></div>' +
      (curP ? '<div class="pjinfo"><i style="background:' + (curP.color || '#A9C9BB') + '"></i><div class="grow"><b>' + h(curP.name) + '</b>' + (curP.note ? '<div class="small muted">' + h(oneLine(curP.note, 90)) + '</div>' : '') +
        '<div class="small muted">' + tr('Cette semaine') + ' : ' + fmtMin(projectMinutes(curP.id, mondayOf(today()))) + ' · ' + tr('Total') + ' : ' + fmtMin(projectMinutes(curP.id, '')) + '</div></div>' +
        '<button class="round sm" data-action="proj-open" data-id="' + curP.id + '" aria-label="' + tr('Modifier') + '">' + ic('edit') + '</button></div>' : '') + '</div>';
    o += '<div class="card yellow"><div class="grid2"><div class="stat"><div class="lbl">Focus aujourd’hui</div><div class="val">' + Math.floor(mins / 60) + ' h ' + pad(mins % 60) + '</div></div>' +
      '<div class="stat"><div class="lbl">Sessions</div><div class="val">' + todayF.length + '</div></div></div></div>';
    o += '<div class="small muted" style="text-align:center">' + p.work + ' min de travail · ' + p.short + ' min de pause · pause longue de ' + p.long + ' min tous les ' + p.every + ' cycles. <button class="link" data-action="settings">Modifier</button></div>';
    if (N && N.openPanel) o += '<button class="link" data-action="panel" data-m="pomo" style="display:block;margin:10px auto 0">↗ ' + tr('Pomodoro flottant (par-dessus les autres apps)') + '</button>';
    return o;
  }

  function pomoStart() {
    var t = timer();
    t.running = true;
    t.endsAt = Date.now() + t.remaining;
    lset(TKEY, t);
    if (N) N.ringIn('pomodoro', tr(t.mode === 'work' ? 'Pomodoro terminé' : 'Fin de la pause'), tr(t.mode === 'work' ? 'Bravo ! Prends une pause.' : 'On reprend le travail.'), Math.round(t.remaining / 1000));
  }
  function pomoPause() {
    var t = timer();
    t.running = false;
    t.remaining = Math.max(0, t.endsAt - Date.now());
    lset(TKEY, t);
    if (N) N.cancelAlarm('pomodoro');
  }
  function pomoNext(logIt) {
    var t = timer(), p = DB.settings().pomodoro;
    if (N) N.cancelAlarm('pomodoro');
    if (t.mode === 'work') {
      if (logIt && !(t.endsAt && DB.all('focus').some(function (f) { return f.sess === t.endsAt; }))) DB.put('focus', { date: today(), minutes: p.work, taskId: t.taskId || null, endedAt: Date.now(), sess: t.endsAt || null });
      t.count++;
      t.mode = t.count % p.every === 0 ? 'long' : 'short';
      if (logIt) queueAdvance(t, false);
    } else t.mode = 'work';
    t.running = false;
    t.remaining = pomoDur(t.mode);
    lset(TKEY, t);
  }

  /* 1.6.4: a chained session: several tasks one after the other, each for N Pomodoros */
  function queueAdvance(t, now) {
    if (!t.queue || !t.queue.length) return;
    var q = t.queue[t.qi || 0]; if (!q) return;
    q.done = now ? q.n : (q.done || 0) + 1;
    if (q.done < q.n) return;
    t.qi = (t.qi || 0) + 1;
    if (t.qi >= t.queue.length) { t.queue = null; t.qi = 0; setTimeout(function () { toast('Séance terminée. Bravo !'); }, 50); return; }
    t.taskId = t.queue[t.qi].taskId || '';
    setTimeout(function () { toast(tr('Tâche suivante') + ' : ' + (t.queue && t.queue[t.qi] ? t.queue[t.qi].label : '')); }, 50);
  }
  function queueDoneNow() {
    var t = timer(); if (!t.queue) return;
    if (N) N.cancelAlarm('pomodoro');
    queueAdvance(t, true);
    t.mode = 'work'; t.running = false; t.remaining = pomoDur('work');
    lset(TKEY, t);
  }
  function queueCard(t) {
    if (!t.queue || !t.queue.length) {
      return '<div class="row qrow"><button class="btn dark sm" data-action="qopen">' + ic('list') + ' ' + tr('Séance enchaînée') + '</button>' +
        '<button class="btn sm ' + (t.medit ? 'primary' : 'dark') + '" data-action="medit">' + ic('wind') + ' ' + tr('Pause méditation') + '</button></div>';
    }
    var qi = t.qi || 0;
    return '<div class="card qcard"><div class="row" style="justify-content:space-between;align-items:center;margin-bottom:6px"><b>' + tr('Séance enchaînée') + ' · ' + (qi + 1) + '/' + t.queue.length + '</b>' +
      '<button class="btn sm ' + (t.medit ? 'primary' : 'dark') + '" data-action="medit">' + ic('wind') + ' ' + tr('Méditation') + '</button></div>' +
      t.queue.map(function (q, i) {
        return '<div class="qi' + (i < qi ? ' done' : i === qi ? ' cur' : '') + '"><span class="qn">' + (i < qi ? ic('check') : (i + 1)) + '</span><span class="ql">' + h(q.label) + '</span><span class="qc">' + (q.done || 0) + '/' + q.n + '</span></div>';
      }).join('') +
      '<div class="row" style="gap:8px;margin-top:10px"><button class="btn primary sm" data-action="qdone">' + ic('check') + ' ' + tr('Tâche terminée') + '</button><button class="btn dark sm" data-action="qopen">' + ic('edit') + '</button><button class="btn dark sm" data-action="qstop">' + tr('Arrêter') + '</button></div></div>';
  }
  function openQueue() {
    var t = timer(), items = (t.queue || []).map(function (q) { return { taskId: q.taskId, label: q.label, n: q.n, done: q.done || 0 }; });
    if (!items.length) items = [];
    var medit = !!t.medit;
    function options(sel) {
      var projs = projectsSorted(), tasks = tasksOn(today()).filter(function (k) { return !k.done; }).sort(byStart);
      return '<option value="">' + tr('Choisis…') + '</option>' +
        (projs.length ? '<optgroup label="' + tr('Mes projets') + '">' + projs.map(function (pj) { return '<option value="p:' + pj.id + '"' + (sel === 'p:' + pj.id ? ' selected' : '') + '>● ' + h(pj.name) + '</option>'; }).join('') + '</optgroup>' : '') +
        (tasks.length ? '<optgroup label="' + tr('Tâches du jour') + '">' + tasks.map(function (k) { return '<option value="' + k.id + '"' + (sel === k.id ? ' selected' : '') + '>' + h(k.title) + '</option>'; }).join('') + '</optgroup>' : '') +
        '<option value="__new">+ ' + tr('Ajouter un projet') + '</option>';
    }
    function rowsHtml() {
      return items.map(function (q, i) {
        return '<div class="qe" data-i="' + i + '"><span class="qn">' + (i + 1) + '</span><select class="input qs">' + options(q.taskId) + '</select>' +
          '<div class="qst"><button data-q="minus">−</button><b>' + q.n + '</b><button data-q="plus">+</button></div>' +
          '<button class="r" data-q="up" aria-label="↑">' + ic('chev', 'up') + '</button><button class="r" data-q="rm" aria-label="' + tr('Retirer') + '">' + ic('x') + '</button></div>';
      }).join('') || '<div class="small muted" style="margin:6px 0 10px">' + tr('Ajoute les tâches dans l’ordre où tu veux les faire.') + '</div>';
    }
    openSheet('<h2>' + tr('Séance enchaînée') + '</h2><div class="small muted" style="margin-bottom:10px">' + tr('Chaque tâche dure le nombre de Pomodoros choisi, puis Tsiaro passe à la suivante.') + '</div>' +
      '<div class="small muted qhead"><span>' + tr('Tâche') + '</span><span>' + tr('Pomodoros') + '</span></div><div id="q-rows"></div>' +
      '<button class="btn dark block" id="q-add">+ ' + tr('Ajouter une tâche') + '</button>' +
      '<div class="row" style="gap:12px;margin:14px 0 6px;align-items:center"><div class="grow"><b>' + tr('Pauses méditation') + '</b><div class="small muted">' + tr('Pendant les pauses, un cercle guide ta respiration (inspire 4 s, expire 6 s).') + '</div></div><button class="toggle' + (medit ? ' on' : '') + '" id="q-med"></button></div>' +
      '<button class="btn primary block" id="q-go">' + ic('check') + ' ' + tr(t.queue ? 'Enregistrer' : 'Commencer la séance') + '</button>', function (sh) {
      var box = sh.querySelector('#q-rows');
      function draw() { box.innerHTML = rowsHtml(); }
      draw();
      sh.querySelector('#q-add').onclick = function () { items.push({ taskId: '', label: '', n: 1, done: 0 }); draw(); };
      sh.querySelector('#q-med').onclick = function () { medit = !medit; this.classList.toggle('on', medit); };
      box.addEventListener('change', function (e) {
        var sel = e.target.closest('.qs'); if (!sel) return; var i = +sel.closest('.qe').getAttribute('data-i');
        if (sel.value === '__new') { sel.value = items[i].taskId || ''; openProject(null, function (pj) { items[i].taskId = 'p:' + pj.id; items[i].label = pj.name; draw(); }); return; }
        items[i].taskId = sel.value; items[i].label = pomoLabel(sel.value);
      });
      box.addEventListener('click', function (e) {
        var b = e.target.closest('[data-q]'); if (!b) return; var i = +b.closest('.qe').getAttribute('data-i'), a = b.getAttribute('data-q');
        if (a === 'plus') items[i].n = Math.min(8, items[i].n + 1);
        else if (a === 'minus') items[i].n = Math.max(1, items[i].n - 1);
        else if (a === 'rm') items.splice(i, 1);
        else if (a === 'up' && i > 0) { var x = items[i]; items[i] = items[i - 1]; items[i - 1] = x; }
        draw();
      });
      sh.querySelector('#q-go').onclick = function () {
        var list = items.filter(function (q) { return q.taskId; });
        if (!list.length) { toast('Ajoute au moins une tâche'); return; }
        var t2 = timer(), was = !!t2.queue;
        t2.queue = list; t2.medit = medit;
        if (!was) { t2.qi = 0; t2.taskId = list[0].taskId; t2.mode = 'work'; t2.running = false; t2.remaining = pomoDur('work'); }
        else { t2.qi = Math.min(t2.qi || 0, list.length - 1); t2.taskId = list[t2.qi].taskId; }
        lset(TKEY, t2); closeSheet();
        if (!was) { pomoStart(); toast(tr('C’est parti') + ' : ' + list[0].label); }
        render();
      };
    });
  }

  function tickFocus() {
    var t = timer();
    if (t.running && Date.now() >= t.endsAt) {
      var wasWork = t.mode === 'work';
      pomoNext(true);
      if (!N) beep(); else N.vibrate(400);
      toast(wasWork ? 'Session terminée. Pause !' : 'Pause terminée. Au travail !');
      if (S.tab === 'focus') render();
      return;
    }
    if (S.tab !== 'focus') return;
    if (S.focusMode === 'chrono') {
      var ce = $('#ctime'), cs = chrono();
      if (ce) ce.innerHTML = chronoText(cs);
      if (!!cs.running !== S.cRun) { S.cRun = !!cs.running; render(); }
      return;
    }
    if (S.focusMode === 'timer') { tickTimer(); return; }
    var left = t.running ? t.endsAt - Date.now() : t.remaining;
    var br = $('#brtx'); if (br) { var ph = (Date.now() / 1000) % 10; var txt = tr(ph < 4 ? 'Inspire…' : 'Expire…'); if (br.textContent !== txt) br.textContent = txt; }
    var el = $('#ptime'), ring = $('#ring');
    if (el) el.textContent = mmss(left);
    if (ring) {
      var C = 2 * Math.PI * 120, total = pomoDur(t.mode);
      ring.setAttribute('stroke-dashoffset', String(C * (1 - Math.max(0, Math.min(1, left / total)))));
    }
  }

  function beep() {
    try {
      var A = window.AudioContext || window.webkitAudioContext, ctx = new A();
      [0, 0.35, 0.7].forEach(function (d) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
        g.gain.setValueAtTime(0.25, ctx.currentTime + d); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + d + 0.3);
        o.start(ctx.currentTime + d); o.stop(ctx.currentTime + d + 0.3);
      });
    } catch (e) { }
  }

  function chrono() {
    if (N && N.chronoState) { try { return JSON.parse(N.chronoState()); } catch (e) { } }
    return lget(CKEY, { running: false, startedAt: 0, acc: 0, laps: [] });
  }
  function chronoCmd(cmd) {
    if (N && N.chronoCmd) { N.chronoCmd(cmd); render(); return; }
    var c = chrono();
    if (cmd === 'toggle') {
      if (c.running) { c.acc += Date.now() - c.startedAt; c.running = false; } else { c.startedAt = Date.now(); c.running = true; }
    } else if (cmd === 'reset') c = { running: false, startedAt: 0, acc: 0, laps: [] };
    else if (cmd === 'lap' && c.running) c.laps.push(chronoMs(c));
    lset(CKEY, c);
    render();
  }
  function chronoMs(c) { return c.acc + (c.running ? Date.now() - c.startedAt : 0); }
  function chronoText(c) {
    var ms = chronoMs(c || chrono()), s = Math.floor(ms / 1000), hh = Math.floor(s / 3600);
    return (hh ? hh + ':' : '') + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60) + '<small>.' + pad(Math.floor(ms % 1000 / 10)) + '</small>';
  }
  function renderChrono() {
    var c = chrono();
    S.cRun = !!c.running;
    var o = '<div class="card"><div class="chrono" id="ctime">' + chronoText() + '</div><div class="controls">' +
      '<button class="btn dark" data-action="creset">↺ Reset</button>' +
      '<button class="btn primary" data-action="ctoggle" style="min-width:140px;height:58px;font-size:18px">' + (c.running ? '❚❚ Pause' : '▶ Démarrer') + '</button>' +
      '<button class="btn dark" data-action="clap"' + (c.running ? '' : ' disabled style="opacity:.4"') + '>' + ic('flag') + ' Tour</button></div>' +
      (N && N.openPanel ? '<button class="link" data-action="panel" data-m="chrono" style="display:block;margin:14px auto 0">↗ ' + tr('Fenêtre flottante') + '</button>' : '') + '</div>';
    if (c.laps.length) {
      o += '<div class="section-title"><h2>Tours</h2></div><div class="card">' + c.laps.map(function (l, i) {
        var prev = i ? c.laps[i - 1] : 0, d = l - prev;
        return '<div class="list-item"><div class="grow">Tour ' + (i + 1) + '</div><span class="muted small" style="margin-right:12px">+' + mmss(d) + '</span><b class="amount">' + mmss(l) + '</b></div>';
      }).reverse().join('') + '</div>';
    }
    return o;
  }

  /* ---------- countdown timer (native when available) ---------- */
  var CDKEY = 'tsiaro.cd';
  function cdState() {
    if (N && N.timerState) { try { return JSON.parse(N.timerState()); } catch (e) { } }
    var c = lget(CDKEY, { running: false, end: 0, left: 0, total: 0 });
    return { running: c.running, remaining: c.running ? Math.max(0, c.end - Date.now()) : c.left, total: c.total };
  }
  function cdCmd(cmd, ms) {
    if (N && N.timerCmd) { N.timerCmd(cmd, ms || 0); render(); return; }
    var c = lget(CDKEY, { running: false, end: 0, left: 0, total: 0 }), now = Date.now();
    if (cmd === 'start') c = { running: true, end: now + ms, left: ms, total: ms };
    else if (cmd === 'pause' && c.running) { c.running = false; c.left = Math.max(0, c.end - now); }
    else if (cmd === 'resume' && !c.running && c.left > 0) { c.running = true; c.end = now + c.left; }
    else if (cmd === 'add') { if (c.running) c.end += ms; else c.left += ms; c.total += ms; }
    else if (cmd === 'cancel' || cmd === 'done') c = { running: false, end: 0, left: 0, total: 0 };
    lset(CDKEY, c);
    render();
  }
  function renderTimer() {
    var c = cdState(), active = c.running || c.remaining > 0, C = 2 * Math.PI * 120;
    S.cdShape = c.running + '' + active;
    var o = '<div class="ring-wrap"><svg viewBox="0 0 270 270"><defs><linearGradient id="gr2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--g1)"/><stop offset="1" style="stop-color:var(--g2)"/></linearGradient></defs>' +
      '<circle cx="135" cy="135" r="120" style="stroke:var(--card2)" stroke-width="16" fill="none"/>' +
      '<circle id="cdring" cx="135" cy="135" r="120" stroke="url(#gr2)" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="' + (active ? 0 : C) + '"/></svg>' +
      '<div class="center"><div class="mode">' + tr(active ? (c.running ? 'En cours' : 'En pause') : 'Minuteur') + '</div><div class="time" id="cdtime">' + mmss(active ? c.remaining : 0) + '</div></div></div>';
    if (active) {
      o += '<div class="controls"><button class="btn dark" data-action="cd-cancel">✕ ' + tr('Annuler') + '</button>' +
        '<button class="btn primary" data-action="cd-pause" style="min-width:140px;height:58px;font-size:18px">' + (c.running ? '❚❚ ' + tr('Pause') : '▶ ' + tr('Reprendre')) + '</button>' +
        '<button class="btn dark" data-action="cd-add">+1 min</button></div>';
    } else {
      o += '<div class="chips" style="justify-content:center;margin:6px 0 14px">' + [1, 5, 10, 15, 30].map(function (m) {
        return '<button class="chip" data-action="cd-preset" data-min="' + m + '" style="min-width:58px">' + m + ' min</button>';
      }).join('') + '</div>' +
        '<div class="card"><div class="row" style="gap:10px"><div class="field" style="margin:0;flex:1"><label>' + tr('Durée personnalisée (minutes)') + '</label><input class="input" id="cd-min" inputmode="numeric" value="20"></div>' +
        '<button class="btn primary" data-action="cd-custom" style="align-self:flex-end">▶ ' + tr('Démarrer') + '</button></div></div>';
    }
    o += '<div class="small muted" style="text-align:center;margin-top:10px">' + tr('À la fin, une petite sonnerie et des vibrations jusqu’à ce que tu l’arrêtes.') + '</div>';
    if (N && N.openPanel) o += '<button class="link" data-action="panel" data-m="timer" style="display:block;margin:14px auto 0">↗ ' + tr('Fenêtre flottante') + '</button>';
    return o;
  }
  function tickTimer() {
    var c = cdState(), active = c.running || c.remaining > 0;
    if (!(N && N.timerState) && c.running && c.remaining <= 0) {
      cdCmd('done'); beep(); toast('Minuteur terminé');
      return;
    }
    if (c.running + '' + active !== S.cdShape) { render(); return; }
    var el = $('#cdtime'), ring = $('#cdring');
    if (el) el.textContent = mmss(c.remaining);
    if (ring && c.total) {
      var C = 2 * Math.PI * 120;
      ring.setAttribute('stroke-dashoffset', String(C * (1 - Math.max(0, Math.min(1, c.remaining / c.total)))));
    }
  }

  /* ---------- SETTINGS ---------- */
  function openSettings() {
    var st = DB.settings(), p = st.pomodoro, stats = DB.stats();
    var hours = function (sel, from, to) { var o = ''; for (var i = from; i <= to; i++) o += '<option value="' + i + '"' + (i === sel ? ' selected' : '') + '>' + pad(i) + ':00</option>'; return o; };
    var num = function (id, v, lab) { return '<div class="field"><label>' + lab + '</label><input class="input" id="' + id + '" inputmode="numeric" value="' + v + '"></div>'; };
    var html = '<h2>Réglages</h2>' +
      '<div class="field"><label>Ton prénom</label><input class="input" id="s-name" value="' + h(st.name) + '" placeholder="Ex. Jane Doe"></div>' +
      '<div class="grid2"><div class="field"><label>Le planning commence à</label><select class="input" id="s-ds">' + hours(st.dayStart, 0, 12) + '</select></div>' +
      '<div class="field"><label>et finit à</label><select class="input" id="s-de">' + hours(st.dayEnd, 13, 23) + '</select></div></div>' +
      '<div class="grid2"><div class="field"><label>Rappel par défaut</label><select class="input" id="s-rem">' + reminderOptions(st.defaultReminder) + '</select></div>' +
      '<div class="field"><label>Monnaie</label><select class="input" id="s-cur">' + CURRENCIES.map(function (c) {
        return '<option value="' + c[0] + '"' + (st.currency === c[0] ? ' selected' : '') + '>' + c[1] + '</option>';
      }).join('') + '</select></div></div>' +
      '<div class="small muted" style="margin:-6px 4px 12px">Les montants déjà saisis ne sont pas convertis.</div>' +
      '<div class="field"><label>Thème</label><div class="chips" id="s-theme">' + THEMES.map(function (t) {
        return '<button class="chip ' + ((st.theme === 'day' ? 'day' : 'night') === t[0] ? 'on' : '') + '" data-th="' + t[0] + '">' + t[1] + '</button>';
      }).join('') + '</div></div>' +
      '<div class="field"><label>Créneaux du planning</label><div class="chips" id="s-slot">' + [15, 30].map(function (v) {
        return '<button class="chip ' + (SLOT() === v ? 'on' : '') + '" data-v="' + v + '">' + v + ' min</button>';
      }).join('') + '</div></div>' +
      '<div class="field"><label>Taille du texte</label><div class="chips" id="s-font">' + FONTS.map(function (f) {
        return '<button class="chip ' + ((st.fontSize || 'm') === f[0] ? 'on' : '') + '" data-v="' + f[0] + '" style="font-size:' + f[2] + 'px">' + f[1] + '</button>';
      }).join('') + '</div></div>' +
      '<div class="field"><label>Langue</label><select class="input" id="s-lang"><option value="fr"' + (st.lang !== 'en' ? ' selected' : '') + '>Français</option><option value="en"' + (st.lang === 'en' ? ' selected' : '') + '>English</option></select></div>' +
      '<div class="section-title"><h2>Pomodoro (minutes)</h2></div><div class="grid2">' + num('s-pw', p.work, 'Travail') + num('s-ps', p.short, 'Pause courte') + num('s-pl', p.long, 'Pause longue') + num('s-pe', p.every, 'Pause longue tous les') + '</div>' +
      '<button class="btn primary block" id="s-save">Enregistrer les réglages</button>' +
      '<button class="btn dark block" data-g="1" id="s-guide" style="margin-top:10px">' + ic('book') + ' ' + tr('Guide d’utilisation') + '</button>' +
      '<button class="btn dark block" id="s-news" style="margin-top:10px">' + ic('star') + ' ' + tr('Nouveautés de la version') + '</button>' +
      '<button class="btn dark block" id="s-trash" style="margin-top:10px">' + ic('trash') + ' ' + tr('Corbeille (7 jours)') + '</button>' +
      '<div class="section-title"><h2>' + tr('Verrouillage') + '</h2></div><div class="card" id="s-lockcard">' + lockCardHtml() + '</div>' +
      '<div class="section-title"><h2>Alarmes : vérification</h2></div><div class="card" id="s-status"></div>' +
      '<button class="btn dark block" id="s-test">' + ic('bell') + ' Tester une alarme (dans 10 secondes)</button>' +
      '<div class="section-title"><h2>' + tr('Synchronisation') + '</h2></div><div class="card" id="s-sync">' + syncCardHtml() + '</div>' +
      '<div class="section-title"><h2>Sauvegarde</h2></div><div class="card"><div class="small muted" style="margin-bottom:12px">Tes données restent sur cet appareil. Fais une sauvegarde de temps en temps (et avant de changer de téléphone). Tu peux aussi l’importer sur ta tablette pour copier tes données.</div>' +
      '<div class="row"><button class="btn primary sm" id="s-exp" style="flex:1">' + ic('download') + ' Exporter</button><button class="btn dark sm" id="s-imp" style="flex:1">' + ic('upload') + ' Importer</button></div>' +
      '<div class="small muted" style="margin-top:12px">' + stats.tasks + ' tâches · ' + stats.transactions + ' opérations · ' + stats.routines + ' routines · ' + Math.round(stats.bytes / 1024) + ' Ko</div>' +
      '<div class="small muted">' + (stats.backend === 'idb' ? tr('Stockage : base interne 2.0') : tr('Stockage : ancien mode (localStorage)')) + '</div>' +
      '<div class="row" style="margin-top:14px;align-items:center"><div class="grow" style="flex:1"><div style="font-weight:700">' + tr('Sauvegarde automatique') + '</div><div class="small muted">' + tr('Chaque semaine, dans Téléchargements/Tsiaro') + '</div>' +
      (st.lastAutoBackup ? '<div class="small muted">' + tr('Dernière') + ' : ' + st.lastAutoBackup + '</div>' : '') + '</div>' +
      '<button class="toggle ' + (st.autoBackup !== false ? 'on' : '') + '" id="s-auto"></button></div></div>' +
      '<div class="section-title"><h2>Effacer mes données</h2></div><div class="card"><div class="small muted" style="margin-bottom:12px">Suppression définitive. Pense à exporter une sauvegarde avant.</div>' +
      '<div style="display:grid;gap:8px"><button class="btn danger sm" data-wipe="money">' + ic('trash') + ' Effacer seulement l’argent (comptes et prêts compris)</button>' +
      '<button class="btn danger sm" data-wipe="tasks">' + ic('trash') + ' Effacer seulement les tâches et routines</button>' +
      '<button class="btn danger sm" data-wipe="meds">' + ic('trash') + ' Effacer seulement les rappels médicaux</button>' +
      '<button class="btn danger sm" data-wipe="all">' + ic('trash') + ' Tout effacer (remise à zéro)</button></div></div>' +
      '<div class="small muted" style="text-align:center;margin:18px 0 4px">Tsiaro ' + VERSION + ' · Synchronisation : bientôt</div>';
    openSheet(html, function (sh) {
      var g = function (s) { return sh.querySelector(s); };
      drawStatus(g('#s-status'));
      drawSyncCard();
      g('#s-guide').onclick = openGuide;
      g('#s-news').onclick = function () { openNews(true); };
      g('#s-trash').onclick = function () { closeSheet(); openTrash(); };
      wireLockCard();
      g('#s-slot').onclick = function (e) {
        var b = e.target.closest('[data-v]'); if (!b) return;
        Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('on', c === b); });
        S.scrolled = null;
        DB.setSettings({ slotMin: +b.getAttribute('data-v') });
      };
      g('#s-font').onclick = function (e) {
        var b = e.target.closest('[data-v]'); if (!b) return;
        Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('on', c === b); });
        DB.setSettings({ fontSize: b.getAttribute('data-v') });
        applyTheme();
      };
      g('#s-auto').onclick = function () {
        var on = DB.settings().autoBackup === false;
        this.classList.toggle('on', on);
        DB.setSettings({ autoBackup: on });
      };
      g('#s-theme').onclick = function (e) {
        var b = e.target.closest('[data-th]'); if (!b) return;
        Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('on', c === b); });
        DB.setSettings({ theme: b.getAttribute('data-th') });
        applyTheme();
      };
      g('#s-save').onclick = function () {
        var ds = +g('#s-ds').value, de = +g('#s-de').value;
        var int = function (id, d) { var v = parseInt(g(id).value, 10); return v > 0 && v < 181 ? v : d; };
        DB.setSettings({
          name: g('#s-name').value.trim(), dayStart: ds, dayEnd: de, defaultReminder: readRem(g('#s-rem').value),
          currency: g('#s-cur').value || 'Ar', lang: g('#s-lang').value,
          pomodoro: { work: int('#s-pw', 25), short: int('#s-ps', 5), long: int('#s-pl', 15), every: Math.min(int('#s-pe', 4), 12) }
        });
        var t = timer(); if (!t.running) { t.remaining = pomoDur(t.mode); lset(TKEY, t); }
        if (g('#s-lang').value !== I18N.lang) { if (N && N.setLang) N.setLang(g('#s-lang').value); location.reload(); return; }
        S.scrolled = null;
        closeSheet();
        toast('Réglages enregistrés');
      };
      g('#s-test').onclick = function () {
        if (N) { N.testAlarm(10); toast('Alarme dans 10 s. Tu peux verrouiller l’écran.'); }
        else { toast('Test disponible dans l’app Android.'); setTimeout(beep, 10000); }
      };
      g('#s-exp').onclick = function () {
        var bytes = new TextEncoder().encode(JSON.stringify(DB.exportAll()));
        saveFile('Tsiaro-sauvegarde-' + today() + '.json', bytes, 'application/json');
      };
      g('#s-imp').onclick = function () { $('#importFile').click(); };
      Array.prototype.forEach.call(sh.querySelectorAll('[data-wipe]'), function (btn) {
        btn.onclick = function () {
          var w = btn.getAttribute('data-wipe');
          var what = { money: 'toutes tes dépenses, entrées, comptes et prêts', tasks: 'toutes tes tâches, routines et sessions de focus', meds: 'tous tes rappels médicaux et leur historique', all: 'TOUTES tes données et tes réglages' }[w];
          if (!confirm(tr('Effacer ' + what + ' ? Impossible de revenir en arrière.'))) return;
          if (!confirm(tr('Dernière confirmation : on efface vraiment ?'))) return;
          if (w === 'all') {
            if (N) N.setAlarms('[]');
            if (N && N.gSignOut) N.gSignOut();   // 2.0: otherwise the Drive copy would come back at the next sync
            DB.wipeAll();
            location.reload();
            return;
          }
          DB.clear(w === 'money' ? ['transactions', 'accounts', 'transfers', 'loans'] : w === 'meds' ? ['meds', 'medLogs'] : ['tasks', 'routines', 'routineChecks', 'focus']);
          closeSheet();
          toast('Données effacées');
        };
      });
    });
  }

  function drawStatus(el) {
    if (N && N.web) { N.drawStatus(el); return; }   // web version (PWA): notification permission only
    if (!N) { el.innerHTML = '<div class="small muted">La vérification se fait dans l’app Android.</div>'; return; }
    var s = {};
    try { s = JSON.parse(N.status()); } catch (e) { }
    var rows = [
      ['notifications', 'Notifications autorisées', s.notifications],
      ['exact', 'Alarmes à l’heure exacte', s.exact],
      ['fullscreen', 'Alarme en plein écran', s.fullscreen],
      ['battery', 'Pas de limite batterie', s.battery],
      ['overlay', 'Fenêtres flottantes par-dessus les autres apps', s.overlay]
    ];
    var brand = String(s.brand || '').toLowerCase();
    var xiaomi = /xiaomi|redmi|poco/.test(brand), samsung = /samsung/.test(brand);
    if (xiaomi) rows.push(['autostart', 'Démarrage automatique (Xiaomi / Redmi)', false]);
    el.innerHTML = rows.map(function (r) {
      return '<div class="status-row"><span class="' + (r[2] ? 'ok' : 'ko') + '">' + (r[2] ? '✓' : '!') + '</span><div class="grow" style="flex:1">' + r[1] + '</div>' +
        (r[2] ? '' : '<button class="btn primary sm" data-fix="' + r[0] + '">Régler</button>') + '</div>';
    }).join('') +
      (samsung ? '<div class="small muted" style="padding-top:8px">Samsung : Paramètres > Batterie > Limites d’utilisation en arrière-plan > Applications jamais en veille > ajoute Tsiaro.</div>' :
       xiaomi ? '<div class="small muted" style="padding-top:8px">Xiaomi / Redmi : active « Démarrage automatique » et mets la batterie en « Pas de restrictions ».</div>' :
       s.battery ? '' : '<div class="small muted" style="padding-top:8px">Sur certains téléphones (Xiaomi, Tecno, Infinix, Samsung…), mets Tsiaro en « Pas de restriction » dans la batterie, sinon les alarmes peuvent être bloquées.</div>');
    el.onclick = function (e) {
      var b = e.target.closest('[data-fix]'); if (!b) return;
      N.openSettings(b.getAttribute('data-fix'));
    };
  }

  function onboarding() {
    var html = '<div style="text-align:center;padding:6px 0 4px"><div class="logo" style="width:64px;height:64px;margin:0 auto 14px;border-width:5px"></div>' +
      '<h2 style="font-size:26px;margin-bottom:6px">Bienvenue sur <span style="color:var(--y1)">Tsiaro</span></h2>' +
      '<div class="muted">Ton planning, tes tâches, ton argent et ton focus. Tout marche sans internet.</div></div>' +
      '<div class="seg" id="o-lang" style="margin-top:16px"><button data-l="fr" class="' + (I18N.lang === 'fr' ? 'on' : '') + '">Français</button><button data-l="en" class="' + (I18N.lang === 'en' ? 'on' : '') + '">English</button></div>' +
      '<div class="field" style="margin-top:4px"><label>Comment tu t’appelles ?</label><input class="input" id="o-name" placeholder="Ton prénom"></div>' +
      '<div class="card"><b>Pour que les alarmes sonnent :</b><div class="small muted" style="margin:6px 0 10px">Autorise les notifications. Ensuite, teste une alarme dans les réglages ' + ic('gear') + '.</div><div id="o-status"></div></div>' +
      '<button class="btn primary block" id="o-go">Commencer</button>' +
      (gOn() ? '<button class="btn dark block" id="o-restore" style="margin-top:10px">' + ic('cloud') + ' ' + tr('J’ai déjà Tsiaro : récupérer mes données (Google)') + '</button>' : '') +
      '<button class="btn dark block" id="o-guide" style="margin-top:10px">' + ic('book') + ' ' + tr('Comment ça marche ?') + '</button>';
    openSheet(html, function (sh) {
      drawStatus(sh.querySelector('#o-status'));
      sh.querySelector('#o-lang').onclick = function (e) {
        var b = e.target.closest('[data-l]'); if (!b || b.getAttribute('data-l') === I18N.lang) return;
        DB.setSettings({ lang: b.getAttribute('data-l') });
        if (N && N.setLang) N.setLang(b.getAttribute('data-l'));
        location.reload();
      };
      sh.querySelector('#o-guide').onclick = openGuide;
      if (sh.querySelector('#o-restore')) sh.querySelector('#o-restore').onclick = gSignIn;
      sh.querySelector('#o-go').onclick = function () {
        DB.setSettings({ name: sh.querySelector('#o-name').value.trim(), onboarded: true, seenVersion: VERSION });
        closeSheet();
      };
    });
  }

  /* ---------- 2.0 SYNC: Google Drive (hidden app folder, only Tsiaro can read it) ---------- */
  var SY = { busy: false, again: false, manual: false, res: null, ui: null };
  var SY_LAST = 'tsiaro.sync.last';
  function gOn() { return !!(N && N.gStatus); }
  function gStat() { try { return gOn() ? JSON.parse(N.gStatus()) : {}; } catch (e) { return {}; } }
  function syncAuto() { return DB.settings().syncAuto !== false; }
  function syncLast() { return +(localStorage.getItem(SY_LAST) || 0); }
  function syncErr(code) {
    var m = {
      offline: 'Pas de connexion internet. Tes données restent sur l’appareil, on réessaiera plus tard.',
      relogin: 'Google demande de te reconnecter.',
      denied: 'Connexion annulée.',
      quota: 'Ton Google Drive est plein.',
      nobrowser: 'Aucun navigateur trouvé pour la connexion Google.',
      state: 'La connexion a expiré, réessaie.',
      norefresh: 'Google n’a pas donné l’accès durable. Réessaie la connexion.',
      noscope: 'Tsiaro n’a pas reçu l’accès à son dossier Drive. Reconnecte-toi et coche bien la case « Google Drive » sur la page de Google.',
      api: 'Le service Google Drive n’est pas activé pour Tsiaro. Préviens le créateur de l’app.',
      busy: 'Google est surchargé, réessaie dans quelques minutes.',
      noclient: 'La connexion Google n’est pas encore réglée pour la version web.'
    }[code];
    return m || (tr('Erreur de synchronisation') + ' (' + code + ')');
  }
  function fmtStamp(ms) {
    if (!ms) return tr('jamais');
    var d = new Date(ms);
    return (d.toDateString() === new Date().toDateString() ? tr('aujourd’hui') : pad(d.getDate()) + '/' + pad(d.getMonth() + 1)) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function gSignIn() {
    if (!gOn()) { toast('Disponible dans l’app Android.'); return; }
    toast('Ouverture de Google…');
    N.gSignIn();
  }
  /** pull the Drive copy, merge it, then send the merged copy back */
  function syncNow(manual) {
    if (!gOn() || !gStat().signed) return;
    if (SY.busy) { SY.again = true; SY.manual = SY.manual || !!manual; return; }
    SY.busy = true; SY.manual = !!manual; SY.res = null;
    drawSyncCard(); syncSpin();
    N.gPull();
  }
  function syncDone(ok, info) {
    SY.busy = false;
    if (ok) localStorage.setItem(SY_LAST, String(Date.now()));
    var r = SY.res;
    if (ok && SY.manual) toast(r && (r.added + r.updated) ? tr('Synchronisé') + ' : ' + (r.added + r.updated) + ' ' + tr('éléments reçus') : 'Synchronisé ✓');
    if (!ok && (SY.manual || info === 'relogin' || info === 'quota' || info === 'noscope')) { if (info === 'noscope') alert(tr(syncErr(info))); else toast(syncErr(info)); }
    SY.manual = false;
    drawSyncCard(); syncSpin();
    if (SY.again) { SY.again = false; setTimeout(function () { syncNow(false); }, 400); }
  }
  /** 2.0 sync: the same account created on two devices (Espèces, BNI, MVola...) becomes one.
      Same result on every device: the oldest copy is kept, the entries of the others move to it. */
  function accKey(a) {
    if (a.kind === 'cash') return 'cash';
    return (a.kind || '') + '|' + String(a.name || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  }
  function dedupAccounts() {
    var groups = {}, merged = 0;
    DB.all('accounts').forEach(function (a) { (groups[accKey(a)] = groups[accKey(a)] || []).push(a); });
    Object.keys(groups).forEach(function (k) {
      var g = groups[k].sort(function (x, y) { return (x.createdAt || 0) - (y.createdAt || 0) || (x.id < y.id ? -1 : 1); });
      if (g.length < 2) return;
      var keep = g[0];
      g.slice(1).forEach(function (d) {
        // two accounts with the same name made on the SAME device are on purpose: leave them (except Espèces)
        if (k !== 'cash' && d.device && keep.device && d.device === keep.device) return;
        var move = function (coll, fields) {
          DB.all(coll).forEach(function (r) {
            var patch = null;
            fields.forEach(function (f) { if (r[f] === d.id) { patch = patch || { id: r.id }; patch[f] = keep.id; } });
            if (patch) DB.put(coll, patch);
          });
        };
        move('transactions', ['account']); move('transfers', ['from', 'to']); move('loans', ['account']); move('fixed', ['account']);
        if (!(+keep.opening) && +d.opening) DB.put('accounts', { id: keep.id, opening: d.opening, openingDate: d.openingDate });
        DB.remove('accounts', d.id);
        merged++;
      });
      if (k === 'cash' && !keep.locked) DB.put('accounts', { id: keep.id, locked: true });
    });
    if (merged) adoptOrphans();
    return merged;
  }
  function applyRemote(txt) {
    if (!txt) return null;
    var remote = JSON.parse(txt);
    var res = DB.mergeSync(remote);
    if (res.touched.length) {
      dedupAccounts();
      if (res.touched.indexOf('settings') >= 0) { applyTheme(); }
      // restoring on a new device: skip the welcome screen
      if (document.getElementById('o-go')) { if (!DB.settings().onboarded) DB.setSettings({ onboarded: true }); DB.setSettings({ seenVersion: VERSION }); closeSheet(); showHome(); }
      S.scrolled = null;
      if (!S.sheets.length) render();
      syncAlarms(); pushMoneySummary(); pushCal();
    }
    return res;
  }
  window.tsiaroG = function () {
    var evs = [];
    try { evs = JSON.parse(N.gEvents()); } catch (e) { return; }
    evs.forEach(function (s) {
      var ev; try { ev = JSON.parse(s); } catch (e) { return; }
      if (ev.k === 'signin') {
        if (ev.ok) { toast(tr('Connecté') + (ev.i ? ' : ' + ev.i : '')); SY.busy = false; syncNow(true); }
        else if (ev.i === 'noscope') alert(tr(syncErr(ev.i)));
        else toast(syncErr(ev.i));
        drawSyncCard(); syncSpin();
      } else if (ev.k === 'pull') {
        if (!ev.ok) return syncDone(false, ev.i);
        try { SY.res = applyRemote(N.gTake()); }
        catch (e) { console.error(e); return syncDone(false, 'fichier'); }
        DB.flush();
        N.gPush(JSON.stringify(DB.syncPayload()));
      } else if (ev.k === 'push') syncDone(ev.ok, ev.i);
    });
  };
  function syncCardHtml() {
    if (!gOn()) return '<div class="small muted">' + tr('La synchronisation se fait dans l’app Android.') + '</div>';
    var st = gStat();
    if (!st.signed) return '<div class="small muted" style="margin-bottom:12px">' + tr('Connecte ton compte Google pour retrouver tes données sur ta tablette ou un nouveau téléphone. Tsiaro range une copie dans un dossier caché de ton Google Drive, que toi seul et Tsiaro pouvez lire. Les rappels médicaux restent sur cet appareil.') + '</div>' +
      '<div class="small" style="margin-bottom:12px;padding:10px 12px;border-radius:12px;background:var(--card2)">' + tr('Sur la page de Google, laisse cochée la case « Google Drive » : sans elle, la synchro ne peut pas marcher.') + '</div>' +
      '<button class="btn primary block" id="sy-in">' + ic('cloud') + ' ' + tr('Se connecter avec Google') + '</button>';
    return '<div style="font-weight:700" data-notr>' + h(st.email || 'Google') + '</div>' +
      '<div class="small muted">' + (SY.busy ? tr('Synchronisation en cours…') : tr('Dernière synchro') + ' : ' + fmtStamp(syncLast())) + '</div>' +
      '<div class="row" style="margin-top:12px;align-items:center"><div class="grow" style="flex:1"><div style="font-weight:700">' + tr('Synchro automatique') + '</div><div class="small muted">' + tr('À l’ouverture et quand tu quittes l’app') + '</div></div>' +
      '<button class="toggle ' + (syncAuto() ? 'on' : '') + '" id="sy-auto"></button></div>' +
      '<div class="row" style="margin-top:12px"><button class="btn primary sm" id="sy-now" style="flex:1"' + (SY.busy ? ' disabled' : '') + '>' + ic('sync') + ' ' + tr('Synchroniser maintenant') + '</button>' +
      '<button class="btn dark sm" id="sy-out" style="flex:1">' + tr('Se déconnecter') + '</button></div>';
  }
  function drawSyncCard() {
    var el = document.getElementById('s-sync'); if (!el) return;
    el.innerHTML = syncCardHtml();
    var g = function (s) { return el.querySelector(s); };
    if (g('#sy-in')) g('#sy-in').onclick = gSignIn;
    if (g('#sy-now')) g('#sy-now').onclick = function () { syncNow(true); };
    if (g('#sy-auto')) g('#sy-auto').onclick = function () { DB.setSettings({ syncAuto: !syncAuto() }); drawSyncCard(); };
    if (g('#sy-out')) g('#sy-out').onclick = function () {
      if (!confirm(tr('Se déconnecter de Google ? Tes données restent sur cet appareil et dans ton Drive.'))) return;
      N.gSignOut(); localStorage.removeItem(SY_LAST);
      setTimeout(drawSyncCard, 300);
    };
  }
  /** the sync buttons (header and home): sync now, or open the settings to sign in first */
  function syncButton() {
    if (!gOn()) { toast('Disponible dans l’app Android.'); return; }
    if (!gStat().signed) { hideHome(); openSettings(); setTimeout(function () { var c = document.getElementById('s-sync'); if (c) c.scrollIntoView({ block: 'center' }); }, 250); toast('Connecte d’abord ton compte Google'); return; }
    syncNow(true);
  }
  function syncSpin() { Array.prototype.forEach.call(document.querySelectorAll('.syncbtn'), function (b) { b.classList.toggle('spin', SY.busy); }); }
  /** automatic: at start, when coming back after 2 min, when leaving with unsent changes, every 10 min if changed */
  function syncMaybe(reason) {
    if (!gOn() || !syncAuto() || SY.busy) return;
    var st = gStat(); if (!st.signed) return;
    var last = syncLast(), changedSince = DB.savedAt() > last;
    if (reason === 'leave' ? changedSince : (Date.now() - last > 120000 || (reason === 'tick' && changedSince))) syncNow(false);
  }

  /* ---------- FAB ---------- */
  function fab() {
    var d = S.tab === 'calendar' ? S.calSel : S.date;
    if (S.tab === 'routines') { if (S.rmode === 'meds') openMed(null); else openRoutine(null); return; }
    if (S.tab === 'money' && S.moneyMode === 'loans') { openLoan(null); return; }
    var html = '<h2>Ajouter</h2><div style="display:grid;gap:10px">' +
      '<button class="btn primary block" data-q="task" style="height:60px;font-size:17px">' + ic('edit') + ' Une tâche</button>' +
      '<button class="btn dark block" data-q="out" style="height:60px;font-size:17px">− Une dépense</button>' +
      '<button class="btn dark block" data-q="in" style="height:60px;font-size:17px">+ Une entrée d’argent</button>' +
      '<button class="btn dark block" data-q="routine" style="height:60px;font-size:17px">↻ Une routine</button></div>';
    openSheet(html, function (sh) {
      sh.onclick = function (e) {
        var b = e.target.closest('[data-q]'); if (!b) return;
        var q = b.getAttribute('data-q');
        closeSheet();
        if (q === 'task') openTask(null, { date: d, start: nextSlot(d), end: fromMin(Math.min(toMin(nextSlot(d)) + 30, 1410)) });
        else if (q === 'routine') openRoutine(null);
        else openTx(null, { type: q, date: S.tab === 'money' ? today() : d });
      };
    });
  }
  function nextSlot(d) {
    if (d !== today()) return '08:00';
    var n = new Date(), m = n.getHours() * 60 + n.getMinutes();
    m = Math.min(Math.ceil(m / SLOT()) * SLOT(), 1410);
    return fromMin(m);
  }

  /* ---------- alarms sync with Android ---------- */
  var alarmTimer = null;
  function syncAlarms() {
    if (!N) return;
    clearTimeout(alarmTimer);
    alarmTimer = setTimeout(function () {
      var defs = [], now = Date.now(), horizon = now + 60 * 86400000;
      DB.all('tasks').forEach(function (t) {
        if (t.done || !t.start || t.reminder === null || t.reminder === undefined) return;
        var p = t.date.split('-'), hm = t.start.split(':');
        var at = new Date(+p[0], +p[1] - 1, +p[2], +hm[0], +hm[1]).getTime() - t.reminder * 60000;
        if (at <= now || at > horizon) return;
        var sub = (t.subtasks || []).filter(function (x) { return !x.done; }).length;
        defs.push({ id: 't:' + t.id, title: t.title, body: t.start + (t.end ? '–' + t.end : '') + (t.reminder ? (EN ? ' · in ' : ' · dans ') + t.reminder + ' min' : '') + (sub ? ' · ' + sub + (EN ? ' subtask(s)' : ' sous-tâche(s)') : ''), at: at });
      });
      DB.all('routines').forEach(function (r) {
        if (r.active === false || r.reminder === null || r.reminder === undefined || !r.start || !(r.days || []).length) return;
        var m = toMin(r.start) - r.reminder, days = r.days.slice();
        if (m < 0) { m += 1440; days = days.map(function (w) { return (w + 6) % 7; }); }
        defs.push({ id: 'r:' + r.id, title: r.title, body: '↻ Routine · ' + r.start + (r.end ? '–' + r.end : ''), days: days, h: Math.floor(m / 60), m: m % 60 });
      });
      DB.all('meds').forEach(function (m) {
        if (m.active === false || !(m.times || []).length) return;
        var days = (m.days && m.days.length) ? m.days.slice() : [0, 1, 2, 3, 4, 5, 6];
        var from = m.from ? parse(m.from).getTime() : 0, until = m.until ? parse(m.until).getTime() + 86400000 - 1 : 0;
        if (until && until < now) return;
        m.times.forEach(function (tm) {
          var hm = tm.split(':');
          defs.push({ id: 'm:' + m.id + ':' + tm, kind: 'med', medId: m.id, time: tm, title: m.name,
            body: [m.dose, mealL(m.meal), m.note].filter(Boolean).join(' · '), days: days, h: +hm[0], m: +hm[1], from: from, until: until });
        });
      });
      DB.all('loans').forEach(function (l) {
        var st = loanState(l); if (st.done || !st.next) return;
        var p = st.next.split('-'), at = new Date(+p[0], +p[1] - 1, +p[2], 8, 0).getTime();
        if (at <= now || at > horizon) return;
        defs.push({ id: 'l:' + l.id, title: (EN ? 'Loan instalment: ' : 'Mensualité : ') + l.name, body: money(st.M) + (l.account ? ' · ' + accName(l.account) : ''), at: at });
      });
      defs.sort(function (a, b) { return (a.at || 0) - (b.at || 0); });
      try { N.setAlarms(JSON.stringify(defs.slice(0, 400))); } catch (e) { console.error(e); }
    }, 300);
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var tab = e.target.closest('[data-tab]');
    if (tab) { setTab(tab.getAttribute('data-tab')); return; }
    var el = e.target.closest('[data-action]');
    if (!el) return;
    if (el.closest('.sheet, .full') && !['tx-open'].includes(el.getAttribute('data-action'))) return;
    var a = el.getAttribute('data-action'), id = el.getAttribute('data-id'), d = el.getAttribute('data-d');
    switch (a) {
      case 'settings': openSettings(); break;
      case 'sync': syncButton(); break;
      case 'recap': openRecap(S.month); break;
      case 'fab': if (S.tab === 'notes') notesMenu(el); else fab(); break;
      case 'search': openSearch(); break;
      case 'proj-open': openProject(id, function () { render(); }); break;
      case 'home': showHome(); break;
      case 'dayprev': S.date = addDays(S.date, -1); S.scrolled = null; render(); break;
      case 'daynext': S.date = addDays(S.date, 1); S.scrolled = null; render(); break;
      case 'daytoday': S.date = today(); S.scrolled = null; render(); break;
      case 'pickday': S.date = d; S.scrolled = null; render(); break;
      case 'slot': openTask(null, { date: S.date, start: el.getAttribute('data-t'), end: fromMin(Math.min(toMin(el.getAttribute('data-t')) + 30, 1440)) }); break;
      case 'toggle': e.stopPropagation(); toggleItem(el.getAttribute('data-kind'), id, d); break;
      case 'open': openSummary(el.getAttribute('data-kind'), id, d || S.date); break;
      case 'tx-open': break; // 1.5.0: the item does nothing, its arrow opens the bubble
      case 'pop': e.stopPropagation(); if (POP && POP._key === a + el.getAttribute('data-kind') + id) { closePop(); break; } popFor(el.getAttribute('data-kind'), id, d, el); if (POP) POP._key = a + el.getAttribute('data-kind') + id; break;
      case 'note-open': openNote(id); break;
      case 'notes-new': newFreeNote(); break;
      case 'fabn': fabNotes(el); break;
      case 'tx-new': openTx(null, { date: S.date }); break;
      case 'money-day': S.tab = 'money'; S.moneyMode = 'week'; S.weekStart = mondayOf(S.date); render(); break;
      case 'calprev': S.calMonth = addMonths(S.calMonth, -1); render(); break;
      case 'calnext': S.calMonth = addMonths(S.calMonth, 1); render(); break;
      case 'calpick': S.calSel = d; if (monthKey(d) !== S.calMonth) S.calMonth = monthKey(d); render(); break;
      case 'calopen': S.date = S.calSel; setTab('day'); break;
      case 'calpick-money': S.date = d; setTab('day'); break;
      case 'mmode': S.moneyMode = el.getAttribute('data-m'); render(); break;
      case 'acc-new': openAccount(null); break;
      case 'fx-new': openFixed(null); break;
      case 'fx-edit': openFixed(el.getAttribute('data-id')); break;
      case 'fx-ok': { var fx1 = DB.get('fixed', el.getAttribute('data-id')); if (fx1) { fixedBook(fx1, el.getAttribute('data-m')); toast(fx1.type === 'in' ? 'Entrée enregistrée' : 'Dépense enregistrée'); } render(); break; }
      case 'fx-skip': { var fx2 = DB.get('fixed', el.getAttribute('data-id')); if (fx2) { fixedSkip(fx2, el.getAttribute('data-m')); toast(tr('Pas ce mois-ci')); } render(); break; }
      case 'fx-amt': { var fx3 = DB.get('fixed', el.getAttribute('data-id')); if (fx3) fixedAmount(fx3, el.getAttribute('data-m')); break; }
      case 'fx-all': fixedDue().forEach(function (x) { if (x.f.mode !== 'auto') fixedBook(x.f, x.mk); }); toast(tr('Tout est confirmé')); render(); break;
      case 'acc-open': accountDetail(id); break;
      case 'acc-check': openReconcile(id); break;
      case 'tf-new': openTransfer(null); break;
      case 'tf-open': openTransfer(id); break;
      case 'chart-pt': chartPoint(+el.getAttribute('data-i')); break;
      case 'loan-new': openLoan(null); break;
      case 'loan-open': loanDetail(id); break;
      case 'loan-pay': e.stopPropagation(); payLoan(id); break;
      case 'fx-toggle': S.fxOpen = !S.fxOpen; render(); break;
      case 'loan-paymm': e.stopPropagation(); (function () { var l = DB.get('loans', id); if (l && l.contact) payMenu(el, l.contact, loanState(l).M); })(); break;
      case 'loan-msg': e.stopPropagation(); (function () {
        var l = DB.get('loans', id); if (!l || !l.contact) return; var s = loanState(l);
        var txt = tr('Bonjour') + (firstName(l.contact) ? ' ' + firstName(l.contact) : '') + ', ' + (s.done ? tr('le prêt') + ' « ' + l.name + ' » ' + tr('est entièrement remboursé. Merci !')
          : tr('la mensualité de') + ' ' + plainMoney(s.M) + ' (' + l.name + ') ' + tr('est prévue le') + ' ' + fr(s.next, { day: 'numeric', month: 'long' }) + '.');
        contactMsgMenu(el, l.contact, txt);
      })(); break;
      case 'sim-loan': simLoan(); break;
      case 'sim-save': simSave(); break;
      case 'guide': openGuide(); break;
      case 'wprev': S.weekStart = addDays(S.weekStart, -7); render(); break;
      case 'wnext': S.weekStart = addDays(S.weekStart, 7); render(); break;
      case 'mprev': S.month = addMonths(S.month, -1); render(); break;
      case 'mnext': S.month = addMonths(S.month, 1); render(); break;
      case 'gotoweek': S.moneyMode = 'week'; S.weekStart = mondayOf(d); render(); break;
      case 'export': exportMonth(S.month); break;
      case 'cat-detail': catDetail(el.getAttribute('data-cat'), el.getAttribute('data-type')); break;
      case 'rates-refresh': e.stopPropagation(); refreshRates(true); break;
      case 'rates-open': openConverter(); break;
      case 'routine-open': openRoutine(id); break;
      case 'routine-toggle': var r = DB.get('routines', id); if (r) DB.put('routines', { id: id, active: r.active === false }); break;
      case 'routine-template': routineTemplate(); break;
      case 'rmode': S.rmode = el.getAttribute('data-m'); render(); break;
      case 'aview': { var av = el.getAttribute('data-m'); closePop(); if (av === 'meds' || av === 'routines') { S.rmode = av === 'meds' ? 'meds' : 'routines'; S.tab = 'routines'; } else { S.tab = av; if (av === 'day') S.scrolled = null; } view.scrollTop = 0; render(); break; }
      case 'med-new': openMed(null); break;
      case 'med-open': openMed(id); break;
      case 'med-del': deleteMed(id); break;
      case 'med-toggle': var md = DB.get('meds', id); if (md) DB.put('meds', { id: id, active: md.active === false }); break;
      case 'med-export': exportMeds(); break;
      case 'stock-open': S.tab = 'routines'; S.rmode = 'meds'; setTab('routines'); break;
      case 'fmode': S.focusMode = el.getAttribute('data-m'); render(); break;
      case 'pmode': var t = timer(); if (N) N.cancelAlarm('pomodoro'); t.mode = el.getAttribute('data-m'); t.running = false; t.remaining = pomoDur(t.mode); lset(TKEY, t); render(); break;
      case 'ptoggle': if (timer().running) pomoPause(); else pomoStart(); render(); break;
      case 'preset': var t2 = timer(); if (N) N.cancelAlarm('pomodoro'); t2.running = false; t2.remaining = pomoDur(t2.mode); lset(TKEY, t2); render(); break;
      case 'pskip': pomoNext(false); render(); break;
      case 'qopen': openQueue(); break;
      case 'qdone': queueDoneNow(); render(); break;
      case 'qstop': var t3 = timer(); t3.queue = null; t3.qi = 0; lset(TKEY, t3); toast('Séance arrêtée'); render(); break;
      case 'medit': var t4 = timer(); t4.medit = !t4.medit; lset(TKEY, t4); toast(t4.medit ? 'Pauses méditation activées' : 'Pauses normales'); render(); break;
      case 'ctoggle': chronoCmd('toggle'); break;
      case 'creset': chronoCmd('reset'); break;
      case 'clap': chronoCmd('lap'); break;
      case 'panel': if (N && N.openPanel) N.openPanel(el.getAttribute('data-m')); break;
      case 'cd-preset': cdCmd('start', +el.getAttribute('data-min') * 60000); break;
      case 'cd-custom': var cm = parseInt(($('#cd-min') || {}).value, 10); if (cm > 0 && cm <= 600) cdCmd('start', cm * 60000); else toast('Choisis une durée en minutes'); break;
      case 'cd-pause': cdCmd(cdState().running ? 'pause' : 'resume'); break;
      case 'cd-add': cdCmd('add', 60000); break;
      case 'cd-cancel': cdCmd('cancel'); break;
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target.id === 'ptask') {
      var v = e.target.value, t = timer();
      if (v === '__new') { e.target.value = t.taskId || ''; openProject(null, function (pj) { var t2 = timer(); t2.taskId = 'p:' + pj.id; lset(TKEY, t2); render(); }); return; }
      if (v === '__manage') { e.target.value = t.taskId || ''; manageProjects(); return; }
      t.taskId = v; lset(TKEY, t); render();
    }
  });

  $('#importFile').addEventListener('change', function () {
    var f = this.files && this.files[0];
    if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var r = DB.merge(JSON.parse(rd.result));
        toast('Import réussi : ' + r.added + ' ajout(s), ' + r.updated + ' mise(s) à jour');
        closeAllSheets();
      } catch (err) { toast('Fichier non reconnu'); }
    };
    rd.readAsText(f);
    this.value = '';
  });

  /** Sends this month's totals and the last 3 expenses to the widget's money panel. */
  var moneyTimer = null;
  function pushMoneySummary() {
    if (!N || !N.setMoneySummary) return;
    clearTimeout(moneyTimer);
    moneyTimer = setTimeout(function () {
      var mk = monthKey(today()), a = monthStart(mk), b = mk + '-' + pad(daysInMonth(mk));
      var sm = sums(txBetween(a, b));
      var last = DB.all('transactions').filter(function (t) { return t.type !== 'in'; })
        .sort(function (x, y) { return (y.date || '').localeCompare(x.date || '') || (y.time || '').localeCompare(x.time || '') || (y.createdAt || 0) - (x.createdAt || 0); })
        .slice(0, 3).map(function (t) {
          var c = catOf(t.cat);
          return { label: t.label || (c ? c.l : ''), amount: money(t.amount), date: cap(fr(t.date, { weekday: 'short', day: 'numeric', month: 'short' })) + (t.time ? ' · ' + t.time : '') };
        });
      var accs = accounts().filter(function (x) { return x.active !== false; }).map(function (x) { var b = accBalance(x); return { name: x.name, bal: signedMoney(b), neg: b < 0 }; });
      if (DB.settings().lock) { var hid = '••••'; N.setMoneySummary(JSON.stringify({ period: tr('Verrouillé'), 'in': hid, out: hid, bal: hid, last: [], accounts: [], total: hid })); return; }
      N.setMoneySummary(JSON.stringify({ period: cap(fr(a, { month: 'long', year: 'numeric' })), 'in': money(sm.in), out: money(sm.out), bal: signedMoney(sm.bal), last: last, accounts: accs, total: signedMoney(totalBalance()) }));
    }, 400);
  }

  /* 1.6.2: data for the widget's floating Pomodoro and calendar */
  function pomoLabel(id) {
    if (!id) return '';
    if (String(id).indexOf('p:') === 0) { var pj = DB.get('projects', id.slice(2)); return pj ? pj.name : ''; }
    var k = DB.get('tasks', id); return k ? k.title : '';
  }
  function pushPomo() {
    if (!N || !N.setPomo) return;
    var t = timer(), p = DB.settings().pomodoro;
    N.setPomo(JSON.stringify({ mode: t.mode, running: !!t.running, endsAt: t.endsAt || 0, remaining: t.remaining, count: t.count || 0, taskId: t.taskId || '', label: pomoLabel(t.taskId), u: t.u || 0,
      queue: (t.queue || []).map(function (q) { return { taskId: q.taskId, label: q.label || pomoLabel(q.taskId), n: q.n, done: q.done || 0 }; }), qi: t.qi || 0, medit: !!t.medit,
      dur: { work: p.work, 'short': p.short, 'long': p.long, every: p.every },
      projects: DB.all('projects').sort(function (a, b) { return (a.name || '').localeCompare(b.name || ''); }).map(function (pj) { return { id: pj.id, name: pj.name, color: pj.color || '#A9C9BB' }; }) }));
  }
  function pullPomo() {
    if (!N || !N.pullPomo) return;
    var o; try { o = JSON.parse(N.pullPomo() || '{}'); } catch (e) { return; }
    (o.newp || []).forEach(function (n) { if (n && n.id && !DB.get('projects', n.id)) DB.put('projects', { id: n.id, name: n.name, note: '', color: '#A9C9BB' }); });
    (o.log || []).forEach(function (l) { if (l && l.sess && !DB.all('focus').some(function (f) { return f.sess === l.sess; })) DB.put('focus', { date: l.date, minutes: +l.minutes || 0, taskId: l.taskId || null, endedAt: l.sess, sess: l.sess }); });
    var t = timer();
    if (o.mode && (o.u || 0) > (t.u || 0)) {
      ['mode', 'running', 'endsAt', 'remaining', 'count', 'taskId', 'qi', 'medit'].forEach(function (k) { if (k in o) t[k] = o[k]; });
      t.queue = o.queue && o.queue.length ? o.queue : null;
      localStorage.setItem(TKEY, JSON.stringify(Object.assign(t, { u: o.u })));
    }
    pushPomo();
  }
  var calTimer = null;
  function pushCal() {
    if (!N || !N.setWidgetData) return;
    clearTimeout(calTimer);
    calTimer = setTimeout(function () {
      var a = addDays(today(), -62), b = addDays(today(), 120), lock = !!DB.settings().lock, days = {};
      DB.all('tasks').filter(function (t) { return t.date && t.date >= a && t.date <= b; })
        .sort(function (x, y) { return (x.start || '99').localeCompare(y.start || '99'); })
        .forEach(function (t) {
          if (lock) { days[t.date] = (days[t.date] || 0) + 1; return; }
          (days[t.date] = days[t.date] || []).push({ t: t.title || '', s: t.start || '', d: !!t.done });
        });
      N.setWidgetData('cal', JSON.stringify({ lock: lock, days: days }));
    }, 500);
  }

  DB.onChange(function () {
    if (S.tab !== 'focus') render();
    syncAlarms();
    pushMoneySummary();
    pushCal(); pushPomo();
  });

  var origRender = render;
  render = function () { origRender(); if (S.tab === 'money' && S.moneyMode === 'month') bindMonthInputs(); };

  window.tsiaroBack = function () {
    if (lockShown()) { if (document.getElementById('lockscr').classList.contains('locked')) return false; closeLock(); return true; }
    if (POP) { closePop(); return true; }
    if (S.sheets.length && S.sheets[S.sheets.length - 1].ask) { S.sheets[S.sheets.length - 1].ask(); return true; }
    if (S.sheets.length) { closeSheet(); return true; }
    if (homeOn()) return false;
    showHome(); return true;
  };
  /* 1.6.4: post-its kept from the floating window become real notes */
  function pullPostits() {
    if (!N || !N.pullPostits) return 0;
    var a; try { a = JSON.parse(N.pullPostits() || '[]'); } catch (e) { return 0; }
    var n = 0;
    (a || []).forEach(function (p) {
      if (!p || DB.get('notes', p.id)) return;
      var text = String(p.text || '').trim(), st = Array.isArray(p.strokes) ? p.strokes : [];
      var first = text.split('\n')[0].slice(0, 60), d = new Date(p.at || Date.now());
      var title = first || tr('Post-it') + ' ' + fr(iso(d), { day: 'numeric', month: 'short' });
      if (st.length) {
        if (text) {
          var minY = Infinity; st.forEach(function (s) { (s.p || []).forEach(function (v, i) { if (i % 2) minY = Math.min(minY, v); }); });
          st = [{ t: 'text', c: '#A9C9BB', s: 16, x: 8, y: Math.round((isFinite(minY) ? minY : 0) - 20 * (text.split('\n').length) - 10), text: text }].concat(st);
        }
        DB.put('notes', { id: p.id, kind: 'draw', title: title, html: '', text: '', font: 'm', size: 16, bg: 'plain', strokes: st, view: { x: 0, y: (st[0].y < 0 ? st[0].y - 10 : 0), z: 1 }, link: null, postit: true });
      } else {
        var html = text.split('\n').map(function (l) { return '<div>' + (h(l) || '<br>') + '</div>'; }).join('');
        DB.put('notes', { id: p.id, kind: 'text', title: title, html: html, text: text.slice(0, 4000), font: 'm', size: 16, bg: 'plain', strokes: [], view: { x: 0, y: 0, z: 1 }, link: null, postit: true });
      }
      n++;
    });
    if (n) toast(n > 1 ? tr('Post-its ajoutés à tes notes') : tr('Post-it ajouté à tes notes'));
    return n;
  }
  window.tsiaroResume = function () {
    lockOnResume();
    pullMedEvents();
    pullPomo();
    pullPostits();
    fixedRun();
    if (!S.sheets.length) render();
    syncAlarms();
    if (window.tsiaroG && gOn()) window.tsiaroG();
    setTimeout(function () { syncMaybe('resume'); }, 1500);
  };

  setInterval(tickFocus, 250);
  setInterval(function () {
    if (S.tab === 'day' && !S.sheets.length) {
      var nl = $('#nowline');
      if (nl && S.range) {
        var nm = new Date().getHours() * 60 + new Date().getMinutes();
        nl.style.top = ((nm - S.range[0]) / SLOT() * slotH()) + 'px';
      }
    }
    header();
    pullMedEvents();
  }, 30000);

  /* ---------- themes ---------- */
  var THEMES = [['night', 'Sombre doux'], ['day', 'Clair doux']];
  var FONTS = [['s', 'Petit', 13], ['m', 'Moyen', 15], ['l', 'Grand', 18]];
  function applyTheme() {
    var t = DB.settings().theme;
    if (t !== 'day') t = 'night'; // the old high-contrast "gold" theme was removed
    document.documentElement.setAttribute('data-theme', t);
    document.documentElement.setAttribute('data-font', DB.settings().fontSize || 'm');
    if (typeof applySplitW === 'function') applySplitW(SPLITW);
    var bar = { night: ['#16201F', false], day: ['#EDF0EE', true] }[t] || ['#16201F', false];
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', bar[0]);
    if (N && N.setBars) N.setBars(bar[0], bar[1]);
  }

  /* ---------- summary sheet (tap on a task or routine) ---------- */
  function openSummary(kind, id, date) {
    if (kind === 'routine') return routineSummary(id, date);
    if (kind === 'med') return medSummary(id, date);
    var t = DB.get('tasks', id);
    if (!t) return;
    function body() {
      t = DB.get('tasks', id);
      var sub = t.subtasks || [], txs = txOfTask(id), sm = sums(txs);
      var rem = REMINDERS.filter(function (r) { return r[0] === (t.reminder === undefined ? null : t.reminder); })[0];
      var o = '<div class="sum-head"><button class="check ' + (t.done ? 'on' : '') + '" data-sa="done" style="color:var(--y1);width:30px;height:30px;margin-top:2px"></button>' +
        '<h2' + (t.done ? ' style="text-decoration:line-through;opacity:.6"' : '') + '>' + h(t.title) + '</h2></div>';
      o += '<div class="sum-meta"><span class="pill acc">' + cap(fr(t.date, { weekday: 'long', day: 'numeric', month: 'long' })) + '</span>' +
        '<span class="pill">' + ic('clock') + ' ' + (t.start ? t.start + (t.end ? '–' + t.end : '') : tr('Sans heure')) + '</span>' +
        (t.start && rem && rem[0] !== null ? '<span class="pill">' + ic('alarm') + ' ' + tr(rem[1]) + '</span>' : '') +
        ((t.priority || 1) > 1 ? '<span class="pill">' + tr(['', 'Normale', 'Haute', 'Urgente'][t.priority]) + '</span>' : '') + '</div>';
      if (sub.length) {
        o += '<div class="section-title" style="margin-top:4px"><h2>' + tr('Sous-tâches / liste') + ' · ' + sub.filter(function (x) { return x.done; }).length + '/' + sub.length + '</h2></div><div class="card" style="padding:4px 14px">' +
          sub.map(function (x, k) {
            return '<div class="sub-row ' + (x.done ? 'done' : '') + '" style="border-color:var(--line)"><button class="check ' + (x.done ? 'on' : '') + '" data-sa="sub" data-k="' + k + '"></button><div class="txt">' + h(x.text) + '</div></div>';
          }).join('') + '</div>';
      }
      if (txs.length) {
        o += '<div class="section-title"><h2>' + tr('Argent lié à cette tâche') + '</h2><span class="small">' + (sm.in ? '<span class="in">+' + fmtN(sm.in) + '</span> ' : '') + (sm.out ? '<span class="out">−' + fmtN(sm.out) + '</span>' : '') + '</span></div>' +
          '<div class="card" style="padding:4px 14px">' + txs.map(txRow).join('') + '</div>';
      }
      if (t.notes) o += '<div class="section-title"><h2>' + tr('Notes') + '</h2></div><div class="card sum-notes">' + h(t.notes) + '</div>';
      if (!sub.length && !txs.length && !t.notes) o += '<div class="small muted" style="margin:4px 4px 8px">' + tr('Pas encore de détails.') + '</div>';
      o += '<div class="row" style="margin-top:12px"><button class="btn dark sm" data-sa="out" style="flex:1">− ' + tr('Dépense') + '</button><button class="btn dark sm" data-sa="in" style="flex:1">+ ' + tr('Entrée') + '</button></div>' +
        '<div class="actions"><button class="btn dark" data-sa="close">' + tr('Fermer') + '</button><button class="btn primary" data-sa="edit">' + ic('edit') + ' ' + tr('Modifier') + '</button></div>';
      return o;
    }
    openSheet('<div id="sum-body">' + body() + '</div>', function (sh) {
      function redraw() { var b = sh.querySelector('#sum-body'); if (b && DB.get('tasks', id)) b.innerHTML = body(); }
      sh.onclick = function (e) {
        var r = e.target.closest('[data-action="tx-open"]');
        if (r) { openTx(r.getAttribute('data-id'), null, redraw); return; }
        var b = e.target.closest('[data-sa]'); if (!b) return;
        var a = b.getAttribute('data-sa');
        if (a === 'done') { DB.put('tasks', { id: id, done: !t.done }); if (N) N.vibrate(30); redraw(); }
        else if (a === 'sub') { var subs = clone(t.subtasks); var k = +b.getAttribute('data-k'); subs[k].done = !subs[k].done; DB.put('tasks', { id: id, subtasks: subs }); redraw(); }
        else if (a === 'out' || a === 'in') openTx(null, { type: a, taskId: id, date: t.date, label: t.title }, redraw);
        else if (a === 'close') closeSheet();
        else if (a === 'edit') { closeSheet(); openTask(id); }
      };
    });
  }

  function routineSummary(id, date) {
    var r = DB.get('routines', id);
    if (!r) return;
    function body() {
      r = DB.get('routines', id);
      var done = routineDone(id, date);
      var rem = REMINDERS.filter(function (x) { return x[0] === (r.reminder === undefined ? null : r.reminder); })[0];
      return '<div class="sum-head"><button class="check ' + (done ? 'on' : '') + '" data-sa="done" style="color:var(--y1);width:30px;height:30px;margin-top:2px"></button>' +
        '<h2' + (done ? ' style="text-decoration:line-through;opacity:.6"' : '') + '>' + h(r.title) + '</h2></div>' +
        '<div class="sum-meta"><span class="pill acc">↻ ' + tr('Routine') + '</span><span class="pill">' + ic('clock') + ' ' + r.start + (r.end ? '–' + r.end : '') + '</span>' +
        (rem ? '<span class="pill">' + (rem[0] === null ? ic('belloff') + ' ' : ic('alarm') + ' ') + tr(rem[1]) + '</span>' : '') + '</div>' +
        '<div class="days" style="margin:0 0 14px 2px">' + WEEK_ORDER.map(function (w) { return '<i class="' + ((r.days || []).indexOf(w) >= 0 ? 'on' : '') + '">' + DAY_LETTERS[w] + '</i>'; }).join('') + '</div>' +
        (r.notes ? '<div class="card sum-notes">' + h(r.notes) + '</div>' : '') +
        '<div class="small muted" style="margin:4px">' + cap(fr(date, { weekday: 'long', day: 'numeric', month: 'long' })) + ' : ' + tr(done ? 'fait ✓' : 'pas encore fait') + '</div>' +
        '<div class="actions"><button class="btn dark" data-sa="close">' + tr('Fermer') + '</button><button class="btn primary" data-sa="edit">' + ic('edit') + ' ' + tr('Modifier') + '</button></div>';
    }
    openSheet('<div id="sum-body">' + body() + '</div>', function (sh) {
      sh.onclick = function (e) {
        var b = e.target.closest('[data-sa]'); if (!b) return;
        var a = b.getAttribute('data-sa');
        if (a === 'done') { DB.put('routineChecks', { id: id + '_' + date, routineId: id, date: date, done: !routineDone(id, date) }); if (N) N.vibrate(30); sh.querySelector('#sum-body').innerHTML = body(); }
        else if (a === 'close') closeSheet();
        else if (a === 'edit') { closeSheet(); openRoutine(id); }
      };
    });
  }

  /* ---------- MEDICATION REMINDERS (local only, never synced) ---------- */
  var MED_FORMS = [['tablet', ic('pill'), tr('Comprimé')], ['capsule', ic('pill'), tr('Gélule')], ['syrup', ic('spoon'), tr('Sirop')], ['injection', ic('syringe'), tr('Injection')],
    ['drops', ic('drop'), tr('Gouttes')], ['cream', ic('tube'), tr('Pommade')], ['inhaler', ic('wind'), tr('Inhalateur')], ['other', '•', tr('Autre')]];
  var MEALS = [['', tr('Indifférent')], ['fasting', tr('À jeun')], ['before', tr('Avant le repas')], ['with', tr('Pendant le repas')], ['after', tr('Après le repas')]];
  var MED_NOTE = 'Rappel uniquement, suis les consignes de ton médecin.';
  function medForm(k) { return MED_FORMS.filter(function (f) { return f[0] === k; })[0] || MED_FORMS[0]; }
  function mealL(k) { if (!k) return ''; var m = MEALS.filter(function (x) { return x[0] === k; })[0]; return m ? m[1] : ''; }
  function medActiveOn(m, d) {
    if (m.active === false) return false;
    if (m.from && d < m.from) return false;
    if (m.until && d > m.until) return false;
    var days = m.days || [];
    return !days.length || days.indexOf(dow(d)) >= 0;
  }
  function medsOn(d) { return DB.all('meds').filter(function (m) { return medActiveOn(m, d); }); }
  function medLogId(id, d, t) { return id + '_' + d + '_' + String(t).replace(':', ''); }
  function medStatus(id, d, t) { var l = DB.get('medLogs', medLogId(id, d, t)); return l && !l.deleted ? (l.status || '') : ''; }
  function hasStock(m) { return m.stock !== null && m.stock !== undefined && m.stock !== ''; }
  /** status: taken | skipped. Tapping the same status again clears it. Keeps the stock in step. */
  function setMedStatus(id, d, t, status) {
    var m = DB.get('meds', id); if (!m) return;
    var prev = medStatus(id, d, t);
    if (prev === status) status = '';
    DB.put('medLogs', { id: medLogId(id, d, t), medId: id, date: d, time: t, status: status, at: Date.now() });
    if (hasStock(m)) {
      var per = +m.perDose || 1, delta = (prev === 'taken' ? per : 0) - (status === 'taken' ? per : 0);
      if (delta) DB.put('meds', { id: id, stock: Math.max(0, Math.round((+m.stock + delta) * 100) / 100) });
    }
  }
  function medSub(m) { return [m.dose, mealL(m.meal)].filter(Boolean).join(' · '); }
  function adherence(m, days) {
    var taken = 0, due = 0, now = nowHM(), t = today();
    for (var i = 0; i < days; i++) {
      var d = addDays(t, -i);
      if (!medActiveOn(m, d)) continue;
      (m.times || []).forEach(function (tm) {
        if (d === t && tm > now) return;
        due++;
        if (medStatus(m.id, d, tm) === 'taken') taken++;
      });
    }
    return due ? Math.round(taken * 100 / due) : null;
  }
  function stockDays(m) {
    if (!hasStock(m)) return null;
    var perDay = (m.times || []).length * (+m.perDose || 1) * ((m.days && m.days.length) ? m.days.length / 7 : 1);
    return perDay ? Math.floor(+m.stock / perDay) : null;
  }
  function lowStock() {
    return DB.all('meds').filter(function (m) { var s = stockDays(m); return m.active !== false && s !== null && s <= 3; });
  }
  function lowStockBanner() {
    var l = lowStock();
    if (!l.length) return '';
    return '<div class="card med-alert" data-action="stock-open">' + ic('box') + ' <b>' + tr('Stock bas') + '</b> : ' + l.map(function (m) { return h(m.name); }).join(', ') +
      '<div class="small">' + tr('Pense à racheter tes médicaments.') + '</div></div>';
  }
  function daysRow(days) {
    var all = !days || !days.length;
    return '<div class="days">' + WEEK_ORDER.map(function (w) { return '<i class="' + (all || days.indexOf(w) >= 0 ? 'on' : '') + '">' + DAY_LETTERS[w] + '</i>'; }).join('') + '</div>';
  }

  function renderMeds() {
    var list = DB.all('meds').sort(function (a, b) { return (a.name || '').localeCompare(b.name || ''); });
    var t = today(), doses = [], o = '';
    medsOn(t).forEach(function (m) { (m.times || []).forEach(function (tm) { doses.push({ m: m, tm: tm, st: medStatus(m.id, t, tm) }); }); });
    doses.sort(function (a, b) { return a.tm.localeCompare(b.tm); });
    o += lowStockBanner();
    o += '<div class="card yellow"><h3>' + tr('Prises du jour') + '</h3>';
    if (!doses.length) o += '<div style="font-weight:600">' + tr('Aucune prise prévue aujourd’hui.') + '</div>';
    doses.forEach(function (x) {
      var key = x.m.id + '|' + x.tm;
      o += '<div class="med-dose' + (x.st === 'skipped' ? ' skipped' : '') + '"><button class="check ' + (x.st === 'taken' ? 'on' : '') + '" data-action="toggle" data-kind="med" data-id="' + key + '" data-d="' + t + '"></button>' +
        '<div class="grow"><b>' + x.tm + '</b> · ' + h(x.m.name) +
        '<div class="small">' + h(medSub(x.m)) + '</div></div>' + (x.st === 'skipped' ? '<span class="pill">' + tr('Sauté') + '</span>' : '') + arrowBtn('med', key, t) + '</div>';
    });
    o += '</div>';
    if (!list.length) {
      o += '<div class="card"><div class="empty">' + tr('Aucun médicament pour l’instant.') + '</div>' +
        '<button class="btn primary block" data-action="med-new">+ ' + tr('Ajouter un médicament') + '</button></div>';
    }
    list.forEach(function (m) {
      var on = m.active !== false, f = medForm(m.form), a7 = adherence(m, 7), a30 = adherence(m, 30), sd = stockDays(m);
      o += '<div class="card"' + (on ? '' : ' style="opacity:.55"') + '><div class="row" style="align-items:flex-start"><div class="grow" data-action="med-open" data-id="' + m.id + '" style="flex:1;min-width:0">' +
        '<div style="font-weight:800;font-size:17px">' + f[1] + ' ' + h(m.name) + '</div>' +
        '<div class="small muted" style="margin:3px 0 8px">' + h([m.dose, f[2], mealL(m.meal)].filter(Boolean).join(' · ')) + '</div>' +
        '<div class="sum-meta" style="margin:0 0 8px">' + (m.times || []).map(function (tm) { return '<span class="pill">' + tm + '</span>'; }).join('') + '</div>' +
        daysRow(m.days) +
        '<div class="small muted" style="margin-top:8px">' + tr('Prises suivies') + ' : <b>' + (a7 === null ? '–' : a7 + ' %') + '</b> ' + tr('sur 7 jours') + ' · <b>' + (a30 === null ? '–' : a30 + ' %') + '</b> ' + tr('sur 30 jours') + '</div>' +
        (sd !== null ? '<div class="small ' + (sd <= 3 ? 'out' : 'muted') + '" style="margin-top:4px">' + ic('box') + ' ' + tr('Stock') + ' : ' + m.stock + ' (≈ ' + sd + ' ' + tr('jours') + ')' + '</div>' : '') +
        (m.until ? '<div class="small muted" style="margin-top:4px">' + tr('Jusqu’au') + ' ' + fr(m.until, { day: 'numeric', month: 'long', year: 'numeric' }) + '</div>' : '') +
        '</div><button class="toggle ' + (on ? 'on' : '') + '" data-action="med-toggle" data-id="' + m.id + '"></button></div>' +
        '<div class="row med-acts"><button class="btn dark sm" data-action="med-open" data-id="' + m.id + '">' + ic('edit') + ' ' + tr('Modifier') + '</button>' +
        '<button class="btn danger sm" data-action="med-del" data-id="' + m.id + '">' + ic('trash') + ' ' + tr('Supprimer') + '</button></div></div>';
    });
    if (list.length) {
      o += '<div class="row" style="gap:8px"><button class="btn primary sm" data-action="med-new" style="flex:1">+ ' + tr('Ajouter') + '</button>' +
        '<button class="btn dark sm" data-action="med-export" style="flex:1">' + ic('file') + ' ' + tr('Exporter pour le médecin') + '</button></div>';
    }
    o += '<div class="med-disclaimer">' + tr(MED_NOTE) + '<br>' + tr('Ces données restent sur cet appareil et ne sont jamais synchronisées.') + '</div>';
    return o;
  }

  function openMed(id) {
    var m = id ? clone(DB.get('meds', id)) : { name: '', dose: '', form: 'tablet', meal: '', times: ['08:00'], days: [0, 1, 2, 3, 4, 5, 6], from: today(), until: '', note: '', stock: '', perDose: 1, active: true };
    if (!m.days || !m.days.length) m.days = [0, 1, 2, 3, 4, 5, 6];
    if (!m.times || !m.times.length) m.times = ['08:00'];
    var html = '<h2>' + tr(id ? 'Modifier le médicament' : 'Nouveau médicament') + '</h2>' +
      '<div class="field"><label>' + tr('Nom du médicament') + '</label><input class="input" id="m-name" placeholder="' + tr('Ex. Metformine') + '" value="' + h(m.name) + '" maxlength="80"></div>' +
      '<div class="grid2"><div class="field"><label>' + tr('Dose') + '</label><input class="input" id="m-dose" placeholder="' + tr('Ex. 1 comprimé, 10 unités') + '" value="' + h(m.dose) + '" maxlength="60"></div>' +
      '<div class="field"><label>' + tr('Forme') + '</label><select class="input" id="m-form">' + MED_FORMS.map(function (f) {
        return '<option value="' + f[0] + '"' + (m.form === f[0] ? ' selected' : '') + '>' + f[2] + '</option>';
      }).join('') + '</select></div></div>' +
      '<div class="field"><label>' + tr('Moment par rapport au repas') + '</label><div class="chips" id="m-meal">' + MEALS.map(function (x) {
        return '<button class="chip ' + ((m.meal || '') === x[0] ? 'on' : '') + '" data-v="' + x[0] + '">' + x[1] + '</button>';
      }).join('') + '</div></div>' +
      '<div class="field"><label>' + tr('Heures de prise') + '</label><div id="m-times" class="med-times"></div>' +
      '<button class="btn dark sm" id="m-addtime" style="margin-top:8px">+ ' + tr('Ajouter une heure') + '</button></div>' +
      '<div class="field"><label>' + tr('Jours') + '</label><div class="chips" id="m-days">' + WEEK_ORDER.map(function (w) {
        return '<button class="chip" data-w="' + w + '" style="width:42px;padding:9px 0">' + DAY_LETTERS[w] + '</button>';
      }).join('') + '</div><div class="row" style="margin-top:8px;gap:8px" id="m-q"><button class="btn dark sm" data-q="all">' + tr('Tous les jours') + '</button><button class="btn dark sm" data-q="week">' + tr('Lun–Ven') + '</button><button class="btn dark sm" data-q="we">' + tr('Week-end') + '</button></div></div>' +
      '<div class="grid2"><div class="field"><label>' + tr('Début') + '</label><input class="input" type="date" id="m-from" value="' + (m.from || today()) + '"></div>' +
      '<div class="field"><label>' + tr('Fin (optionnel)') + '</label><input class="input" type="date" id="m-until" value="' + (m.until || '') + '"></div></div>' +
      '<div class="grid2"><div class="field"><label>' + tr('Stock restant (optionnel)') + '</label><input class="input" id="m-stock" inputmode="decimal" placeholder="' + tr('Ex. 30') + '" value="' + (hasStock(m) ? m.stock : '') + '"></div>' +
      '<div class="field"><label>' + tr('Unités par prise') + '</label><input class="input" id="m-per" inputmode="decimal" value="' + (m.perDose || 1) + '"></div></div>' +
      '<div class="field"><label>' + tr('Consigne') + '</label><textarea class="input" id="m-note" placeholder="' + tr('Ex. avec un grand verre d’eau') + '">' + h(m.note) + '</textarea></div>' +
      '<div class="med-disclaimer" style="margin-top:0">' + tr(MED_NOTE) + '</div>' +
      '<div class="actions">' + (id ? '<button class="btn danger" id="m-del">' + tr('Supprimer') + '</button>' : '') + '<button class="btn primary" id="m-save">' + tr('Enregistrer') + '</button></div>';
    openSheet(html, function (sh) {
      var g = function (s) { return sh.querySelector(s); };
      function readTimes() {
        return Array.prototype.map.call(sh.querySelectorAll('#m-times input'), function (i) { return i.value; });
      }
      function drawTimes() {
        g('#m-times').innerHTML = m.times.map(function (t, k) {
          return '<div class="med-time"><input class="input" type="time" value="' + t + '" data-k="' + k + '">' +
            (m.times.length > 1 ? '<button class="round" data-rm="' + k + '">✕</button>' : '') + '</div>';
        }).join('');
      }
      function drawDays() {
        Array.prototype.forEach.call(g('#m-days').children, function (c) { c.classList.toggle('on', m.days.indexOf(+c.getAttribute('data-w')) >= 0); });
      }
      drawTimes(); drawDays();
      if (!id) setTimeout(function () { g('#m-name').focus(); }, 250);
      g('#m-meal').onclick = function (e) {
        var b = e.target.closest('[data-v]'); if (!b) return;
        m.meal = b.getAttribute('data-v');
        Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('on', c === b); });
      };
      g('#m-times').onclick = function (e) {
        var b = e.target.closest('[data-rm]'); if (!b) return;
        m.times = readTimes(); m.times.splice(+b.getAttribute('data-rm'), 1); drawTimes();
      };
      g('#m-addtime').onclick = function () {
        m.times = readTimes();
        var last = toMin(m.times[m.times.length - 1]) || 480;
        m.times.push(fromMin(Math.min(last + 240, 1425)));
        drawTimes();
      };
      g('#m-days').onclick = function (e) {
        var b = e.target.closest('[data-w]'); if (!b) return;
        var w = +b.getAttribute('data-w'), k = m.days.indexOf(w);
        if (k >= 0) m.days.splice(k, 1); else m.days.push(w);
        drawDays();
      };
      g('#m-q').onclick = function (e) {
        var q = e.target.closest('[data-q]'); if (!q) return;
        m.days = { all: [0, 1, 2, 3, 4, 5, 6], week: [1, 2, 3, 4, 5], we: [6, 0] }[q.getAttribute('data-q')].slice();
        drawDays();
      };
      g('#m-save').onclick = function () {
        m.name = g('#m-name').value.trim();
        m.dose = g('#m-dose').value.trim();
        m.form = g('#m-form').value;
        m.times = readTimes().filter(Boolean).filter(function (t, k, a) { return a.indexOf(t) === k; }).sort();
        m.from = g('#m-from').value || today();
        m.until = g('#m-until').value || '';
        var stock = g('#m-stock').value.trim().replace(',', '.');
        m.stock = stock === '' || isNaN(+stock) ? '' : +stock;
        var per = +(g('#m-per').value.trim().replace(',', '.'));
        m.perDose = per > 0 ? per : 1;
        m.note = g('#m-note').value;
        if (!m.name) { toast('Donne le nom du médicament'); return; }
        if (!m.times.length) { toast('Ajoute au moins une heure de prise'); return; }
        if (!m.days.length) { toast('Choisis au moins un jour'); return; }
        if (m.until && m.until < m.from) { toast('La date de fin est avant le début'); return; }
        DB.put('meds', m);
        closeSheet();
        toast('Rappel médical enregistré');
      };
      if (id) g('#m-del').onclick = function () { deleteMed(id, true); };
    });
  }

  /** Deleting a medicine also removes its alarms (scheduleAll runs on every DB change). */
  function deleteMed(id, fromSheet) {
    var m = DB.get('meds', id); if (!m) return;
    if (!confirm(tr('Supprimer ce médicament et ses rappels ?') + '\n' + m.name)) return;
    DB.remove('meds', id);
    if (fromSheet) closeSheet();
    toast('Médicament supprimé');
  }

  function medSummary(key, date) {
    var p = key.split('|'), id = p[0], tm = p[1];
    if (!DB.get('meds', id)) return;
    function body() {
      var m = DB.get('meds', id), st = medStatus(id, date, tm), f = medForm(m.form), sd = stockDays(m);
      return '<div class="sum-head"><h2>' + f[1] + ' ' + h(m.name) + '</h2></div>' +
        '<div class="sum-meta"><span class="pill acc">' + ic('clock') + ' ' + tm + '</span>' + (m.dose ? '<span class="pill">' + h(m.dose) + '</span>' : '') +
        '<span class="pill">' + f[2] + '</span>' + (m.meal ? '<span class="pill">' + ic('utensils') + ' ' + mealL(m.meal) + '</span>' : '') + '</div>' +
        (m.note ? '<div class="card sum-notes">' + h(m.note) + '</div>' : '') +
        (sd !== null ? '<div class="small ' + (sd <= 3 ? 'out' : 'muted') + '" style="margin:4px">' + ic('box') + ' ' + tr('Stock') + ' : ' + m.stock + ' (≈ ' + sd + ' ' + tr('jours') + ')</div>' : '') +
        '<div class="small muted" style="margin:4px">' + cap(fr(date, { weekday: 'long', day: 'numeric', month: 'long' })) + ' : ' +
        tr(st === 'taken' ? 'pris ✓' : st === 'skipped' ? 'sauté' : 'pas encore renseigné') + '</div>' +
        '<div class="grid2" style="gap:8px;margin-top:12px"><button class="btn ' + (st === 'taken' ? 'primary' : 'dark') + '" data-sa="taken">✓ ' + tr('Pris') + '</button>' +
        '<button class="btn ' + (st === 'skipped' ? 'primary' : 'dark') + '" data-sa="skipped">' + tr('Sauté') + '</button></div>' +
        '<div class="med-disclaimer">' + tr(MED_NOTE) + '</div>' +
        '<div class="actions"><button class="btn danger" data-sa="del">' + ic('trash') + ' ' + tr('Supprimer') + '</button><button class="btn primary" data-sa="edit">' + ic('edit') + ' ' + tr('Modifier') + '</button></div>';
    }
    openSheet('<div id="sum-body">' + body() + '</div>', function (sh) {
      sh.onclick = function (e) {
        var b = e.target.closest('[data-sa]'); if (!b) return;
        var a = b.getAttribute('data-sa');
        if (a === 'del') { deleteMed(id, true); return; }
        if (a === 'taken' || a === 'skipped') { setMedStatus(id, date, tm, a); if (N) N.vibrate(30); sh.querySelector('#sum-body').innerHTML = body(); }
        else if (a === 'close') closeSheet();
        else if (a === 'edit') { closeSheet(); openMed(id); }
      };
    });
  }

  /** Excel file for the doctor: the medication list and every planned intake of the last 30 days. */
  function exportMeds() {
    var b = today(), a = addDays(b, -29), now = nowHM();
    var H = function (v) { return { v: tr(v), s: 'h' }; };
    var meds = DB.all('meds').sort(function (x, y) { return (x.name || '').localeCompare(y.name || ''); });
    var listRows = [[{ v: tr('Tsiaro · Rappels médicaux'), s: 'b' }], [tr('Période') + ' : ' + a + ' → ' + b], [tr(MED_NOTE)], [],
      [H('Médicament'), H('Forme'), H('Dose'), H('Repas'), H('Heures'), H('Jours'), H('Début'), H('Fin'), H('Consigne'), H('Prises suivies 30 j (%)'), H('Stock')]];
    meds.forEach(function (m) {
      var days = (m.days && m.days.length && m.days.length < 7) ? WEEK_ORDER.filter(function (w) { return m.days.indexOf(w) >= 0; }).map(function (w) { return DAY_LETTERS[w]; }).join(' ') : tr('Tous les jours');
      var ad = adherence(m, 30);
      listRows.push([m.name, medForm(m.form)[2], m.dose || '', mealL(m.meal), (m.times || []).join(', '), days, m.from || '', m.until || '', m.note || '', ad === null ? '' : ad, hasStock(m) ? +m.stock : '']);
    });
    var logRows = [[H('Date'), H('Heure prévue'), H('Médicament'), H('Dose'), H('Statut'), H('Réponse à')]];
    for (var d = a; d <= b; d = addDays(d, 1)) {
      meds.forEach(function (m) {
        if (!medActiveOn(Object.assign({}, m, { active: true }), d)) return;
        (m.times || []).forEach(function (tm) {
          if (d === b && tm > now) return;
          var l = DB.get('medLogs', medLogId(m.id, d, tm)), st = l && l.status;
          logRows.push([d, tm, m.name, m.dose || '', tr(st === 'taken' ? 'Pris' : st === 'skipped' ? 'Sauté' : 'Non renseigné'),
            st && l.at ? new Date(l.at).toLocaleString(I18N.locale, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '']);
        });
      });
    }
    var bytes = XLSX.build([
      { name: tr('Médicaments'), cols: [24, 12, 16, 16, 16, 16, 12, 12, 30, 14, 10], rows: listRows },
      { name: tr('Prises'), cols: [12, 12, 24, 16, 16, 18], rows: logRows }
    ]);
    saveFile(tr('Tsiaro-rappels-medicaux') + '-' + b + '.xlsx', bytes, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  }

  /** Answers given on the alarm screen or notification (Taken / Skipped) while the app was closed. */
  function pullMedEvents() {
    if (!N || !N.pullMedEvents) return;
    var q = [];
    try { q = JSON.parse(N.pullMedEvents() || '[]'); } catch (e) { }
    q.forEach(function (ev) {
      if (!ev.medId || !ev.date || !ev.time || (ev.status !== 'taken' && ev.status !== 'skipped')) return;
      if (medStatus(ev.medId, ev.date, ev.time) !== ev.status) setMedStatus(ev.medId, ev.date, ev.time, ev.status);
    });
  }

  /** Weekly automatic backup (JSON) in Downloads/Tsiaro. */
  function autoBackup() {
    var st = DB.settings();
    if (!N || !N.saveFile || st.autoBackup === false) return;
    if (st.lastAutoBackup && st.lastAutoBackup > addDays(today(), -7)) return;
    var s = DB.stats();
    if (!(s.tasks + s.transactions + s.routines + (s.meds || 0))) return;
    try {
      N.saveFile('Tsiaro-auto-' + today() + '.json', XLSX.toBase64(new TextEncoder().encode(JSON.stringify(DB.exportAll()))), 'application/json');
      DB.setSettings({ lastAutoBackup: today() });
    } catch (e) { console.error(e); }
  }

  /* ---------- ACCOUNTS (BNI, MVola, Orange Money, cash…) ---------- */
  var ACC_KINDS = [['bank', ic('bank'), tr('Banque')], ['mobile', ic('phone'), tr('Mobile money')], ['cash', ic('cash'), tr('Espèces')], ['other', ic('briefcase'), tr('Autre')]];
  /** 1.4.4: the Cash account is locked (it always exists) and takes every entry that has no account. */
  function cashAccount() {
    var c = DB.all('accounts').filter(function (a) { return a.kind === 'cash'; }).sort(function (a, b) { return (a.createdAt || 0) - (b.createdAt || 0); })[0];
    if (!c) { c = DB.put('accounts', { name: tr('Espèces'), kind: 'cash', opening: 0, openingDate: '2000-01-01', order: 0, active: true, locked: true }); DB.setSettings({ cashMade: true }); }
    return c;
  }
  function isMainCash(a) { return a && a.kind === 'cash' && a.id === cashAccount().id; }
  function adoptOrphans() {
    var cash = cashAccount(), cid = cash.id, first = null;
    DB.all('transactions').forEach(function (t) {
      var a = t.account && DB.get('accounts', t.account);
      if (!a || a.deleted) { DB.put('transactions', { id: t.id, account: cid }); if (!first || t.date < first) first = t.date; }
    });
    // money moved to Cash must count in its balance: with no stated starting fund, start Cash at the oldest adopted entry
    // a transfer between two deleted accounts changes no balance: remove it (and its fee)
    DB.all('transfers').forEach(function (x) {
      var f = x.from && DB.get('accounts', x.from), t2 = x.to && DB.get('accounts', x.to);
      if ((!f || f.deleted) && (!t2 || t2.deleted)) { if (x.feeTxId) DB.remove('transactions', x.feeTxId); DB.remove('transfers', x.id); }
    });
    if (first && !(+cash.opening) && first < (cash.openingDate || first)) DB.put('accounts', { id: cid, openingDate: first });
  }

  function accounts() {
    return DB.all('accounts').sort(function (a, b) { return (a.order || 0) - (b.order || 0) || (a.createdAt || 0) - (b.createdAt || 0); });
  }
  function accKind(a) { return ACC_KINDS.filter(function (k) { return k[0] === a.kind; })[0] || ACC_KINDS[3]; }
  function accIcon(a) { return a.icon || accKind(a)[1]; }
  function accName(id) { var a = id && DB.get('accounts', id); return a && !a.deleted ? a.name : ''; }
  function roundCur(n) { return decimals() ? Math.round(n * 100) / 100 : Math.round(n); }
  /** Balance = opening balance (on its date) + every operation and transfer from that date on, up to `upTo`. */
  function accBalance(a, upTo) {
    if (typeof a === 'string') a = DB.get('accounts', a);
    if (!a) return 0;
    var from = a.openingDate || '0000-00-00';
    if (upTo && upTo < from) return 0;
    var b = +a.opening || 0;
    DB.all('transactions').forEach(function (t) {
      if (t.account !== a.id || t.date < from || (upTo && t.date > upTo)) return;
      b += t.type === 'in' ? +t.amount || 0 : -(+t.amount || 0);
    });
    DB.all('transfers').forEach(function (x) {
      if (x.date < from || (upTo && x.date > upTo)) return;
      if (x.from === a.id) b -= +x.amount || 0;
      if (x.to === a.id) b += +x.amount || 0;
    });
    return roundCur(b);
  }
  function totalBalance(upTo) {
    return roundCur(accounts().filter(function (a) { return a.active !== false; }).reduce(function (s, a) { return s + accBalance(a, upTo); }, 0));
  }
  function signedMoney(n) { return (n < 0 ? '−' : '') + money(Math.abs(n)); }
  function needsCheck(a) { return !a.lastCheck || a.lastCheck <= addDays(today(), -7); }

  /* ---------- 1.6.6 fixed monthly operations (salary, rent...) ----------
     Each one is 'auto' (added by itself on its day) or 'ask' (a small card at the top of the Wallet asks to confirm).
     f.hist = { 'YYYY-MM': 'ok' | 'skip' } so a month is never added twice, even if the entry is deleted later. */
  function fixedList() { return DB.all('fixed').sort(function (a, b) { return (a.day - b.day) || (a.type === b.type ? 0 : a.type === 'in' ? -1 : 1) || (a.name || '').localeCompare(b.name || ''); }); }
  function fixedDate(f, mk) { return mk + '-' + pad(Math.min(f.day === 31 ? 99 : f.day, daysInMonth(mk))); }
  function fixedDue() {
    var t = today(), cm = monthKey(t), due = [];
    fixedList().forEach(function (f) {
      if (f.active === false || !f.amount) return;
      for (var k = 2; k >= 0; k--) {
        var mk = addMonths(cm, -k);
        if (f.start && mk < f.start) continue;
        if ((f.hist || {})[mk]) continue;
        var d = fixedDate(f, mk); if (d > t) continue;
        due.push({ f: f, mk: mk, date: d });
      }
    });
    return due;
  }
  function fixedBook(f, mk, amount) {
    var acc = f.account && DB.get('accounts', f.account) && !DB.get('accounts', f.account).deleted ? f.account : cashAccount().id;
    DB.put('transactions', { type: f.type, amount: amount || f.amount, cat: f.cat || (f.type === 'in' ? 'salary' : 'home'), label: f.name, date: fixedDate(f, mk), time: '08:00', taskId: null, account: acc, fixedId: f.id, fixedMonth: mk });
    var hs = Object.assign({}, f.hist || {}); hs[mk] = 'ok'; DB.put('fixed', { id: f.id, hist: hs });
  }
  function fixedSkip(f, mk) { var hs = Object.assign({}, f.hist || {}); hs[mk] = 'skip'; DB.put('fixed', { id: f.id, hist: hs }); }
  /* automatic ones are added silently; returns how many */
  function fixedRun() {
    var n = 0;
    fixedDue().forEach(function (x) { if (x.f.mode === 'auto') { fixedBook(x.f, x.mk); n++; } });
    if (n) toast(n > 1 ? tr('Opérations fixes du mois ajoutées') + ' (' + n + ')' : tr('Opération fixe du mois ajoutée'));
    return n;
  }
  function fixedCard() {
    var due = fixedDue().filter(function (x) { return x.f.mode !== 'auto'; });
    if (!due.length) return '';
    // 2.0.6: one line; tap to open the list
    if (!S.fxOpen) return '<button class="card fxline1" data-action="fx-toggle">' + ic('calendar') + '<span class="grow">' + due.length + ' ' + tr(due.length > 1 ? 'opérations fixes à confirmer' : 'opération fixe à confirmer') + '</span>' + ic('chev') + '</button>';
    return '<div class="card fxcard"><button class="fxclose" data-action="fx-toggle" aria-label="' + tr('Fermer') + '">' + ic('chev') + '</button><div class="row between" style="align-items:center"><b>' + ic('calendar') + ' ' + tr('Opérations fixes à confirmer') + '</b>' +
      (due.length > 1 ? '<button class="btn primary sm" data-action="fx-all">' + tr('Tout confirmer') + '</button>' : '') + '</div>' +
      due.map(function (x) {
        return '<div class="fxrow"><div class="grow"><div style="font-weight:700">' + h(x.f.name) + '</div><div class="small muted">' + fr(x.date, { day: 'numeric', month: 'short' }) + ' · ' + h(accName(x.f.account) || '') + '</div></div>' +
          '<button class="fxamt ' + (x.f.type === 'in' ? 'in' : 'out') + '" data-action="fx-amt" data-id="' + x.f.id + '" data-m="' + x.mk + '">' + (x.f.type === 'in' ? '+' : '−') + fmtN(x.f.amount) + '</button>' +
          '<button class="round sm ok" data-action="fx-ok" data-id="' + x.f.id + '" data-m="' + x.mk + '" aria-label="' + tr('Confirmer') + '">' + ic('check') + '</button>' +
          '<button class="round sm" data-action="fx-skip" data-id="' + x.f.id + '" data-m="' + x.mk + '" aria-label="' + tr('Passer') + '">' + ic('x') + '</button></div>';
      }).join('') + (HINTS ? '<div class="small muted" style="margin-top:6px">' + tr('Touche le montant s’il a changé ce mois-ci.') + '</div>' : '') + '</div>';
  }
  function fixedSection() {
    var list = fixedList(), o = '<div class="section-title"><h2>' + tr('Opérations fixes') + '</h2></div>';
    if (!list.length) return o + '<div class="card"><div class="small muted" style="margin-bottom:10px">' + tr('Salaire, loyer, JIRAMA, internet… Ajoute-les une fois : Tsiaro les met chaque mois, tout seul ou après ta confirmation.') + '</div><button class="btn primary block" data-action="fx-new">+ ' + tr('Opération fixe') + '</button></div>';
    o += '<div class="card">' + list.map(function (f) {
      return '<div class="list-item fxline" data-action="fx-edit" data-id="' + f.id + '"' + (f.active === false ? ' style="opacity:.5"' : '') + '><div class="grow"><div style="font-weight:700">' + h(f.name) + '</div><div class="small muted">' +
        tr('le') + ' ' + (f.day === 31 ? tr('dernier jour') : f.day) + ' · ' + tr(f.mode === 'auto' ? 'Automatique' : 'À confirmer') + ' · ' + h(accName(f.account) || '') + '</div></div>' +
        '<b class="' + (f.type === 'in' ? 'in' : 'out') + '">' + (f.type === 'in' ? '+' : '−') + fmtN(f.amount) + '</b></div>';
    }).join('') + '</div><button class="btn dark block" data-action="fx-new">+ ' + tr('Opération fixe') + '</button>';
    var sIn = 0, sOut = 0; list.forEach(function (f) { if (f.active === false) return; if (f.type === 'in') sIn += +f.amount || 0; else sOut += +f.amount || 0; });
    o += '<div class="small muted" style="text-align:center;margin-top:6px">' + tr('Chaque mois') + ' : +' + fmtN(sIn) + ' / −' + fmtN(sOut) + ' = ' + signedMoney(sIn - sOut) + '</div>';
    return o;
  }
  function openFixed(id) {
    var f = id ? clone(DB.get('fixed', id)) : { type: 'out', name: '', amount: 0, cat: 'home', account: cashAccount().id, day: 1, mode: 'ask', active: true };
    if (!f) return;
    var days = ''; for (var i = 1; i <= 28; i++) days += '<option value="' + i + '"' + (f.day === i ? ' selected' : '') + '>' + tr('Le') + ' ' + i + '</option>';
    days += '<option value="31"' + (f.day === 31 ? ' selected' : '') + '>' + tr('Le dernier jour du mois') + '</option>';
    var html = '<h2>' + tr(id ? 'Modifier l’opération fixe' : 'Nouvelle opération fixe') + '</h2>' +
      '<div class="seg" id="fx-type"><button data-t="out" class="' + (f.type !== 'in' ? 'on' : '') + '">' + tr('Sortie') + '</button><button data-t="in" class="' + (f.type === 'in' ? 'on' : '') + '">' + tr('Entrée') + '</button></div>' +
      '<div class="field"><input class="input amount-in" id="fx-amount" inputmode="' + (decimals() ? 'decimal' : 'numeric') + '" placeholder="0 ' + cur() + '" value="' + (f.amount ? fmtN(f.amount) : '') + '"></div>' +
      '<div class="field"><label>' + tr('Nom') + '</label><input class="input" id="fx-name" maxlength="60" placeholder="' + tr('Ex. Salaire, Loyer, JIRAMA') + '" value="' + h(f.name || '') + '"></div>' +
      '<div class="field"><label>' + tr('Catégorie') + '</label><div class="chips" id="fx-cats"></div></div>' +
      '<div class="field"><label>' + tr('Compte') + '</label><div class="chips" id="fx-acc"></div></div>' +
      '<div class="field"><label>' + tr('Quel jour du mois ?') + '</label><select class="input" id="fx-day">' + days + '</select></div>' +
      '<div class="field"><label>' + tr('Comment l’ajouter ?') + '</label><div class="seg" id="fx-mode"><button data-m="ask" class="' + (f.mode !== 'auto' ? 'on' : '') + '">' + tr('À confirmer') + '</button><button data-m="auto" class="' + (f.mode === 'auto' ? 'on' : '') + '">' + tr('Automatique') + '</button></div>' +
      '<div class="small muted" id="fx-mhint" style="margin-top:6px"></div></div>' +
      (id ? '<div class="row" style="gap:12px;margin:6px 0 10px;align-items:center"><div class="grow"><b>' + tr('Active') + '</b><div class="small muted">' + tr('Désactive-la pour la mettre en pause sans la perdre.') + '</div></div><button class="toggle' + (f.active !== false ? ' on' : '') + '" id="fx-act"></button></div>'
        : '<div class="row" style="gap:12px;margin:6px 0 10px;align-items:center" id="fx-nowrow"><div class="grow"><b>' + tr('Compter aussi ce mois-ci') + '</b><div class="small muted">' + tr('Si le jour est déjà passé ce mois-ci.') + '</div></div><button class="toggle on" id="fx-now"></button></div>') +
      '<div class="actions">' + (id ? '<button class="btn danger" id="fx-del">' + tr('Supprimer') + '</button>' : '') + '<button class="btn primary" id="fx-save">' + tr('Enregistrer') + '</button></div>';
    openSheet(html, function (sh) {
      var g = function (q) { return sh.querySelector(q); }, now = true;
      function drawCats() {
        var cats = f.type === 'in' ? IN_CATS : OUT_CATS;
        if (!cats.some(function (c) { return c.k === f.cat; })) f.cat = f.type === 'in' ? 'salary' : 'home';
        g('#fx-cats').innerHTML = cats.map(function (c) { return '<button class="chip ' + (c.k === f.cat ? 'on' : '') + '" data-c="' + c.k + '">' + c.e + ' ' + c.l + '</button>'; }).join('');
      }
      function drawAcc() {
        if (!f.account || !DB.get('accounts', f.account) || DB.get('accounts', f.account).deleted) f.account = cashAccount().id;
        g('#fx-acc').innerHTML = accounts().map(function (a) { return '<button class="chip ' + (f.account === a.id ? 'on' : '') + '" data-a="' + a.id + '">' + accIcon(a) + ' ' + h(a.name) + '</button>'; }).join('');
      }
      function hint() { g('#fx-mhint').textContent = tr(f.mode === 'auto' ? 'Ajoutée toute seule le jour venu. Idéal pour un montant qui ne change pas (loyer, abonnement).' : 'Le jour venu, une petite carte en haut du Portefeuille te demande de confirmer. Idéal pour un salaire qui peut changer.'); }
      drawCats(); drawAcc(); hint();
      g('#fx-amount').oninput = function () { fmtInput(this); };
      g('#fx-type').onclick = function (e) { var b = e.target.closest('[data-t]'); if (!b) return; f.type = b.getAttribute('data-t'); Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('on', c === b); }); drawCats(); };
      g('#fx-mode').onclick = function (e) { var b = e.target.closest('[data-m]'); if (!b) return; f.mode = b.getAttribute('data-m'); Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('on', c === b); }); hint(); };
      g('#fx-cats').onclick = function (e) { var b = e.target.closest('[data-c]'); if (!b) return; f.cat = b.getAttribute('data-c'); drawCats(); };
      g('#fx-acc').onclick = function (e) { var b = e.target.closest('[data-a]'); if (!b) return; f.account = b.getAttribute('data-a'); drawAcc(); };
      if (g('#fx-act')) g('#fx-act').onclick = function () { f.active = f.active === false; this.classList.toggle('on', f.active !== false); };
      if (g('#fx-now')) g('#fx-now').onclick = function () { now = !now; this.classList.toggle('on', now); };
      g('#fx-save').onclick = function () {
        var n = parseAmt(g('#fx-amount').value); if (!n) { toast('Indique un montant'); g('#fx-amount').focus(); return; }
        var name = g('#fx-name').value.trim(); if (!name) { toast('Donne un nom'); g('#fx-name').focus(); return; }
        f.amount = n; f.name = name; f.day = +g('#fx-day').value || 1;
        if (!id) { var cm = monthKey(today()); f.start = (!now && fixedDate(f, cm) <= today()) ? addMonths(cm, 1) : cm; f.hist = {}; }
        DB.put('fixed', f); closeSheet(); toast('Opération fixe enregistrée'); fixedRun(); render();
      };
      if (id) g('#fx-del').onclick = function () {
        miniMenu(tr('Supprimer cette opération fixe ?'), [['del', 'trash', 'Supprimer', 'del'], ['no', 'x', 'Annuler']], function (k) {
          if (k !== 'del') return; DB.remove('fixed', id); closeSheet(); toast('Supprimée. Les entrées déjà notées restent.'); render();
        });
      };
    });
  }
  function fixedAmount(f, mk) {
    openSheet('<h2>' + h(f.name) + '</h2><div class="small muted" style="margin-bottom:10px">' + tr('Montant de ce mois-ci') + ' (' + fr(fixedDate(f, mk), { month: 'long', year: 'numeric' }) + ')</div>' +
      '<div class="field"><input class="input amount-in" id="fa-amt" inputmode="' + (decimals() ? 'decimal' : 'numeric') + '" value="' + fmtN(f.amount) + '"></div>' +
      '<div class="row" style="gap:12px;margin:0 0 10px;align-items:center"><div class="grow"><b>' + tr('Garder ce montant pour les prochains mois') + '</b></div><button class="toggle" id="fa-keep"></button></div>' +
      '<button class="btn primary block" id="fa-ok">' + ic('check') + ' ' + tr('Confirmer') + '</button>', function (sh) {
      var keep = false, inp = sh.querySelector('#fa-amt');
      inp.oninput = function () { fmtInput(this); };
      sh.querySelector('#fa-keep').onclick = function () { keep = !keep; this.classList.toggle('on', keep); };
      sh.querySelector('#fa-ok').onclick = function () {
        var n = parseAmt(inp.value); if (!n) { toast('Indique un montant'); return; }
        if (keep) DB.put('fixed', { id: f.id, amount: n });
        fixedBook(DB.get('fixed', f.id), mk, n); closeSheet(); toast(f.type === 'in' ? 'Entrée enregistrée' : 'Dépense enregistrée'); render();
      };
      setTimeout(function () { inp.focus(); inp.select(); }, 200);
    });
  }

  function moneyAccounts() {
    var list = accounts(), o = '';
    if (!list.length) {
      return '<div class="card yellow"><h3>' + tr('Mes comptes') + '</h3><div style="font-weight:600">' + tr('Tsiaro calcule le solde de chaque compte à partir de ce que tu notes. Tes codes et mots de passe ne sont jamais demandés.') + '</div></div>' +
        '<button class="btn primary block" data-action="acc-new">+ ' + tr('Compte') + '</button>';
    }
    var total = totalBalance();
    o += '<div class="card yellow"><h3>' + tr('Mon argent total') + '</h3><div class="big">' + signedMoney(total) + '</div>' +
      '<div class="small" style="font-weight:600;margin-top:4px">' + list.length + ' ' + tr(list.length > 1 ? 'comptes' : 'compte') + '</div></div>';
    var pts = [], t = today();
    for (var i = 29; i >= 0; i--) {
      var d = addDays(t, -i), s = sums(txOn(d));
      pts.push({ d: d, 'in': s.in, out: s.out, bal: totalBalance(d) });
    }
    o += tradeChart(pts, tr('Évolution sur 30 jours'));
    var late = list.filter(function (a) { return a.active !== false && a.kind !== 'cash' && needsCheck(a); });
    if (late.length) {
      o += '<div class="card med-alert"><b>' + ic('search') + ' ' + tr('Vérifie tes soldes') + '</b><div class="small">' + tr('Compare avec tes vraies apps (BNI, MVola…). Tsiaro te montre l’écart.') + '</div>' +
        '<button class="btn primary sm" data-action="acc-check" style="margin-top:10px">' + tr('Vérifier') + '</button></div>';
    }
    o += '<div class="section-title"><h2>' + tr('Comptes') + '</h2></div>';
    list.forEach(function (a) {
      var b = accBalance(a);
      o += '<div class="card acc-card"' + (a.active === false ? ' style="opacity:.55"' : '') + '>' +
        '<div class="badge">' + accIcon(a) + '</div><div class="grow"><div style="font-weight:800">' + h(a.name) + '</div>' +
        '<div class="small muted">' + (a.lastCheck ? '✓ ' + tr('Vérifié le') + ' ' + fr(a.lastCheck, { day: 'numeric', month: 'short' }) : accKind(a)[2]) + '</div></div>' +
        '<div class="acc-bal ' + (b < 0 ? 'out' : '') + '">' + signedMoney(b) + '</div>' + arrowBtn('acc', a.id) + '</div>';
    });
    o += '<div class="row" style="gap:8px"><button class="btn primary sm" data-action="tf-new" style="flex:1">' + ic('swap') + ' ' + tr('Transfert') + '</button>' +
      '<button class="btn dark sm" data-action="acc-new" style="flex:1">+ ' + tr('Compte') + '</button></div>';
    var tfs = DB.all('transfers').sort(function (x, y) { return (y.date + (y.time || '')).localeCompare(x.date + (x.time || '')); }).slice(0, 6);
    if (tfs.length) {
      o += '<div class="section-title"><h2>' + tr('Derniers transferts') + '</h2></div><div class="card">' + tfs.map(tfRow).join('') + '</div>';
    }
    return o;
  }
  function tfRow(x) {
    return '<div class="list-item" data-action="tf-open" data-id="' + x.id + '"><div class="badge">' + ic('swap') + '</div><div class="grow"><div class="t">' + h(accName(x.from) || '?') + ' → ' + h(accName(x.to) || '?') + '</div>' +
      '<div class="small muted">' + fr(x.date, { day: 'numeric', month: 'short' }) + (x.fee ? ' · ' + tr('frais') + ' ' + fmtN(x.fee) : '') + (x.note ? ' · ' + h(x.note) : '') + '</div></div><b class="amount">' + fmtN(x.amount) + '</b></div>';
  }

  function openAccount(id) {
    var a = id ? clone(DB.get('accounts', id)) : { name: '', kind: 'bank', opening: 0, openingDate: today(), active: true, order: accounts().length };
    var html = '<h2>' + tr(id ? 'Modifier le compte' : 'Nouveau compte') + '</h2>' +
      '<div class="field"><label>' + tr('Nom') + '</label><input class="input" id="a-name" placeholder="' + tr('Ex. MVola') + '" value="' + h(a.name) + '" maxlength="40"></div>' +
      '<div class="field"><label>' + tr('Type') + '</label><div class="chips" id="a-kind">' + ACC_KINDS.map(function (k) {
        return '<button class="chip ' + (a.kind === k[0] ? 'on' : '') + '" data-v="' + k[0] + '">' + k[1] + ' ' + k[2] + '</button>';
      }).join('') + '</div></div>' +
      '<div class="grid2"><div class="field"><label>' + tr('Solde de départ') + '</label><input class="input" id="a-open" inputmode="decimal" value="' + (a.opening ? fmtN(a.opening) : '0') + '"></div>' +
      '<div class="field"><label>' + tr('à la date du') + '</label><input class="input" type="date" id="a-date" value="' + (a.openingDate || today()) + '"></div></div>' +
      '<div class="small muted" style="margin:-6px 4px 12px">' + tr('Regarde ton solde dans ta vraie app (BNI, MVola…) et recopie-le ici. Ensuite Tsiaro le met à jour avec tes opérations.') + '</div>' +
      (id ? '<div class="card acc-reset"><b>' + ic('trash') + ' ' + tr('Vider le solde (le compte reste)') + '</b>' +
        '<div class="small muted" style="margin:4px 0 10px">' + tr('Choisis ce que tu veux effacer. Le compte lui-même n’est pas supprimé.') + '</div>' +
        '<button class="btn dark sm" id="a-zero" style="width:100%;margin-bottom:8px">' + tr('Mettre le solde de départ à 0') + '</button>' +
        '<button class="btn dark sm" id="a-wipe" style="width:100%">' + tr('Effacer aussi toutes les opérations de ce compte') + '</button></div>' : '') +
      '<div class="actions"><button class="btn primary" id="a-save" style="flex:1">' + tr('Enregistrer') + '</button></div>' +
      (id && isMainCash(a) ? '<div class="small muted" style="text-align:center;margin-top:14px">' + ic('lock') + ' ' + tr('Compte Espèces verrouillé : il ne peut pas être supprimé. Les opérations sans compte y vont automatiquement.') + '</div>' : '') +
      (id && !isMainCash(a) ? '<button class="link out" id="a-del" style="display:block;margin:14px auto 0">' + ic('trash') + ' ' + tr('Supprimer le compte entièrement') + '</button>' : '');
    openSheet(html, function (sh) {
      var g = function (s) { return sh.querySelector(s); };
      if (id) g('#a-zero').onclick = function () {
        DB.put('accounts', { id: id, opening: 0 });
        closeSheet(); toast('Solde de départ remis à 0');
      };
      if (id) g('#a-wipe').onclick = function () {
        var txs = DB.all('transactions').filter(function (t) { return t.account === id; });
        var tfs = DB.all('transfers').filter(function (x) { return x.from === id || x.to === id; });
        if (!confirm(tr('Effacer le solde de départ et') + ' ' + (txs.length + tfs.length) + ' ' + tr('opération(s) de ce compte ? Le compte reste.'))) return;
        txs.forEach(function (t) { DB.remove('transactions', t.id); });
        tfs.forEach(function (x) { DB.remove('transfers', x.id); DB.all('transactions').forEach(function (t) { if (t.transferId === x.id) DB.remove('transactions', t.id); }); });
        DB.put('accounts', { id: id, opening: 0, lastCheck: '' });
        closeSheet(); toast('Compte vidé. Il est toujours là, à 0.');
      };
      g('#a-open').oninput = function () { fmtInput(this); };
      g('#a-kind').onclick = function (e) {
        var b = e.target.closest('[data-v]'); if (!b) return;
        if (id && isMainCash(a)) { toast('Le compte Espèces reste de type Espèces'); return; }
        a.kind = b.getAttribute('data-v');
        Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('on', c === b); });
      };
      g('#a-save').onclick = function () {
        a.name = g('#a-name').value.trim();
        if (!a.name) { toast('Donne un nom au compte'); return; }
        var v = g('#a-open').value.trim(), neg = /^[-−]/.test(v);
        a.opening = (neg ? -1 : 1) * (parseAmt(v.replace(/^[-−]/, '')) || 0);
        a.openingDate = g('#a-date').value || today();
        DB.put('accounts', a);
        closeSheet();
        toast('Compte enregistré');
      };
      if (g('#a-del')) g('#a-del').onclick = function () {
        if (!confirm(tr('Supprimer le compte entièrement ? Ses opérations passent dans Espèces.'))) return;
        DB.remove('accounts', id); adoptOrphans();
        closeSheet(); closeSheet();
      };
    });
  }

  function accountDetail(id) {
    var a = DB.get('accounts', id); if (!a) return;
    var from = a.openingDate || '0000-00-00';
    var moves = DB.all('transactions').filter(function (t) { return t.account === id && t.date >= from; }).map(function (t) {
      var c = catOf(t.cat);
      return { k: t.date + (t.time || ''), html: '<div class="list-item" data-sa="tx" data-id="' + t.id + '"><div class="badge">' + (t.adjust ? ic('search') : c.e) + '</div><div class="grow"><div class="t">' + h(t.adjust ? tr('Ajustement (vérification)') : (t.label || c.l)) + '</div><div class="small muted">' + fr(t.date, { day: 'numeric', month: 'short' }) + (t.time ? ' · ' + t.time : '') + '</div></div><div class="amount ' + (t.type === 'in' ? 'in' : 'out') + '">' + (t.type === 'in' ? '+' : '−') + fmtN(t.amount) + '</div></div>' };
    }).concat(DB.all('transfers').filter(function (x) { return (x.from === id || x.to === id) && x.date >= from; }).map(function (x) {
      var out = x.from === id;
      return { k: x.date + (x.time || ''), html: '<div class="list-item" data-sa="tf" data-id="' + x.id + '"><div class="badge">' + ic('swap') + '</div><div class="grow"><div class="t">' + h(out ? '→ ' + accName(x.to) : '← ' + accName(x.from)) + '</div><div class="small muted">' + fr(x.date, { day: 'numeric', month: 'short' }) + '</div></div><div class="amount ' + (out ? 'out' : 'in') + '">' + (out ? '−' : '+') + fmtN(x.amount) + '</div></div>' };
    })).sort(function (x, y) { return y.k.localeCompare(x.k); }).slice(0, 20);
    var b = accBalance(a);
    var html = '<div class="sum-head"><h2>' + accIcon(a) + ' ' + h(a.name) + '</h2></div>' +
      '<div class="big' + (b < 0 ? ' out' : '') + '" style="margin:0 4px 6px">' + signedMoney(b) + '</div>' +
      '<div class="small muted" style="margin:0 4px 12px">' + tr('Solde de départ') + ' : ' + signedMoney(+a.opening || 0) + ' (' + fr(from, { day: 'numeric', month: 'short', year: 'numeric' }) + ')' +
      (a.lastCheck ? ' · ✓ ' + tr('Vérifié le') + ' ' + fr(a.lastCheck, { day: 'numeric', month: 'short' }) : '') + '</div>' +
      '<div class="row" style="gap:8px;margin-bottom:8px"><button class="btn dark sm" data-sa="add-in" style="flex:1"><span class="in">+</span> ' + tr('Entrée') + '</button><button class="btn dark sm" data-sa="add-out" style="flex:1"><span class="out">−</span> ' + tr('Dépense') + '</button></div>' +
      '<div class="row" style="gap:8px"><button class="btn primary sm" data-sa="check" style="flex:1">' + ic('search') + ' ' + tr('Vérifier le solde') + '</button><button class="btn dark sm" data-sa="tf" style="flex:1">' + ic('swap') + ' ' + tr('Transfert') + '</button></div>' +
      '<div class="section-title"><h2>' + tr('Mouvements') + '</h2></div><div class="card" style="padding:4px 14px">' + (moves.map(function (m) { return m.html; }).join('') || '<div class="small muted" style="padding:10px 0">' + tr('Rien pour l’instant.') + '</div>') + '</div>' +
      '<div class="actions"><button class="btn dark" data-sa="close">' + tr('Fermer') + '</button><button class="btn primary" data-sa="edit">' + ic('edit') + ' ' + tr('Modifier') + '</button></div>';
    openSheet(html, function (sh) {
      sh.onclick = function (e) {
        var r = e.target.closest('[data-sa]'); if (!r) return;
        var k = r.getAttribute('data-sa'), rid = r.getAttribute('data-id');
        if (k === 'close') closeSheet();
        else if (k === 'edit') openAccount(id);
        else if (k === 'check') { closeSheet(); openReconcile(id); }
        else if (k === 'add-in' || k === 'add-out') { closeSheet(); openTx(null, { type: k === 'add-in' ? 'in' : 'out', account: id, date: today() }, function () { accountDetail(id); }); }
        else if (k === 'tf' && rid) { closeSheet(); openTransfer(rid); }
        else if (k === 'tf') { closeSheet(); openTransfer(null, { from: id }); }
        else if (k === 'tx') { closeSheet(); openTx(rid); }
      };
    });
  }

  /** Moving money between your own accounts is not an expense: only the fee is. */
  function openTransfer(id, preset) {
    var list = accounts();
    if (id) {
      var ox = DB.get('transfers', id), alive = function (k) { var a = k && DB.get('accounts', k); return a && !a.deleted; };
      // a transfer that points to a deleted account can't be edited, only deleted
      if (ox && (!alive(ox.from) || !alive(ox.to) || list.length < 2)) {
        if (!confirm(tr('Ce transfert concerne un compte supprimé. Le supprimer ?') + '\n' + fmtN(ox.amount))) return;
        if (ox.feeTxId) DB.remove('transactions', ox.feeTxId);
        DB.remove('transfers', id); toast('Transfert supprimé');
        return;
      }
    }
    if (list.length < 2) { toast('Crée au moins deux comptes'); return; }
    var x = id ? clone(DB.get('transfers', id)) : Object.assign({ from: list[0].id, to: list[1].id, amount: '', fee: '', date: today(), time: nowHM(), note: '' }, preset || {});
    if (x.from === x.to) x.to = (list.filter(function (a) { return a.id !== x.from; })[0] || {}).id;
    var opts = function (sel) { return list.map(function (a) { return '<option value="' + a.id + '"' + (a.id === sel ? ' selected' : '') + '>' + h(a.name) + '</option>'; }).join(''); };
    var html = (id ? '<div class="row between" style="align-items:center"><h2 style="margin:0">' + tr('Modifier le transfert') + '</h2><button class="btn danger sm" id="t-del2">' + ic('trash') + ' ' + tr('Supprimer') + '</button></div><div style="height:12px"></div>'
        : '<h2>' + tr('Nouveau transfert') + '</h2>') +
      '<div class="grid2"><div class="field"><label>' + tr('De') + '</label><select class="input" id="t-from">' + opts(x.from) + '</select></div>' +
      '<div class="field"><label>' + tr('Vers') + '</label><select class="input" id="t-to">' + opts(x.to) + '</select></div></div>' +
      '<div class="field"><label>' + tr('Montant') + '</label><input class="input amount-in" id="t-amount" inputmode="decimal" placeholder="0 ' + cur() + '" value="' + (x.amount ? fmtN(x.amount) : '') + '"></div>' +
      '<div class="field"><label>' + tr('Frais (retrait, envoi…)') + '</label><input class="input" id="t-fee" inputmode="decimal" placeholder="0" value="' + (x.fee ? fmtN(x.fee) : '') + '"></div>' +
      '<div class="grid2"><div class="field"><label>' + tr('Date') + '</label><input class="input" type="date" id="t-date" value="' + x.date + '"></div>' +
      '<div class="field"><label>' + tr('Heure') + '</label><input class="input" type="time" id="t-time" value="' + (x.time || '') + '"></div></div>' +
      '<div class="field"><label>' + tr('Note') + '</label><input class="input" id="t-note" placeholder="' + tr('Ex. retrait au kiosque') + '" value="' + h(x.note) + '" maxlength="80"></div>' +
      '<div class="small muted" style="margin:-4px 4px 12px">' + tr('Un transfert entre tes comptes n’est pas une dépense. Seuls les frais comptent comme dépense.') + '</div>' +
      '<div class="actions">' + (id ? '<button class="btn danger" id="t-del">' + tr('Supprimer') + '</button>' : '') + '<button class="btn primary" id="t-save">' + tr('Enregistrer') + '</button></div>';
    openSheet(html, function (sh) {
      var g = function (s) { return sh.querySelector(s); };
      g('#t-amount').oninput = function () { fmtInput(this); };
      g('#t-fee').oninput = function () { fmtInput(this); };
      g('#t-save').onclick = function () {
        x.from = g('#t-from').value; x.to = g('#t-to').value;
        x.amount = parseAmt(g('#t-amount').value); x.fee = parseAmt(g('#t-fee').value) || 0;
        x.date = g('#t-date').value || today(); x.time = g('#t-time').value; x.note = g('#t-note').value.trim();
        if (x.from === x.to) { toast('Choisis deux comptes différents'); return; }
        if (!x.amount) { toast('Indique un montant'); return; }
        var saved = DB.put('transfers', x);
        var tid = (saved && saved.id) || x.id;
        var fee = x.feeTxId && DB.get('transactions', x.feeTxId);
        if (x.fee) {
          var ft = { type: 'out', cat: 'fees', amount: x.fee, account: x.from, date: x.date, time: x.time, transferId: tid,
            label: tr('Frais') + ' : ' + (DB.get('accounts', x.from) || {}).name + ' → ' + (DB.get('accounts', x.to) || {}).name };
          if (fee && !fee.deleted) ft.id = fee.id;
          var fs = DB.put('transactions', ft);
          if (!x.feeTxId && tid) DB.put('transfers', { id: tid, feeTxId: (fs && fs.id) || ft.id });
        } else if (fee) { DB.remove('transactions', fee.id); DB.put('transfers', { id: tid, feeTxId: null }); }
        closeSheet();
        toast('Transfert enregistré');
      };
      if (id) g('#t-del2').onclick = function () { g('#t-del').onclick(); };
      if (id) g('#t-del').onclick = function () {
        if (!confirm(tr('Supprimer ce transfert ?'))) return;
        if (x.feeTxId) DB.remove('transactions', x.feeTxId);
        DB.remove('transfers', id);
        closeSheet();
      };
    });
  }

  /** Reconciliation: compare with the real balance shown by the bank / mobile money app. */
  function openReconcile(id) {
    var all = accounts().filter(function (a) { return a.active !== false; });
    var choices = all.filter(function (a) { return a.kind !== 'cash'; });
    if (id && !choices.some(function (a) { return a.id === id; })) choices = all.filter(function (a) { return a.id === id; }).concat(choices);
    if (!choices.length) { toast('Ajoute d’abord une banque ou un mobile money'); return; }
    if (!id) id = (choices.filter(needsCheck)[0] || choices[0]).id;
    var html = '<h2>' + tr('Vérifier un solde') + '</h2>' +
      '<div class="field"><label>' + tr('Compte à vérifier') + '</label><select class="input" id="c-acc">' + choices.map(function (a) {
        return '<option value="' + a.id + '"' + (a.id === id ? ' selected' : '') + '>' + h(a.name) + '</option>';
      }).join('') + '</select></div>' +
      '<div class="small muted" style="margin:0 4px 12px">' + tr('Ouvre ta vraie app (ou tape le code solde), puis écris ici le solde exact.') + '</div>' +
      '<div class="card"><div class="row between"><span class="muted">' + tr('Selon Tsiaro') + '</span><b id="c-calc"></b></div></div>' +
      '<div class="field"><label>' + tr('Solde réel') + '</label><input class="input amount-in" id="c-real" inputmode="decimal" placeholder="0 ' + cur() + '"></div>' +
      '<div class="card" id="c-diff" style="display:none"></div>' +
      '<div class="actions"><button class="btn dark" id="c-close">' + tr('Fermer') + '</button><button class="btn primary" id="c-ok">' + tr('Valider') + '</button></div>';
    openSheet(html, function (sh) {
      var g = function (s) { return sh.querySelector(s); }, calc = 0;
      function diff() { var v = g('#c-real').value.trim(); if (!v) return null; return roundCur((/^[-−]/.test(v) ? -1 : 1) * parseAmt(v.replace(/^[-−]/, '')) - calc); }
      function draw() {
        var d = diff(), box = g('#c-diff');
        if (d === null) { box.style.display = 'none'; return; }
        box.style.display = '';
        box.innerHTML = d === 0 ? '<b class="in">' + ic('check') + ' ' + tr('C’est juste, bravo !') + '</b>' :
          '<b class="' + (d > 0 ? 'in' : 'out') + '">' + tr('Écart') + ' : ' + (d > 0 ? '+' : '−') + money(Math.abs(d)) + '</b><div class="small muted" style="margin-top:4px">' +
          tr(d < 0 ? 'Il manque de l’argent : une dépense ou des frais oubliés ?' : 'Il y a plus que prévu : une entrée oubliée ?') + ' ' + tr('« Valider » ajoute un ajustement pour corriger.') + '</div>';
      }
      function pick() { id = g('#c-acc').value; calc = accBalance(id); g('#c-calc').textContent = signedMoney(calc); draw(); }
      pick();
      g('#c-acc').onchange = pick;
      g('#c-real').oninput = function () { fmtInput(this); draw(); };
      g('#c-close').onclick = closeSheet;
      g('#c-ok').onclick = function () {
        var d = diff();
        if (d === null) { toast('Écris le solde réel'); return; }
        if (d) DB.put('transactions', { type: d > 0 ? 'in' : 'out', amount: Math.abs(d), cat: 'other', adjust: true, account: id, date: today(), time: nowHM(), label: '' });
        DB.put('accounts', { id: id, lastCheck: today() });
        closeSheet();
        toast(d ? 'Solde ajusté' : 'Solde vérifié ✓');
      };
      setTimeout(function () { g('#c-real').focus(); }, 250);
    });
  }

  /* ---------- trader-style chart: balance line + income / expense zigzags ---------- */
  function tradeChart(pts, title) {
    if (pts.length < 2) return '';
    var W = 340, H1 = 112, G = 12, H2 = 48, H = H1 + G + H2, n = pts.length;
    var bals = pts.map(function (p) { return p.bal; });
    var bmin = Math.min.apply(null, bals), bmax = Math.max.apply(null, bals);
    if (bmax === bmin) { bmax += 1; bmin -= 1; }
    var pd = (bmax - bmin) * 0.15; bmin -= pd; bmax += pd;
    var vmax = Math.max.apply(null, [1].concat(pts.map(function (p) { return Math.max(p['in'], p.out); })));
    var x = function (i) { return (4 + i * (W - 8) / (n - 1)).toFixed(1); };
    var yb = function (v) { return (6 + (H1 - 12) * (1 - (v - bmin) / (bmax - bmin))).toFixed(1); };
    var yv = function (v) { return (H - 2 - (H2 - 6) * v / vmax).toFixed(1); };
    var path = function (f) { return pts.map(function (p, i) { return (i ? 'L' : 'M') + x(i) + ',' + f(p); }).join(''); };
    var line = path(function (p) { return yb(p.bal); });
    var o = '<svg class="tchart" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' +
      '<defs><linearGradient id="tcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--y1);stop-opacity:.35"/><stop offset="1" style="stop-color:var(--y1);stop-opacity:0"/></linearGradient></defs>';
    for (var k = 1; k < 4; k++) o += '<line class="tc-grid" x1="0" x2="' + W + '" y1="' + (H1 * k / 4).toFixed(1) + '" y2="' + (H1 * k / 4).toFixed(1) + '"/>';
    if (bmin < 0 && bmax > 0) o += '<line class="tc-zero" x1="0" x2="' + W + '" y1="' + yb(0) + '" y2="' + yb(0) + '"/>';
    o += '<line class="tc-grid" x1="0" x2="' + W + '" y1="' + (H1 + G / 2) + '" y2="' + (H1 + G / 2) + '"/>';
    o += '<path d="' + line + 'L' + x(n - 1) + ',' + H1 + 'L' + x(0) + ',' + H1 + 'Z" fill="url(#tcg)"/>';
    o += '<path class="tc-bal" d="' + line + '"/>';
    o += '<path class="tc-in" d="' + path(function (p) { return yv(p['in']); }) + '"/>';
    o += '<path class="tc-out" d="' + path(function (p) { return yv(p.out); }) + '"/>';
    o += '<circle class="tc-dot" cx="' + x(n - 1) + '" cy="' + yb(pts[n - 1].bal) + '" r="3.5"/>';
    o += '<line id="tc-cur" class="tc-cur" x1="-10" x2="-10" y1="0" y2="' + H + '"/>';
    pts.forEach(function (p, i) {
      o += '<rect data-action="chart-pt" data-i="' + i + '" x="' + (x(i) - W / n / 2) + '" y="0" width="' + (W / n) + '" height="' + H + '" fill="transparent"/>';
    });
    o += '</svg>';
    S.chartPts = pts;
    var last = pts[n - 1];
    return '<div class="card chart-card"><div class="row between" style="align-items:baseline"><h3 style="margin:0">' + title + '</h3><b class="' + (last.bal < 0 ? 'out' : '') + '">' + signedMoney(last.bal) + '</b></div>' +
      '<div class="small muted" id="tc-cap" style="min-height:18px;margin:4px 0 6px">' + (HINTS ? tr('Touche le graphique pour voir un jour.') : '') + '</div>' + o +
      '<div class="row small muted" style="gap:14px;margin-top:8px"><span><b style="color:var(--y1)">━</b> ' + tr('Solde') + '</span><span><b class="in">━</b> ' + tr('Entrées') + '</span><span><b class="out">━</b> ' + tr('Dépenses') + '</span></div></div>';
  }
  function chartPoint(i) {
    var p = (S.chartPts || [])[i], cap = $('#tc-cap'), cl = $('#tc-cur'); if (!p || !cap) return;
    cap.innerHTML = '<b>' + cap_(fr(p.d, { weekday: 'short', day: 'numeric', month: 'short' })) + '</b> · <span class="in">+' + fmtN(p['in']) + '</span> · <span class="out">−' + fmtN(p.out) + '</span> · ' + tr('solde') + ' <b>' + signedMoney(p.bal) + '</b>';
    var n = S.chartPts.length, xx = (4 + i * (340 - 8) / (n - 1)).toFixed(1);
    if (cl) { cl.setAttribute('x1', xx); cl.setAttribute('x2', xx); }
  }
  function cap_(s) { return cap(s); }
  /** Points for a period: daily income / expenses and the balance (accounts total, or cumulated net if no account). */
  function periodPoints(a, b) {
    var end = b > today() && a <= today() ? today() : b, pts = [], hasAcc = accounts().length > 0, run = 0;
    for (var d = a; d <= end; d = addDays(d, 1)) {
      var s = sums(txOn(d));
      run += s.in - s.out;
      pts.push({ d: d, 'in': s.in, out: s.out, bal: hasAcc ? totalBalance(d) : run });
    }
    return pts;
  }

  /* ---------- LOANS + simulators ---------- */
  function addMonthsD(s, k) {
    var p = s.split('-'), dt = new Date(+p[0], +p[1] - 1 + k, 1);
    var last = new Date(dt.getFullYear(), dt.getMonth() + 1, 0).getDate();
    dt.setDate(Math.min(+p[2], last));
    return iso(dt);
  }
  /** Constant monthly instalment ("annuité constante"), the usual way banks and microfinance compute a loan. */
  function amort(P, ratePct, n) {
    P = +P || 0; n = Math.max(1, Math.round(+n || 1));
    var r = (+ratePct || 0) / 1200, M = r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n, bal = P, rows = [];
    for (var k = 1; k <= n; k++) {
      var it = bal * r, pr = M - it; bal = Math.max(0, bal - pr);
      rows.push({ k: k, m: M, it: it, pr: pr, bal: bal });
    }
    return { M: M, total: M * n, interest: M * n - P, rows: rows };
  }
  function loanPays(l) { return DB.all('transactions').filter(function (t) { return t.loanId === l.id; }); }
  function loanState(l) {
    var a = amort(l.principal, l.rate, l.months), k = Math.min(loanPays(l).length, l.months);
    var next = k < l.months ? addMonthsD(l.start, k) : null;
    return { a: a, k: k, M: roundCur(a.M), left: roundCur(a.M * (l.months - k)), capLeft: roundCur(k ? a.rows[k - 1].bal : +l.principal), next: next, late: next && next < today(), done: k >= l.months };
  }
  function avgMonthlyNet() {
    var mk = monthKey(today()), tot = 0;
    for (var i = 1; i <= 3; i++) { var m = addMonths(mk, -i), s = sums(txBetween(monthStart(m), m + '-' + pad(daysInMonth(m)))); tot += s.in - s.out; }
    return tot / 3;
  }

  function moneyLoans() {
    var list = DB.all('loans').sort(function (a, b) { return (a.createdAt || 0) - (b.createdAt || 0); }), o = '';
    o += '<div class="section-title"><h2>' + tr('Mes prêts') + '</h2><button class="link" data-action="loan-new">+ ' + tr('Ajouter') + '</button></div>';
    if (!list.length) o += '<div class="card"><div class="empty">' + tr('Aucun prêt suivi. Ajoute ton prêt pour voir ce qu’il reste à payer et recevoir un rappel à chaque mensualité.') + '</div></div>';
    list.forEach(function (l) {
      var s = loanState(l), pct = Math.round(s.k * 100 / l.months);
      o += '<div class="card' + (s.done ? '' : ' yellow') + '" data-action="loan-open" data-id="' + l.id + '"><div class="row between"><h3 style="margin:0">' + h(l.name) + '</h3><span class="small" style="font-weight:700">' + s.k + ' / ' + l.months + '</span></div>' +
        '<div class="progress" style="margin:10px 0"><i style="width:' + pct + '%"></i></div>' +
        '<div class="grid3"><div class="stat"><div class="lbl">' + tr('Mensualité') + '</div><div class="val">' + fmtN(s.M) + '</div></div>' +
        '<div class="stat"><div class="lbl">' + tr('Reste à payer') + '</div><div class="val">' + fmtN(s.left) + '</div></div>' +
        '<div class="stat"><div class="lbl">' + tr('Prochaine') + '</div><div class="val">' + (s.done ? '✓' : fr(s.next, { day: 'numeric', month: 'short' })) + '</div></div></div>' +
        (s.late ? '<div class="small out" style="margin-top:8px;font-weight:700">' + ic('alert') + ' ' + tr('Mensualité en retard') + '</div>' : '') +
        (!webNoCt() && l.contact && (l.contact.name || l.contact.phone) ? '<div class="row between loanct"><span class="small">' + ic('user') + ' ' + h(l.contact.name || l.contact.phone) + '</span>' + (l.contact.phone ? '<span class="row" style="gap:6px"><button class="btn dark sm" data-action="loan-msg" data-id="' + l.id + '">' + ic('chat') + ' ' + tr('Message') + '</button>' + (s.done ? '' : '<button class="btn dark sm" data-action="loan-paymm" data-id="' + l.id + '">' + ic('wallet') + ' ' + tr('Payer') + '</button>') + '</span>' : '') + '</div>' : '') +
        (s.done ? '' : '<button class="btn ' + (s.late ? 'primary' : 'dark') + ' sm block" data-action="loan-pay" data-id="' + l.id + '" style="margin-top:12px">✓ ' + tr('J’ai payé la mensualité') + ' (' + money(s.M) + ')</button>') + '</div>';
    });
    o += '<div class="section-title"><h2>' + tr('Simulateurs') + '</h2></div>' +
      '<div class="sim-grid"><button class="card sim-btn" data-action="sim-loan"><b>' + ic('bank') + ' ' + tr('Prêt') + '</b><span class="small muted">' + tr('Mensualité, coût total, est-ce que ça passe ?') + '</span></button>' +
      '<button class="card sim-btn" data-action="sim-save"><b>' + ic('target') + ' ' + tr('Épargne') + '</b><span class="small muted">' + tr('Combien mettre de côté pour ton objectif') + '</span></button></div>' +
      '<div class="small muted" style="text-align:center;margin:6px 10px">' + tr('Astuce : compare toujours le TEG (taux effectif global). Il inclut les frais de dossier et l’assurance, pas seulement le taux affiché.') + '</div>';
    return o;
  }

  function payLoan(id) {
    var l = DB.get('loans', id); if (!l) return;
    var s = loanState(l); if (s.done) return;
    if (!confirm(tr('Enregistrer le paiement de la mensualité') + ' ' + (s.k + 1) + '/' + l.months + ' (' + money(s.M) + ') ?')) return;
    DB.put('transactions', { type: 'out', cat: 'loan', amount: s.M, label: l.name + ' ' + (s.k + 1) + '/' + l.months, loanId: id, account: l.account || '', date: today(), time: nowHM() });
    toast('Mensualité enregistrée');
  }

  function openLoan(id, preset) {
    var l = id ? clone(DB.get('loans', id)) : Object.assign({ name: '', lender: '', principal: '', rate: '', months: 12, start: addMonthsD(today(), 1), account: (accounts()[0] || {}).id || '' }, preset || {});
    var html = '<h2>' + tr(id ? 'Modifier le prêt' : 'Suivre un prêt') + '</h2>' +
      '<div class="field"><label>' + tr('Nom') + '</label><input class="input" id="l-name" placeholder="' + tr('Ex. Prêt moto BNI') + '" value="' + h(l.name) + '" maxlength="50"></div>' +
      '<div class="grid2"><div class="field"><label>' + tr('Montant emprunté') + '</label><input class="input" id="l-p" inputmode="decimal" value="' + (l.principal ? fmtN(l.principal) : '') + '"></div>' +
      '<div class="field"><label>' + tr('Taux annuel (%)') + '</label><input class="input" id="l-r" inputmode="decimal" placeholder="' + tr('Ex. 16') + '" value="' + (l.rate === '' ? '' : l.rate) + '"></div></div>' +
      '<div class="grid2"><div class="field"><label>' + tr('Durée (mois)') + '</label><input class="input" id="l-n" inputmode="numeric" value="' + l.months + '"></div>' +
      '<div class="field"><label>' + tr('1re mensualité le') + '</label><input class="input" type="date" id="l-s" value="' + l.start + '"></div></div>' +
      contactFieldHtml() +
      '<div class="field"><label>' + tr('Payé depuis le compte') + '</label><select class="input" id="l-acc"><option value="">—</option>' + accounts().map(function (a) {
        return '<option value="' + a.id + '"' + (a.id === l.account ? ' selected' : '') + '>' + h(a.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="card" id="l-out"></div>' +
      '<div class="small muted" style="margin:-4px 4px 12px">' + tr('Tu as déjà payé des mensualités ? Ajoute-les ensuite avec « J’ai payé ».') + '</div>' +
      '<div class="actions">' + (id ? '<button class="btn danger" id="l-del">' + tr('Supprimer') + '</button>' : '') + '<button class="btn primary" id="l-save">' + tr('Enregistrer') + '</button></div>';
    openSheet(html, function (sh) {
      var g = function (s) { return sh.querySelector(s); };
      function read() {
        return { p: parseAmt(g('#l-p').value), r: parseFloat(String(g('#l-r').value).replace(',', '.')) || 0, n: parseInt(g('#l-n').value, 10) || 0 };
      }
      function calc() {
        var v = read();
        g('#l-out').innerHTML = v.p && v.n ? (function () { var a = amort(v.p, v.r, v.n); return '<div class="grid3"><div class="stat"><div class="lbl">' + tr('Mensualité') + '</div><div class="val">' + fmtN(roundCur(a.M)) + '</div></div><div class="stat"><div class="lbl">' + tr('Intérêts') + '</div><div class="val">' + fmtN(roundCur(a.interest)) + '</div></div><div class="stat"><div class="lbl">' + tr('Total') + '</div><div class="val">' + fmtN(roundCur(a.total)) + '</div></div></div>'; })() : '<div class="small muted">' + tr('Remplis le montant et la durée.') + '</div>';
      }
      g('#l-p').oninput = function () { fmtInput(this); calc(); };
      g('#l-r').oninput = calc; g('#l-n').oninput = calc;
      calc();
      mountContactField(g('.ctbox'), function () { return l.contact; }, function (c) { l.contact = c; });
      g('#l-save').onclick = function () {
        var v = read();
        l.name = g('#l-name').value.trim() || tr('Mon prêt');
        if (!v.p) { toast('Indique le montant emprunté'); return; }
        if (!v.n || v.n > 600) { toast('Indique la durée en mois'); return; }
        l.principal = v.p; l.rate = v.r; l.months = v.n; l.start = g('#l-s').value || today(); l.account = g('#l-acc').value;
        if (!l.contact) l.contact = null;
        DB.put('loans', l);
        closeAllSheets();
        S.moneyMode = 'loans'; setTab('money');
        toast('Prêt enregistré');
      };
      if (id) g('#l-del').onclick = function () {
        if (!confirm(tr('Supprimer ce prêt ? Les paiements déjà notés restent dans tes dépenses.'))) return;
        DB.remove('loans', id);
        closeAllSheets();
      };
    });
  }

  function loanDetail(id) {
    var l = DB.get('loans', id); if (!l) return;
    var s = loanState(l);
    var rows = s.a.rows.map(function (r) {
      var due = addMonthsD(l.start, r.k - 1), paid = r.k <= s.k;
      return '<tr class="' + (paid ? 'paid' : due < today() ? 'late' : '') + '"><td>' + r.k + '</td><td>' + fr(due, { day: 'numeric', month: 'short', year: '2-digit' }) + '</td><td>' + fmtN(roundCur(r.it)) + '</td><td>' + fmtN(roundCur(r.pr)) + '</td><td>' + fmtN(roundCur(r.bal)) + '</td><td>' + (paid ? '✓' : '') + '</td></tr>';
    }).join('');
    var html = '<div class="sum-head"><h2>' + ic('bank') + ' ' + h(l.name) + '</h2></div>' +
      '<div class="sum-meta"><span class="pill acc">' + money(+l.principal) + '</span><span class="pill">' + (+l.rate || 0) + ' % / ' + tr('an') + '</span><span class="pill">' + l.months + ' ' + tr('mois') + '</span>' + (l.account ? '<span class="pill">' + h(accName(l.account)) + '</span>' : '') + '</div>' +
      '<div class="card"><div class="grid3"><div class="stat"><div class="lbl">' + tr('Capital restant') + '</div><div class="val">' + fmtN(s.capLeft) + '</div></div><div class="stat"><div class="lbl">' + tr('Intérêts totaux') + '</div><div class="val">' + fmtN(roundCur(s.a.interest)) + '</div></div><div class="stat"><div class="lbl">' + tr('Coût total') + '</div><div class="val">' + fmtN(roundCur(s.a.total)) + '</div></div></div></div>' +
      '<div class="section-title"><h2>' + tr('Échéancier') + '</h2></div><div class="card" style="padding:6px;overflow-x:auto"><table class="sched"><tr><th>#</th><th>' + tr('Date') + '</th><th>' + tr('Intérêts') + '</th><th>' + tr('Capital') + '</th><th>' + tr('Restant') + '</th><th></th></tr>' + rows + '</table></div>' +
      '<div class="row" style="gap:8px"><button class="btn dark sm" data-sa="xls" style="flex:1">' + ic('download') + ' Excel</button><button class="btn dark sm" data-sa="edit" style="flex:1">' + ic('edit') + ' ' + tr('Modifier') + '</button></div>' +
      '<div class="actions"><button class="btn dark" data-sa="close">' + tr('Fermer') + '</button>' + (s.done ? '' : '<button class="btn primary" data-sa="pay">✓ ' + tr('J’ai payé') + '</button>') + '</div>';
    openSheet(html, function (sh) {
      sh.onclick = function (e) {
        var b = e.target.closest('[data-sa]'); if (!b) return;
        var k = b.getAttribute('data-sa');
        if (k === 'close') closeSheet();
        else if (k === 'edit') { closeSheet(); openLoan(id); }
        else if (k === 'pay') { closeSheet(); payLoan(id); }
        else if (k === 'xls') {
          var H = function (v) { return { v: tr(v), s: 'h' }; };
          var data = [[{ v: l.name, s: 'b' }], [tr('Montant emprunté'), +l.principal], [tr('Taux annuel (%)'), +l.rate || 0], [tr('Durée (mois)'), l.months], [tr('Mensualité'), roundCur(s.a.M)], [tr('Intérêts totaux'), roundCur(s.a.interest)], [tr('Coût total'), roundCur(s.a.total)], [],
            [H('#'), H('Date'), H('Mensualité'), H('Intérêts'), H('Capital'), H('Restant'), H('Payé')]];
          s.a.rows.forEach(function (r) { data.push([r.k, addMonthsD(l.start, r.k - 1), roundCur(r.m), roundCur(r.it), roundCur(r.pr), roundCur(r.bal), r.k <= s.k ? '✓' : '']); });
          saveFile('Tsiaro-' + l.name.replace(/[^\w-]+/g, '-') + '.xlsx', XLSX.build([{ name: tr('Échéancier'), cols: [6, 12, 14, 14, 14, 14, 8], rows: data }]), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        }
      };
    });
  }

  function simLoan() {
    var net = avgMonthlyNet();
    var html = '<h2>' + ic('bank') + ' ' + tr('Simulateur de prêt') + '</h2>' +
      '<div class="field"><label>' + tr('Montant emprunté') + '</label><input class="input amount-in" id="s-p" inputmode="decimal" placeholder="0 ' + cur() + '"></div>' +
      '<div class="grid2"><div class="field"><label>' + tr('Taux annuel (%)') + '</label><input class="input" id="s-r" inputmode="decimal" placeholder="' + tr('Ex. 16') + '"></div>' +
      '<div class="field"><label>' + tr('Durée (mois)') + '</label><input class="input" id="s-n" inputmode="numeric" value="12"></div></div>' +
      '<div class="card yellow" id="s-out"></div><div class="card" id="s-cap"></div>' +
      '<div class="actions"><button class="btn dark" id="s-close">' + tr('Fermer') + '</button><button class="btn primary" id="s-follow">' + tr('Suivre ce prêt') + '</button></div>';
    openSheet(html, function (sh) {
      var g = function (s) { return sh.querySelector(s); };
      function v() { return { p: parseAmt(g('#s-p').value), r: parseFloat(String(g('#s-r').value).replace(',', '.')) || 0, n: parseInt(g('#s-n').value, 10) || 0 }; }
      function calc() {
        var x = v();
        if (!x.p || !x.n) { g('#s-out').innerHTML = '<div style="font-weight:600">' + tr('Remplis le montant et la durée.') + '</div>'; g('#s-cap').style.display = 'none'; return; }
        var a = amort(x.p, x.r, x.n), M = roundCur(a.M);
        g('#s-out').innerHTML = '<h3>' + tr('Résultat') + '</h3><div class="big">' + money(M) + ' <span class="small">/ ' + tr('mois') + '</span></div>' +
          '<div class="grid2" style="margin-top:10px"><div class="stat"><div class="lbl">' + tr('Intérêts') + '</div><div class="val">' + fmtN(roundCur(a.interest)) + '</div></div><div class="stat"><div class="lbl">' + tr('Coût total') + '</div><div class="val">' + fmtN(roundCur(a.total)) + '</div></div></div>';
        var box = g('#s-cap'); box.style.display = '';
        if (!DB.all('transactions').length) { box.innerHTML = '<div class="small muted">' + tr('Note tes entrées et dépenses quelques semaines : Tsiaro te dira si cette mensualité passe.') + '</div>'; return; }
        var after = roundCur(net - M), share = net > 0 ? Math.round(M * 100 / net) : null;
        box.innerHTML = '<b>' + tr('Est-ce que ça passe ?') + '</b><div class="small muted" style="margin:4px 0 8px">' + tr('Ce qu’il te reste en moyenne chaque mois (3 derniers mois)') + ' : <b>' + signedMoney(roundCur(net)) + '</b></div>' +
          '<div class="' + (after >= 0 && share !== null && share <= 40 ? 'in' : 'out') + '" style="font-weight:800">' + tr('Après la mensualité') + ' : ' + signedMoney(after) + ' / ' + tr('mois') + '</div>' +
          '<div class="small muted" style="margin-top:6px">' + (share === null ? tr('Aujourd’hui tu dépenses plus que tu ne gagnes : un prêt serait risqué.') : share <= 30 ? tr('La mensualité prend une part raisonnable de ta marge.') : share <= 40 ? tr('C’est serré : garde une réserve pour les imprévus.') : tr('Trop lourd : allonge la durée, réduis le montant ou attends.')) + '</div>';
      }
      g('#s-p').oninput = function () { fmtInput(this); calc(); };
      g('#s-r').oninput = calc; g('#s-n').oninput = calc;
      calc();
      g('#s-close').onclick = closeSheet;
      g('#s-follow').onclick = function () { var x = v(); closeSheet(); openLoan(null, { principal: x.p || '', rate: x.r || '', months: x.n || 12 }); };
    });
  }

  function simSave() {
    var html = '<h2>' + ic('target') + ' ' + tr('Simulateur d’épargne') + '</h2>' +
      '<div class="seg" id="v-mode"><button data-m="goal" class="on">' + tr('J’ai un objectif') + '</button><button data-m="plan">' + tr('J’épargne chaque mois') + '</button></div>' +
      '<div id="v-goal"><div class="field"><label>' + tr('Objectif') + '</label><input class="input amount-in" id="v-target" inputmode="decimal" placeholder="0 ' + cur() + '"></div>' +
      '<div class="grid2"><div class="field"><label>' + tr('Déjà épargné') + '</label><input class="input" id="v-have" inputmode="decimal" placeholder="0"></div>' +
      '<div class="field"><label>' + tr('Pour le') + '</label><input class="input" type="date" id="v-date" value="' + addMonthsD(today(), 6) + '"></div></div></div>' +
      '<div id="v-plan" style="display:none"><div class="field"><label>' + tr('Je mets de côté chaque mois') + '</label><input class="input amount-in" id="v-month" inputmode="decimal" placeholder="0 ' + cur() + '"></div>' +
      '<div class="grid2"><div class="field"><label>' + tr('Pendant (mois)') + '</label><input class="input" id="v-n" inputmode="numeric" value="12"></div>' +
      '<div class="field"><label>' + tr('Taux annuel (%)') + '</label><input class="input" id="v-r" inputmode="decimal" placeholder="0"></div></div></div>' +
      '<div class="card yellow" id="v-out"></div>' +
      '<div class="actions"><button class="btn primary" id="v-close">' + tr('Fermer') + '</button></div>';
    openSheet(html, function (sh) {
      var g = function (s) { return sh.querySelector(s); }, mode = 'goal';
      function calc() {
        var out = g('#v-out');
        if (mode === 'goal') {
          var T = parseAmt(g('#v-target').value), have = parseAmt(g('#v-have').value) || 0, d = g('#v-date').value;
          if (!T || !d) { out.innerHTML = '<div style="font-weight:600">' + tr('Écris ton objectif et la date.') + '</div>'; return; }
          var p0 = today().split('-'), p1 = d.split('-'), months = Math.max(1, (+p1[0] - +p0[0]) * 12 + (+p1[1] - +p0[1]));
          var per = roundCur(Math.max(0, T - have) / months);
          out.innerHTML = '<h3>' + tr('À mettre de côté') + '</h3><div class="big">' + money(per) + ' <span class="small">/ ' + tr('mois') + '</span></div>' +
            '<div class="small" style="font-weight:600;margin-top:6px">' + tr('pendant') + ' ' + months + ' ' + tr('mois') + ' · ' + tr('soit environ') + ' ' + money(roundCur(per * 12 / 52)) + ' / ' + tr('semaine') + '</div>';
        } else {
          var A = parseAmt(g('#v-month').value), n = parseInt(g('#v-n').value, 10) || 0, r = (parseFloat(String(g('#v-r').value).replace(',', '.')) || 0) / 1200;
          if (!A || !n) { out.innerHTML = '<div style="font-weight:600">' + tr('Écris le montant mensuel et la durée.') + '</div>'; return; }
          var FV = r ? A * (Math.pow(1 + r, n) - 1) / r : A * n;
          out.innerHTML = '<h3>' + tr('Tu auras') + '</h3><div class="big">' + money(roundCur(FV)) + '</div>' +
            '<div class="small" style="font-weight:600;margin-top:6px">' + tr('dont versements') + ' ' + money(roundCur(A * n)) + (r ? ' · ' + tr('intérêts') + ' ' + money(roundCur(FV - A * n)) : '') + '</div>';
        }
      }
      g('#v-mode').onclick = function (e) {
        var b = e.target.closest('[data-m]'); if (!b) return;
        mode = b.getAttribute('data-m');
        Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('on', c === b); });
        g('#v-goal').style.display = mode === 'goal' ? '' : 'none';
        g('#v-plan').style.display = mode === 'plan' ? '' : 'none';
        calc();
      };
      ['#v-target', '#v-have', '#v-month'].forEach(function (s) { g(s).oninput = function () { fmtInput(this); calc(); }; });
      ['#v-date', '#v-n', '#v-r'].forEach(function (s) { g(s).oninput = calc; });
      g('#v-close').onclick = closeSheet;
      calc();
    });
  }

  /* ---------- WHAT'S NEW (shown once after each update) ---------- */
  // Each entry: version, date, new features, fixes, things to do after installing. [fr, en] pairs.
  var CHANGELOG = [
    { v: '2.0.6', d: '2026-12-14',
      add: [
        ['Bouton « Payer » dans la bulle d\'une dépense avec contact, et sur un prêt : choisis MVola, Orange Money ou Airtel Money. L\'appli s\'ouvre si elle est installée, sinon le code USSD (#111*1*2#, #144#, *436#) est tapé pour toi. Le numéro du contact est copié.', '"Pay" button in the bubble of an expense with a contact, and on a loan: choose MVola, Orange Money or Airtel Money. The app opens if it is installed, otherwise the USSD code (#111*1*2#, #144#, *436#) is typed for you. The contact\'s number is copied.'],
        ['« Demander » aussi dans la fenêtre de catégorie et à côté du contact quand tu modifies une opération.', '"Request" also in the category window and next to the contact when you edit an operation.']
      ],
      fix: [
        ['Portefeuille plus léger : opérations fixes et cours du jour sur une seule ligne chacun.', 'Lighter Wallet: fixed operations and exchange rate on one line each.'],
        ['Un seul bouton rond (+) dans le Portefeuille ; le « ? » est dans Réglages > Guide ; les petites phrases d\'aide ne s\'affichent que les 5 premières fois.', 'Only one round button (+) in the Wallet; the "?" is in Settings > Guide; the small help lines only show the first 5 times.']
      ],
      todo: [],
      try: [
        { t: ['Payer un contact', 'Pay a contact'], s: [
          ['Touche la petite flèche d\'une dépense qui a un contact, puis « Payer ».', 'Tap the small arrow of an expense with a contact, then "Pay".'],
          ['Choisis ton opérateur : l\'appli s\'ouvre, ou le clavier d\'appel avec le code.', 'Choose your operator: the app opens, or the dialer with the code.'],
          ['Colle le numéro (il est déjà copié) et valide avec ton code secret chez l\'opérateur.', 'Paste the number (already copied) and confirm with your secret code at the operator.']] }
      ] },
    { v: '2.0.5', d: '2026-12-14',
      add: [
        ['Portefeuille : ligne « Contact (facultatif) » dans Dépense, Entrée et Prêt. On choisit la personne dans les contacts du téléphone.', 'Wallet: "Contact (optional)" line in Expense, Income and Loan. You pick the person from the phone\'s contacts.'],
        ['Bulle d\'une opération : bouton « Demander » (dépense) ou « Remercier » (entrée). Il ouvre WhatsApp ou SMS avec un message déjà écrit, que tu peux modifier.', 'Operation bubble: "Request" (expense) or "Thank" (income) button. It opens WhatsApp or SMS with a ready message you can change.'],
        ['Prêts : le contact s\'affiche sur la carte, avec un bouton « Message » qui rappelle la prochaine mensualité.', 'Loans: the contact shows on the card, with a "Message" button about the next instalment.']
      ],
      fix: [
        ['Notes à côté d\'un PDF ou en écran partagé : les boutons de mise en forme passent à la ligne au lieu d\'être cachés.', 'Notes next to a PDF or in split screen: the formatting buttons wrap to the next line instead of being hidden.']
      ],
      todo: [
        ['Plus tard : ouvrir MVola / Orange Money pour envoyer l\'argent.', 'Later: open MVola / Orange Money to send the money.']
      ],
      try: [
        { t: ['Demander un remboursement', 'Ask to be paid back'], s: [
          ['Ajoute une dépense, touche « Choisir un contact » et choisis la personne.', 'Add an expense, tap "Choose a contact" and pick the person.'],
          ['Dans la liste, touche la petite flèche de l\'opération, puis « Demander ».', 'In the list, tap the small arrow of the operation, then "Request".'],
          ['Choisis WhatsApp : le message est prêt, tu peux le modifier puis l\'envoyer.', 'Choose WhatsApp: the message is ready, you can change it and send it.']] }
      ] },
    { v: '2.0.4', d: '2026-12-14',
      add: [
        ['Notes : bouton « personne » dans la barre de mise en forme. Il ouvre la liste de contacts du téléphone (celle de ton compte Google) et ajoute une petite carte avec le nom et le numéro.', 'Notes: "person" button in the formatting bar. It opens the phone\'s contact list (your Google account\'s) and adds a small card with the name and number.'],
        ['Touche la carte : Appeler, WhatsApp, SMS, Copier le numéro ou Retirer la carte. Tsiaro lit seulement le contact que tu choisis.', 'Tap the card: Call, WhatsApp, SMS, Copy number or Remove the card. Tsiaro only reads the contact you pick.']
      ],
      fix: [],
      todo: [],
      try: [
        { t: ['Ajouter un contact dans une note', 'Add a contact to a note'], s: [
          ['Ouvre une note texte et place le curseur où tu veux.', 'Open a text note and put the cursor where you want.'],
          ['Touche le bouton « personne » (à côté de la case à cocher) et choisis un contact.', 'Tap the "person" button (next to the checkbox) and pick a contact.'],
          ['Touche la carte, puis WhatsApp : la discussion s\'ouvre.', 'Tap the card, then WhatsApp: the chat opens.']] }
      ] },
    { v: '2.0.3', d: '2026-12-14',
      add: [],
      fix: [
        ['Dessin sur téléphone : les 8 outils tiennent sur une seule ligne, donc les couleurs et l\'épaisseur du crayon et de la gomme sont de nouveau visibles.', 'Drawing on phones: the 8 tools fit on one line, so the colours and the pen and eraser size are visible again.']
      ],
      todo: [] },
    { v: '2.0.2', d: '2026-12-14',
      add: [
        ['Dessin : nouvel outil Sélection (la boucle). Entoure des traits, des formes ou des textes, puis fais-les glisser pour les déplacer. Une petite bulle propose Dupliquer et Supprimer.', 'Drawing: new Select tool (the loop). Circle strokes, shapes or texts, then drag them to move them. A small bubble offers Duplicate and Delete.'],
        ['Dessin : forme Triangle. Le bouton des formes ouvre un petit menu : trait droit, carré, rond, triangle.', 'Drawing: Triangle shape. The shapes button opens a small menu: straight line, square, circle, triangle.']
      ],
      fix: [
        ['Dessin : la gomme efface aussi petit à petit les traits droits et les formes (avant, elle les supprimait d\'un coup).', 'Drawing: the eraser now also erases straight lines and shapes bit by bit (before, it deleted them at once).'],
        ['PDF à côté d\'une note (2 ou 3 parties) : tu peux dézoomer jusqu\'à 30 % avec « − » ou en pinçant, pour voir une page entière. Touche le pourcentage pour revenir à 100 %.', 'PDF next to a note (2 or 3 parts): you can zoom out down to 30 % with "−" or by pinching, to see a whole page. Tap the percentage to go back to 100 %.']
      ],
      todo: [],
      try: [
        { t: ['Déplacer une partie du dessin', 'Move part of a drawing'], s: [
          ['Dans un dessin, touche la boucle en bas (à côté du T).', 'In a drawing, tap the loop at the bottom (next to the T).'],
          ['Entoure ce que tu veux déplacer : un cadre en pointillés apparaît.', 'Circle what you want to move: a dotted frame appears.'],
          ['Pose le stylet dans le cadre et fais glisser. « Annuler » remet tout en place.', 'Put the stylus inside the frame and drag. "Undo" puts everything back.']] },
        { t: ['Gommer une ligne droite', 'Erase a straight line'], s: [
          ['Trace une ligne droite ou un carré, prends la gomme et passe sur un morceau : seul ce morceau disparaît.', 'Draw a straight line or a square, take the eraser and rub one part: only that part disappears.']] },
        { t: ['Dézoomer le PDF', 'Zoom out the PDF'], s: [
          ['Ouvre une note, ajoute un PDF avec le bouton livre, puis touche « − » plusieurs fois.', 'Open a note, add a PDF with the book button, then tap "−" several times.']] }
      ] },
    { v: '2.0.1', d: '2026-12-13',
      add: [
        ['Portefeuille > Mois : petite icône tableau en haut à droite du « Bilan du mois ». Elle ouvre le récap jour par jour : date, entrées en vert, sorties en rouge, solde qui évolue, total.', 'Wallet > Month: small table icon at the top right of "Month summary". It opens the day-by-day recap: date, income in green, expenses in red, running balance, total.'],
        ['Touche un jour du récap pour voir ses opérations ; le bouton ⬇ exporte le mois en Excel.', 'Tap a day in the recap to see its entries; the ⬇ button exports the month to Excel.']
      ],
      fix: [], todo: [],
      try: [
        { t: ['Voir le récap du mois', 'See the month recap'], s: [
          ['Ouvre Portefeuille, puis Mois.', 'Open Wallet, then Month.'],
          ['Touche l’icône tableau en haut à droite du « Bilan du mois ».', 'Tap the table icon at the top right of "Month summary".'],
          ['Touche un jour pour déplier ses opérations.', 'Tap a day to unfold its entries.']] }
      ]
    },
    { v: '2.0.0-alpha5', d: '2026-12-13',
      add: [],
      fix: [
        ['Synchro : si la case « Google Drive » n’a pas été cochée sur la page de Google, Tsiaro l’explique clairement (au lieu de « http403 ») et demande de se reconnecter.', 'Sync: if the "Google Drive" box was not ticked on Google\'s page, Tsiaro explains it clearly (instead of "http403") and asks to sign in again.'],
        ['Rappel avant la connexion : laisser cochée la case Google Drive.', 'Reminder before signing in: keep the Google Drive box ticked.']
      ],
      todo: [],
      try: []
    },
    { v: '2.0.0-alpha4', d: '2026-12-13',
      add: [
        ['Bouton Synchroniser en haut de chaque page et sur l’accueil (il tourne pendant la synchro).', 'Sync button at the top of every page and on the home screen (it spins while syncing).'],
        ['Accueil : boutons Synchroniser et Réglages en haut à droite.', 'Home: Sync and Settings buttons at the top right.']
      ],
      fix: [
        ['Tablette : l’accueil reste un damier compact de 4 carrés (2 × 2).', 'Tablet: the home screen stays a compact 2 × 2 grid of 4 squares.'],
        ['Téléphone : barre du haut, barre des onglets et textes un peu plus petits.', 'Phone: top bar, tab bar and texts a little smaller.']
      ],
      todo: [],
      try: []
    },
    { v: '2.0.0-alpha3', d: '2026-12-13',
      add: [],
      fix: [
        ['Synchro : un compte créé sur deux appareils (Espèces, BNI, MVola…) n’apparaît plus en double. Les deux copies sont fusionnées en une seule, avec toutes leurs opérations.', 'Sync: an account created on two devices (Cash, BNI, MVola…) no longer shows twice. Both copies are merged into one, with all their entries.'],
        ['Il ne reste qu’un seul compte Espèces, le plus ancien.', 'Only one Cash account remains, the oldest one.']
      ],
      todo: [
        ['Si tu avais saisi la même opération sur les deux appareils avant la synchro, elle apparaît deux fois : supprime le doublon à la main.', 'If you entered the same entry on both devices before syncing, it shows twice: delete the duplicate by hand.']
      ],
      try: [
        { t: ['Vérifier les comptes', 'Check the accounts'], s: [
          ['Installe l’alpha3 sur les deux appareils.', 'Install alpha3 on both devices.'],
          ['Ouvre Portefeuille > Comptes : chaque banque n’apparaît qu’une fois.', 'Open Wallet > Accounts: each bank shows only once.'],
          ['Touche « Synchroniser maintenant » sur les deux, puis compare les soldes.', 'Tap "Sync now" on both, then compare the balances.']] }
      ]
    },
    { v: '2.0.0-alpha2', d: '2026-12-13',
      add: [
        ['Connexion Google (Réglages > Synchronisation) : tes données sont copiées dans un dossier caché de ton Google Drive, que seul Tsiaro peut lire.', 'Google sign-in (Settings > Sync): your data is copied to a hidden folder in your Google Drive that only Tsiaro can read.'],
        ['Bouton « Synchroniser maintenant » et synchro automatique à l’ouverture et quand tu quittes l’app.', '"Sync now" button and automatic sync when you open and leave the app.'],
        ['Nouvel appareil : au premier lancement, « J’ai déjà Tsiaro » récupère toutes tes données.', 'New device: at first launch, "I already have Tsiaro" brings back all your data.'],
        ['Les rappels médicaux, le verrouillage et la taille du texte restent propres à chaque appareil.', 'Medical reminders, lock and text size stay specific to each device.']
      ],
      fix: [
        ['« Effacer mes données » efface aussi sur tes autres appareils synchronisés.', '"Erase my data" also erases on your other synced devices.']
      ],
      todo: [
        ['Version de test : seuls les comptes Google ajoutés comme testeurs peuvent se connecter.', 'Test version: only Google accounts added as testers can sign in.']
      ],
      try: [
        { t: ['Se connecter', 'Sign in'], s: [
          ['Ouvre Réglages, puis la section « Synchronisation ».', 'Open Settings, then the "Sync" section.'],
          ['Touche « Se connecter avec Google » et choisis ton compte.', 'Tap "Sign in with Google" and choose your account.'],
          ['Google affiche « Google n’a pas validé cette application » : touche « Continuer » (normal en phase de test).', 'Google shows "Google hasn\'t verified this app": tap "Continue" (normal during testing).'],
          ['Tu reviens dans Tsiaro avec « Connecté » puis « Synchronisé ».', 'You come back to Tsiaro with "Connected" then "Synced".']] },
        { t: ['Tester sur la tablette', 'Test on the tablet'], s: [
          ['Installe la même version sur la tablette et connecte le même compte Google.', 'Install the same version on the tablet and sign in with the same Google account.'],
          ['Crée une tâche sur le téléphone, touche « Synchroniser maintenant », puis fais pareil sur la tablette.', 'Create a task on the phone, tap "Sync now", then do the same on the tablet.'],
          ['La tâche doit apparaître sur la tablette.', 'The task should appear on the tablet.']] }
      ]
    },
    { v: '2.0.0-alpha1', d: '2026-12-13',
      add: [
        ['Nouvelle base de données interne : plus de limite de 5 Mo, tu peux garder beaucoup plus de notes et de dessins.', 'New internal database: no more 5 MB limit, you can keep many more notes and drawings.'],
        ['Tes données de la 1.6.8 sont copiées automatiquement au premier lancement, puis vérifiées. L\'ancienne copie est gardée en secours.', 'Your 1.6.8 data is copied automatically at first launch, then checked. The old copy is kept as a backup.'],
        ['Réglages : la ligne « Stockage » indique la base utilisée.', 'Settings: the "Storage" line shows which database is used.']
      ],
      fix: [
        ['Seules les modifications sont enregistrées (pas toute la base à chaque fois) : plus rapide avec beaucoup de données.', 'Only the changes are saved (not the whole database each time): faster with a lot of data.']
      ],
      todo: [
        ['Prochaine étape : connexion Google et synchronisation avec Drive.', 'Next step: Google sign-in and sync with Drive.']
      ],
      try: [
        { t: ['Vérifier la nouvelle base', 'Check the new database'], s: [
          ['Ouvre Réglages et descends tout en bas.', 'Open Settings and scroll to the bottom.'],
          ['La ligne « Stockage » doit dire « base interne 2.0 ».', 'The "Storage" line should say "internal database 2.0".'],
          ['Vérifie que tes tâches, opérations et notes sont toutes là.', 'Check that your tasks, operations and notes are all there.']] }
      ]
    },
    { v: '1.6.8', d: '2026-12-12',
      add: [],
      fix: [
        ['Le logo de démarrage reste un peu plus longtemps (environ 1,6 s).', 'The start logo stays a little longer (about 1.6 s).'],
        ['Accueil : 4 carrés (Agenda, Portefeuille, Focus, Notes), comme les onglets du bas, plus compacts sur téléphone.', 'Home: 4 squares (Agenda, Wallet, Focus, Notes), like the bottom tabs, more compact on phones.'],
        ['Tablette : le bouton + et le crayon restent toujours visibles à gauche quand tu glisses la fenêtre note ou dessin, quelle que soit la taille du texte.', 'Tablet: the + button and the pen always stay visible on the left when you slide the note or drawing window, whatever the text size.'],
        ['4 onglets en bas : Agenda, Portefeuille, Focus, Notes.', '4 tabs at the bottom: Agenda, Wallet, Focus, Notes.'],
        ['Agenda regroupe Jour, Mois, Routines et Santé, avec un sélecteur en haut qui reste visible.', 'Agenda groups Day, Month, Routines and Health, with a switch at the top that stays visible.'],
        ['Portefeuille : les Prêts sont dans Comptes ; le cours du jour est visible dans Semaine, Mois et Comptes.', 'Wallet: Loans are in Accounts; the exchange rate shows in Week, Month and Accounts.'],
        ['Focus = Pomodoro. Le chrono et le minuteur restent dans le widget (fenêtres flottantes).', 'Focus = Pomodoro. The stopwatch and timer stay in the widget (floating windows).']
      ],
      todo: [],
      try: [
        { t: ['Bouton + en écran partagé', '+ button in split screen'], s: [
          ['Sur la tablette, ouvre une note, puis glisse la barre du milieu vers la gauche et vers la droite : le + suit toujours la limite.', 'On the tablet, open a note, then slide the middle bar left and right: the + always follows the edge.']] }
      ] },
    { v: '1.6.7', d: '2026-12-12',
      add: [],
      fix: [
        ['Téléphone : les fenêtres flottantes Pomodoro, chrono et minuteur sont plus petites (moins larges, chiffres et boutons plus compacts). Sur tablette, rien ne change.', 'Phone: the floating Pomodoro, stopwatch and timer windows are smaller (narrower, more compact numbers and buttons). Nothing changes on tablets.']
      ],
      todo: [],
      try: [
        { t: ['Voir les fenêtres plus petites', 'See the smaller windows'], s: [
          ['Sur le téléphone, touche le sablier puis le chronomètre du widget.', 'On the phone, tap the hourglass then the stopwatch on the widget.']] }
      ] },
    { v: '1.6.6', d: '2026-12-12',
      add: [
        ['Portefeuille : opérations fixes (salaire, loyer, JIRAMA, internet…). Tu choisis le montant, le compte, la catégorie et le jour du mois.', 'Wallet: fixed operations (salary, rent, electricity, internet…). You choose the amount, the account, the category and the day of the month.'],
        ['Chaque opération fixe est « Automatique » (ajoutée toute seule) ou « À confirmer » (petite carte en haut du Portefeuille : confirmer, changer le montant ou passer ce mois-ci).', 'Each fixed operation is “Automatic” (added by itself) or “To confirm” (a small card at the top of the Wallet: confirm, change the amount or skip this month).']
      ],
      fix: [],
      todo: [],
      try: [
        { t: ['Ajouter ton salaire et ton loyer', 'Add your salary and your rent'], s: [
          ['Portefeuille > Comptes, en bas : « + Opération fixe ».', 'Wallet > Accounts, at the bottom: “+ Fixed operation”.'],
          ['Salaire : Entrée, montant, jour, « À confirmer ». Loyer : Sortie, montant, jour, « Automatique ».', 'Salary: Income, amount, day, “To confirm”. Rent: Expense, amount, day, “Automatic”.'],
          ['Le jour venu, confirme le salaire sur la carte en haut, ou touche le montant s’il a changé.', 'On the day, confirm the salary on the card at the top, or tap the amount if it changed.']] }
      ] },
    { v: '1.6.5', d: '2026-12-12',
      add: [
        ['Nouveaux menus de choix Tsiaro (Je travaille sur…, compte, tâche liée…) à la place des fenêtres grises d’Android.', 'New Tsiaro choice menus (I’m working on…, account, linked task…) instead of Android’s grey windows.']
      ],
      fix: [
        ['Fenêtres flottantes : tu peux écrire dans une autre appli pendant qu’elles sont ouvertes. Toucher en dehors rend le clavier à l’autre appli.', 'Floating windows: you can type in another app while they are open. Touching outside gives the keyboard back to the other app.'],
        ['Fenêtres flottantes : celle que tu déplaces passe devant, et elles restent dans l’écran quand tu tournes l’appareil.', 'Floating windows: the one you move comes to the front, and they stay on screen when you rotate the device.'],
        ['Sans l’autorisation « par-dessus les autres applis », la fenêtre explique clairement quoi activer, avec l’écran spécial Xiaomi / Redmi.', 'Without the “over other apps” permission, the window clearly explains what to turn on, with the special Xiaomi / Redmi screen.'],
        ['Calendrier et Jour : le texte bizarre « svg class… » sous les tâches avec sous-tâches est remplacé par la petite icône.', 'Calendar and Today: the strange “svg class…” text under tasks with subtasks is replaced by the small icon.'],
        ['Dépense : « Lier à une tâche » est expliqué et dit « Aucune tâche ce jour-là » quand il n’y en a pas.', 'Expense: “Link to a task” is explained and says “No task that day” when there is none.']
      ],
      todo: [],
      try: [
        { t: ['Fenêtre flottante avec une autre appli', 'Floating window with another app'], s: [
          ['Touche le sablier du widget. Si Tsiaro demande l’autorisation, touche « Autoriser » et active-la (sur Xiaomi, aussi les deux « fenêtres pop-up »).', 'Tap the hourglass on the widget. If Tsiaro asks for permission, tap “Allow” and turn it on (on Xiaomi, also both “pop-up windows”).'],
          ['Ouvre WhatsApp et écris un message : le Pomodoro reste à l’écran et le clavier marche.', 'Open WhatsApp and type a message: the Pomodoro stays on screen and the keyboard works.']] }
      ] },
    { v: '1.6.4', d: '2026-12-11',
      add: [
        ['Pomodoro : séance enchaînée. Liste plusieurs tâches dans l’ordre, choisis combien de Pomodoros chacune, Tsiaro passe tout seul à la suivante.', 'Pomodoro: chained session. List several tasks in order, choose how many Pomodoros each, Tsiaro moves to the next one by itself.'],
        ['Pause méditation : pendant les pauses, un cercle guide ta respiration (inspire 4 s, expire 6 s).', 'Meditation break: during breaks, a circle guides your breathing (in 4 s, out 6 s).'],
        ['Post-it flottant : petite fenêtre par-dessus les autres apps pour écrire quelques mots ou faire un petit dessin. Le coin en bas à droite l’agrandit ou la réduit. « Garder dans Notes » la range dans tes notes.', 'Floating post-it: a small window over other apps to write a few words or make a small drawing. The bottom-right corner makes it bigger or smaller. “Keep in Notes” saves it to your notes.'],
        ['Notes : onglets Toutes, Épinglées, Dossiers et Projets. Range tes notes dans des dossiers (appui long sur une note).', 'Notes: All, Pinned, Folders and Projects tabs. Put your notes in folders (long press a note).']
      ],
      fix: [
        ['Widget : le bouton Note n’est plus coupé à droite, les boutons se partagent la largeur.', 'Widget: the Note button is no longer cut on the right, the buttons share the width.'],
        ['Écran partagé : la barre glisse plus doucement, et les boutons + et crayon restent toujours visibles.', 'Split screen: the bar slides more smoothly, and the + and pen buttons always stay visible.'],
        ['Le Pomodoro du widget suit la séance enchaînée (tâche en cours, tâche suivante, « Tâche terminée »).', 'The widget Pomodoro follows the chained session (current task, next task, “Task done”).']
      ],
      todo: [],
      try: [
        { t: ['Faire une séance enchaînée', 'Run a chained session'], s: [
          ['Onglet Focus, touche « Séance enchaînée ».', 'Focus tab, tap “Chained session”.'],
          ['Ajoute 3 ou 4 tâches avec « + Ajouter une tâche », règle les Pomodoros de chacune, laisse « Pauses méditation » activé.', 'Add 3 or 4 tasks with “+ Add a task”, set the Pomodoros of each, keep “Meditation breaks” on.'],
          ['Touche « Commencer la séance ». Si tu finis une tâche plus tôt, touche « Tâche terminée ».', 'Tap “Start the session”. If you finish a task early, tap “Task done”.']] },
        { t: ['Utiliser le post-it flottant', 'Use the floating post-it'], s: [
          ['Touche le bouton Note du widget (ou « Post-it flottant » dans l’onglet Notes).', 'Tap the Note button on the widget (or “Floating post-it” in the Notes tab).'],
          ['Écris quelques mots, ou touche « Dessin » pour dessiner. Glisse le coin en bas à droite pour changer la taille.', 'Write a few words, or tap “Drawing” to draw. Drag the bottom-right corner to change the size.'],
          ['Touche « Garder dans Notes », puis ouvre Tsiaro : le post-it est dans tes notes.', 'Tap “Keep in Notes”, then open Tsiaro: the post-it is in your notes.']] },
        { t: ['Ranger des notes dans un dossier', 'Put notes in a folder'], s: [
          ['Onglet Notes, appui long sur une note, « Ranger dans un dossier », puis « Nouveau dossier ».', 'Notes tab, long press a note, “Move to a folder”, then “New folder”.'],
          ['Touche l’onglet « Dossiers » pour voir tes dossiers et écrire directement dedans.', 'Tap the “Folders” tab to see your folders and write straight into them.']] }
      ] },
    { v: '1.6.3', d: '2026-12-11',
      add: [
        ['Widget : toutes les fenêtres (Pomodoro, calendrier, portefeuille, chrono, minuteur) peuvent flotter par-dessus les autres apps, et plusieurs à la fois. Chacune se déplace seule.', 'Widget: every window (Pomodoro, calendar, wallet, stopwatch, timer) can float over other apps, several at once. Each one moves on its own.'],
        ['Pomodoro flottant aussi depuis l’onglet Focus, pour travailler dans une autre app.', 'Floating Pomodoro also from the Focus tab, to work in another app.'],
        ['Écran en 3 parties sur tablette : dans une note, touche le livre pour lire un PDF ou un Excel. Liste des notes à gauche, document en haut, note en bas. Les barres se glissent pour régler les tailles.', '3-part screen on tablet: in a note, tap the book to read a PDF or an Excel file. Notes list on the left, document on top, note below. Drag the bars to set the sizes.'],
        ['Lecteur Excel (.xlsx), lecture seule : feuilles, zoom, cases avec formule repérées.', 'Excel viewer (.xlsx), read only: sheets, zoom, formula cells marked.'],
        ['Puces rondes dans les notes. Entrée crée une nouvelle puce ou case, Entrée sur une ligne vide sort de la liste.', 'Round bullets in notes. Enter makes a new bullet or box, Enter on an empty line ends the list.'],
        ['Modèles : rangée de modèles dans l’onglet Notes, et proposée dans une note vide.', 'Templates: a row of templates in the Notes tab, also offered in an empty note.'],
        ['« Argent » s’appelle maintenant « Portefeuille ».', '“Money” is now called “Wallet”.'],
        ['Widget plus grand.', 'Bigger widget.']
      ],
      fix: [
        ['Écran partagé disponible sur toutes les tablettes, en portrait comme en paysage.', 'Split screen available on every tablet, portrait or landscape.'],
        ['Curseur plus visible dans les notes, cases à cocher plus faciles.', 'Easier-to-see cursor in notes, easier checkboxes.'],
        ['Fenêtre Portefeuille de taille régulière : elle défile au lieu de s’allonger.', 'Wallet window has a regular size: it scrolls instead of growing.']
      ],
      todo: [],
      try: [
        { t: ['Lire un PDF à côté d’une note', 'Read a PDF next to a note'], s: [
          ['Ouvre une note, touche le livre en haut, choisis « Un PDF » ou « Un fichier Excel ».', 'Open a note, tap the book at the top, choose “A PDF” or “An Excel file”.'],
          ['Glisse la barre du milieu pour agrandir le document ou la note.', 'Drag the middle bar to make the document or the note bigger.'],
          ['Sur tablette, touche une autre note dans la liste à gauche : le document reste ouvert.', 'On tablet, tap another note in the list on the left: the document stays open.']] },
        { t: ['Plusieurs fenêtres flottantes', 'Several floating windows'], s: [
          ['Touche le sablier du widget, puis « Afficher par-dessus les autres apps » et autorise Tsiaro.', 'Tap the hourglass on the widget, then “Show over other apps” and allow Tsiaro.'],
          ['Touche ensuite le calendrier du widget : les deux fenêtres restent ouvertes.', 'Then tap the calendar on the widget: both windows stay open.']] }
      ] },
    { v: '1.6.2', d: '2026-12-11',
      add: [
        ['Corbeille : appui long sur un élément pour le supprimer définitivement (une petite fenêtre demande confirmation).', 'Bin: long press an item to delete it for good (a small window asks to confirm).'],
        ['Corbeille : petit rond en haut à gauche pour tout supprimer d’un coup (avec confirmation).', 'Bin: small circle at the top left to delete everything at once (with confirmation).'],
        ['Focus : touche « Je travaille sur… » pour choisir un projet ou une tâche, ou « + Ajouter un projet ». Chaque projet a un nom, une couleur, des notes et son temps de focus (semaine et total).', 'Focus: tap “I’m working on…” to pick a project or a task, or “+ Add a project”. Each project has a name, a colour, notes and its focus time (week and total).'],
        ['Widget : le bouton Focus ouvre un Pomodoro flottant (Démarrer, Pause, Passer). Touche « Je travaille sur… » pour choisir un projet, ou le (+) pour en ajouter un.', 'Widget: the Focus button opens a floating Pomodoro (Start, Pause, Skip). Tap “I’m working on…” to pick a project, or the (+) to add one.'],
        ['Widget : le bouton Jour ouvre un petit calendrier flottant. Touche un jour pour voir ses tâches, puis « Ouvrir ce jour ».', 'Widget: the Day button opens a small floating calendar. Tap a day to see its tasks, then “Open this day”.'],
        ['Verrouillage (test) : si le téléphone a un code ou une empreinte, Tsiaro les utilise. Sinon, tu dessines un schéma Tsiaro et tu reçois un code de secours de 6 caractères pour le jour où tu l’oublies. Les montants du widget Portefeuille sont masqués.', 'Lock (test): if the phone has a PIN or fingerprint, Tsiaro uses it. Otherwise you draw a Tsiaro pattern and get a 6-character backup code for the day you forget it. Amounts in the Money widget are hidden.']
      ],
      fix: [
        ['Le bouton retour de l’accueil fermait l’app au lieu de fermer la fenêtre ouverte (ex. Nouveautés).', 'The back button on the home screen closed the app instead of the open window (e.g. What’s new).']
      ],
      todo: [],
      try: [
        { t: ['Widget Pomodoro et calendrier', 'Pomodoro and calendar widget'], s: [
          ['Sur l’écran d’accueil du téléphone, touche le sablier du widget : le Pomodoro flottant s’ouvre.', 'On the phone’s home screen, tap the hourglass on the widget: the floating Pomodoro opens.'],
          ['Touche (+), écris un nom de projet, Ajouter. Il apparaîtra aussi dans l’app.', 'Tap (+), type a project name, Add. It will also appear in the app.'],
          ['Touche le calendrier du widget : choisis un jour, puis « Ouvrir ce jour ».', 'Tap the calendar on the widget: pick a day, then “Open this day”.']] },
        { t: ['Vider la corbeille', 'Empty the bin'], s: [
          ['Réglages > Corbeille (7 jours).', 'Settings > Bin (7 days).'],
          ['Appui long sur un élément > « Supprimer définitivement ».', 'Long press an item > “Delete for good”.'],
          ['Ou touche le petit rond rouge en haut à gauche pour tout vider.', 'Or tap the small red circle at the top left to empty everything.']] },
        { t: ['Créer un projet', 'Create a project'], s: [
          ['Onglet Focus > touche « Je travaille sur… ».', 'Focus tab > tap “I’m working on…”.'],
          ['Choisis « + Ajouter un projet », écris le nom et tes notes, puis Enregistrer.', 'Choose “+ Add a project”, write the name and your notes, then Save.'],
          ['Lance le minuteur : le temps est compté pour ce projet.', 'Start the timer: the time is counted for this project.']] },
        { t: ['Verrouiller Tsiaro', 'Lock Tsiaro'], s: [
          ['Réglages > Verrouillage > active « Verrouiller Tsiaro ».', 'Settings > Lock > turn on “Lock Tsiaro”.'],
          ['Sans code sur le téléphone : dessine ton schéma deux fois, puis note le code de secours sur papier.', 'Without a code on the phone: draw your pattern twice, then write the backup code on paper.'],
          ['Ferme l’app et rouvre-la : elle demande ton code ou ton schéma. Elle redemande aussi après 1 minute en arrière-plan.', 'Close the app and open it again: it asks for your code or pattern. It also asks again after 1 minute in the background.']] }
      ] },
    { v: '1.6.1', d: '2026-12-11',
      add: [
        ['Écran d’accueil après le logo : les 6 parties de l’app en grands carrés (Jour, Calendrier, Argent, Focus, Routines, Notes). Le bouton retour y ramène.', 'Home screen after the logo: the 6 parts of the app as big squares (Day, Calendar, Money, Focus, Routines, Notes). The back button brings you there.'],
        ['En haut à gauche, le rond est remplacé par l’icône et le nom de l’onglet ouvert. Touche l’icône pour revenir à l’accueil.', 'At the top left, the circle is replaced by the icon and name of the open tab. Tap the icon to go back home.'],
        ['Un X en haut à droite pour quitter une note, un dessin ou un PDF.', 'An X at the top right to leave a note, a drawing or a PDF.'],
        ['En quittant une note ou un dessin modifié : « Enregistrer », « Quitter sans enregistrer » ou « Continuer ». S’il n’y a rien de nouveau, ça ferme directement.', 'When leaving a changed note or drawing: “Save”, “Quit without saving” or “Keep going”. If nothing changed, it just closes.']
      ],
      fix: [
        ['Stylet : le trait est maintenant exactement sous la pointe. Le décalage venait de la taille du texte (Réglages > Taille du texte) qui agrandissait aussi la zone de dessin.', 'Stylus: the line is now exactly under the tip. The offset came from the text size setting (Settings > Text size), which also enlarged the drawing area.'],
        ['Dessin plus rapide : le trait suit mieux la pointe, même dans un grand dessin.', 'Faster drawing: the line follows the tip better, even in a big drawing.']
      ],
      todo: [],
      try: [
        { t: ['Vérifier le stylet', 'Check the stylus'], s: [
          ['Ouvre un dessin et trace un petit point.', 'Open a drawing and draw a small dot.'],
          ['Le point doit être pile sous la pointe, au milieu comme sur les bords de l’écran.', 'The dot must be right under the tip, in the middle and at the edges of the screen.']] },
        { t: ['Quitter sans enregistrer', 'Quit without saving'], s: [
          ['Modifie une note, puis touche le X en haut à droite.', 'Change a note, then tap the X at the top right.'],
          ['Choisis « Quitter sans enregistrer » : la note revient comme avant.', 'Choose “Quit without saving”: the note goes back to how it was.']] }
      ] },
    { v: '1.6.0', d: '2026-12-11',
      add: [
        ['Petit logo Tsiaro au démarrage.', 'Small Tsiaro logo at start-up.'],
        ['Recherche globale : la loupe en haut cherche dans les tâches, les notes, l’argent et les routines.', 'Global search: the magnifier at the top searches tasks, notes, money and routines.'],
        ['Appui long sur une tâche, une routine ou une note : Modifier, Dupliquer, Épingler, Note, Supprimer.', 'Long press on a task, routine or note: Edit, Duplicate, Pin, Note, Delete.'],
        ['Corbeille : ce que tu supprimes reste 7 jours dans Réglages > Corbeille, et tu peux le restaurer.', 'Bin: what you delete stays 7 days in Settings > Bin, and you can restore it.'],
        ['Notes épinglées en haut de la liste.', 'Pinned notes at the top of the list.'],
        ['Modèles de note : Liste de courses, Journal du jour, Objectifs de la semaine, et pour le travail : Visite de chantier, Compte rendu de réunion.', 'Note templates: Shopping list, Daily journal, Weekly goals, and for work: Site visit, Meeting minutes.'],
        ['Le bouton crayon flotte dans tous les onglets. Son menu s’ouvre en petite bulle juste à côté.', 'The pen button floats on every tab. Its menu opens as a small bubble right next to it.'],
        ['Dans une note ou un dessin, le bouton ☰ montre la liste de tes notes pour passer de l’une à l’autre.', 'In a note or drawing, the ☰ button shows your notes list to switch between them.'],
        ['Tablette : la barre à gauche de la note se glisse pour agrandir ou réduire la fenêtre.', 'Tablet: drag the bar on the left of the note to make the window wider or narrower.'],
        ['Lecteur PDF (lecture et zoom) : bouton crayon > Ouvrir un PDF.', 'PDF reader (read and zoom): pen button > Open a PDF.']
      ],
      fix: [],
      todo: [['Sélection au lasso dans le dessin : gardée pour plus tard.', 'Lasso selection in drawings: kept for later.']],
      try: [
        { t: ['Supprimer avec un appui long', 'Delete with a long press'], s: [
          ['Garde le doigt appuyé une demi-seconde sur une tâche ou une note.', 'Keep your finger on a task or note for half a second.'],
          ['Un petit menu s’ouvre : touche « Supprimer ».', 'A small menu opens: tap “Delete”.'],
          ['Erreur ? Réglages > Corbeille > « Restaurer ».', 'Mistake? Settings > Bin > “Restore”.']] },
        { t: ['Écrire un compte rendu de chantier', 'Write a site visit report'], s: [
          ['Touche le bouton crayon (au-dessus du +).', 'Tap the pen button (above the +).'],
          ['« Depuis un modèle » > « Visite de chantier ».', '“From a template” > “Site visit”.'],
          ['Remplis sous chaque titre, puis exporte en Word avec l’icône W.', 'Fill in under each heading, then export to Word with the W icon.']] },
        { t: ['Lire un PDF', 'Read a PDF'], s: [
          ['Bouton crayon > « Ouvrir un PDF », puis choisis le fichier.', 'Pen button > “Open a PDF”, then pick the file.'],
          ['Écarte deux doigts pour zoomer, ou touche deux fois. Les boutons − et + marchent aussi.', 'Spread two fingers to zoom, or double tap. The − and + buttons work too.']] },
        { t: ['Tablette : régler l’écran partagé', 'Tablet: adjust the split screen'], s: [
          ['Ouvre une note : elle s’affiche à droite.', 'Open a note: it shows on the right.'],
          ['Glisse la petite barre grise à sa gauche pour l’élargir ou la rétrécir.', 'Drag the small grey bar on its left to widen or narrow it.']] }
      ] },
    { v: '1.5.1', d: '2026-12-11',
      add: [
        ['Tablette : écran partagé. Une note ou un dessin s’ouvre à droite, le reste de l’app reste utilisable à gauche. Le bouton en haut à gauche de la note passe en plein écran.', 'Tablet: split screen. A note or drawing opens on the right, the rest of the app stays usable on the left. The button at the top left of the note switches to full screen.'],
        ['Dessin : roue de couleurs (bouton arc-en-ciel). Les couleurs restent claires, jamais foncées. Le curseur « Clarté » règle la douceur.', 'Drawing: colour wheel (rainbow button). Colours stay light, never dark. The “Lightness” slider sets how soft they are.']
      ],
      fix: [
        ['La gomme efface exactement là où passe le stylet, sans effacer tout le trait. Un petit rond montre sa taille.', 'The eraser erases exactly where the stylus goes, without deleting the whole line. A small circle shows its size.'],
        ['Avec un stylet, la main posée sur l’écran ne fait plus bouger la page. Les doigts servent seulement à déplacer et zoomer.', 'With a stylus, a hand resting on the screen no longer moves the page. Fingers only move and zoom.'],
        ['Le texte dans un dessin apparaît exactement là où tu touches.', 'Text in a drawing appears exactly where you touch.'],
        ['Le choix « Écrire une note / Faire un dessin » est une petite fenêtre, comme les bulles.', 'The “Write a note / Make a drawing” choice is a small window, like the bubbles.'],
        ['Langue malgache retirée pour l’instant (à refaire plus tard avec une relecture complète).', 'Malagasy language removed for now (to redo later with a full review).']
      ],
      todo: [],
      try: [
        { t: ['Gommer une partie d’un trait', 'Erase part of a line'], s: [
          ['Dans un dessin, touche la gomme en bas.', 'In a drawing, tap the eraser at the bottom.'],
          ['Règle la taille avec « Épaisseur ».', 'Set its size with “Thickness”.'],
          ['Passe le stylet sur le trait : seul le morceau touché disparaît. La flèche « annuler » en haut le fait revenir.', 'Move the stylus over the line: only the touched part disappears. The “undo” arrow at the top brings it back.']] },
        { t: ['Choisir une couleur sur la roue', 'Pick a colour on the wheel'], s: [
          ['Dans un dessin, touche le rond arc-en-ciel à la fin des couleurs.', 'In a drawing, tap the rainbow circle at the end of the colours.'],
          ['Touche la roue : au bord, la couleur est plus vive ; au centre, plus douce.', 'Tap the wheel: at the edge the colour is brighter, in the centre softer.'],
          ['Bouge « Clarté » pour l’éclaircir.', 'Move “Lightness” to make it lighter.']] }
      ] },
    { v: '1.5.0', d: '2026-12-11',
      add: [
        ['Petite flèche à droite de chaque élément (tâche, routine, médicament, opération, catégorie, compte) : elle ouvre une bulle compacte avec les infos et les boutons Dépense, Entrée, Note, Modifier. Le X en haut à droite la ferme.', 'Small arrow on the right of each item (task, routine, medicine, entry, category, account): it opens a compact bubble with the details and the buttons Expense, Income, Note, Edit. The X at the top right closes it.'],
        ['Calendrier : les jours qui ont des infos ont une petite flèche. Elle montre le résumé du jour (tâches, argent, santé), 3 lignes maximum par partie.', 'Calendar: days with information have a small arrow. It shows the day summary (tasks, money, health), 3 lines max per part.'],
        ['Notes : écris (3 polices, taille, gras, barré, surligneur pastel, cases à cocher, fond uni, pointillé ou quadrillé) et exporte en Word.', 'Notes: write (3 fonts, size, bold, strike, pastel highlighter, checkboxes, plain, dotted or grid paper) and export to Word.'],
        ['Dessin : page infinie, stylo, feutre, surligneur, gomme, formes, texte, couleurs, épaisseur, zoom à deux doigts, annuler/rétablir, export en image PNG.', 'Drawing: infinite page, pen, marker, highlighter, eraser, shapes, text, colours, thickness, two-finger zoom, undo/redo, PNG export.'],
        ['Une note ou un dessin peut être attaché à une tâche, une routine ou une opération. Une petite icône le montre sur l’élément.', 'A note or drawing can be attached to a task, a routine or an entry. A small icon shows it on the item.'],
        ['Téléphone : bouton crayon flottant au-dessus du +. Tablette : onglet Notes dans la barre du bas.', 'Phone: floating pen button above the +. Tablet: Notes tab in the bottom bar.'],
        ['Widget un peu plus grand, avec un 6e bouton Note/Dessin.', 'Slightly bigger widget with a 6th Note/Drawing button.'],
        ['Nouvelle devise : dollar canadien (CA$).', 'New currency: Canadian dollar (CA$).']
      ],
      fix: [
        ['Toucher un élément ne l’ouvre plus par erreur : seule la flèche ouvre la bulle. Le rond à gauche coche toujours « fait ».', 'Tapping an item no longer opens it by mistake: only the arrow opens the bubble. The circle on the left still marks it done.']
      ],
      todo: [
        ['Synchronisation entre tes deux appareils (version 2.0.0), notes comprises.', 'Sync between your two devices (version 2.0.0), notes included.'],
      ],
      try: [
        { t: ['Ouvrir la bulle d’une tâche', 'Open the bubble of a task'], s: [
          ['Onglet Jour : regarde la petite flèche ronde à droite d’une tâche.', 'Day tab: look at the small round arrow on the right of a task.'],
          ['Touche la flèche : la bulle s’ouvre juste en dessous, sans pousser le planning.', 'Tap the arrow: the bubble opens just below, without pushing the plan.'],
          ['Touche « Dépense » pour ajouter l’argent dépensé, ou « Modifier ». Le X ferme la bulle.', 'Tap “Expense” to add the money spent, or “Edit”. The X closes the bubble.']] },
        { t: ['Écrire une note liée à une tâche', 'Write a note linked to a task'], s: [
          ['Ouvre la bulle de la tâche, puis touche « Note ».', 'Open the task bubble, then tap “Note”.'],
          ['Choisis « Écrire une note » ou « Faire un dessin ».', 'Choose “Write a note” or “Make a drawing”.'],
          ['Écris. Tout s’enregistre seul. Touche la flèche retour pour sortir. Une petite icône apparaît sur la tâche.', 'Write. Everything saves itself. Tap the back arrow to leave. A small icon appears on the task.']] },
        { t: ['Exporter une note en Word', 'Export a note to Word'], s: [
          ['Téléphone : touche le bouton crayon au-dessus du +, puis « Mes notes ». Tablette : onglet Notes.', 'Phone: tap the pen button above the +, then “My notes”. Tablet: Notes tab.'],
          ['Ouvre la note, puis touche l’icône W en haut.', 'Open the note, then tap the W icon at the top.'],
          ['Le fichier va dans Téléchargements/Tsiaro.', 'The file goes to Downloads/Tsiaro.']] },
        { t: ['Dessiner et zoomer', 'Draw and zoom'], s: [
          ['Bouton crayon > « Faire un dessin ».', 'Pen button > “Make a drawing”.'],
          ['Choisis un outil en bas, une couleur et l’épaisseur au-dessus.', 'Pick a tool at the bottom, a colour and the thickness above it.'],
          ['Écarte deux doigts pour zoomer, glisse deux doigts pour te déplacer. Touche « Formes » deux fois pour passer du trait au rectangle puis au rond.', 'Spread two fingers to zoom, slide two fingers to move. Tap “Shapes” twice to switch from line to rectangle to circle.'],
          ['L’icône image en haut exporte en PNG (avec le fond ou fond uni pour WhatsApp).', 'The image icon at the top exports a PNG (with the background, or plain for WhatsApp).']] }
      ] },
    { v: '1.4.4', d: '2026-12-10',
      add: [
        ['Dans un compte : « Vider le solde ». Tu peux remettre le solde de départ à 0, ou effacer aussi toutes ses opérations. Le compte reste.', 'In an account: “Clear the balance”. Set the opening balance to 0, or also clear all its entries. The account stays.']
      ],
      fix: [
        ['Le bouton « Supprimer » d’une dépense, d’une entrée ou d’un transfert est maintenant en haut du formulaire, bien visible.', 'The “Delete” button of an expense, income or transfer is now at the top of the form.'],
        ['Dans la fenêtre d’une catégorie : chaque opération a maintenant un crayon (modifier) et une poubelle (supprimer).', 'In a category window: each entry now has a pencil (edit) and a bin (delete).'],
        ['Le compte Espèces est verrouillé : il ne peut plus être supprimé. Toute opération sans compte (ou d’un compte supprimé) passe automatiquement dans Espèces.', 'The Cash account is locked: it can no longer be deleted. Any entry without an account (or from a deleted account) moves to Cash automatically.'],
        ['« Supprimer le compte entièrement » est séparé et clairement nommé, pour ne plus supprimer un compte par erreur.', '“Delete the whole account” is now separate and clearly named, so you don’t delete an account by mistake.']
      ],
      todo: [],
      try: [
        { t: ['Vider un compte sans le supprimer', 'Clear an account without deleting it'], s: [
          ['Portefeuille > Comptes > touche le compte.', 'Wallet > Accounts > tap the account.'],
          ['Touche « Modifier ».', 'Tap “Edit”.'],
          ['Dans « Vider le solde » : « Mettre le solde de départ à 0 », ou « Effacer aussi toutes les opérations ».', 'In “Clear the balance”: “Set the opening balance to 0”, or “Also clear every entry”.']] },
        { t: ['Supprimer une dépense', 'Delete an expense'], s: [
          ['Portefeuille > Semaine (ou Mois) : touche la dépense dans la liste, ou touche sa catégorie dans « Par catégorie ».', 'Wallet > Week (or Month): tap the expense in the list, or tap its category under “By category”.'],
          ['Dans la fenêtre de la catégorie : touche la poubelle à côté de la dépense.', 'In the category window: tap the bin next to the expense.'],
          ['Touche « Supprimer » en haut à droite, puis confirme.', 'Tap “Delete” at the top right, then confirm.']] },
        { t: ['Supprimer un transfert', 'Delete a transfer'], s: [
          ['Portefeuille > Comptes : touche le transfert dans la liste des transferts (ou dans les mouvements d’un compte).', 'Wallet > Accounts: tap the transfer in the transfers list (or in an account’s movements).'],
          ['Touche « Supprimer » en haut à droite. Les frais liés sont supprimés aussi.', 'Tap “Delete” at the top right. Its fee is deleted too.']] }
      ] },
    { v: '1.4.3', d: '2026-12-10',
      add: [
        ['Nouvelles couleurs : vert-sauge brumeux, plus d’orange. Police Montserrat.', 'New colours: misty sage green, no more orange. Montserrat font.'],
        ['Comptes et Semaine / Mois sont maintenant visiblement reliés : bloc « Par compte » (entré, sorti, solde) et le nom du compte sur chaque opération.', 'Accounts and Week / Month are now visibly linked: a “By account” block (in, out, balance) and the account name on each entry.'],
        ['Dans chaque compte : boutons « + Entrée » et « − Dépense » déjà réglés sur ce compte.', 'In each account: “+ Income” and “− Expense” buttons already set to that account.'],
        ['« Ajouter au cumul » : une seule ligne de dépense qui grossit (5 000 + 3 000 + 2 000 = 10 000).', '“Add to running total”: one expense line that grows (5,000 + 3,000 + 2,000 = 10,000).']
      ],
      fix: [
        ['Médicaments : boutons « Modifier » et « Supprimer » visibles sur chaque carte et dans la fiche d’une prise.', 'Medicines: visible “Edit” and “Delete” buttons on each card and in the dose sheet.']
      ],
      todo: [['Supprime puis remets le widget pour avoir ses nouvelles couleurs.', 'Remove and re-add the widget to get its new colours.']],
      try: [
        { t: ['Mettre un fond de départ', 'Set a starting fund'], s: [
          ['Portefeuille > Comptes.', 'Wallet > Accounts.'],
          ['Touche « Espèces » (ou « + Compte » pour une banque).', 'Tap “Cash” (or “+ Account” for a bank).'],
          ['Modifier > écris la somme dans « Solde de départ » > Enregistrer.', 'Edit > type the amount in “Opening balance” > Save.'],
          ['Chaque dépense notée sur ce compte se retire du fond. Le solde reste visible.', 'Each expense on that account is taken from the fund. The balance stays visible.']] },
        { t: ['Cumuler une dépense', 'Build a running total'], s: [
          ['Note une première dépense, par ex. « Marché » 5 000.', 'Add a first expense, e.g. “Market” 5,000.'],
          ['Plus tard, touche cette dépense dans la liste.', 'Later, tap that expense in the list.'],
          ['Dans « Cumul », écris 3 000 > « + Ajouter au cumul » > Enregistrer.', 'In “Running total”, type 3,000 > “+ Add to running total” > Save.'],
          ['La ligne affiche le total et ×2, ×3… selon le nombre d’ajouts.', 'The line shows the total and ×2, ×3… for the number of additions.']] },
        { t: ['Modifier ou supprimer un médicament', 'Edit or delete a medicine'], s: [
          ['Routines > Rappels médicaux.', 'Routines > Medical reminders.'],
          ['Sous la carte du médicament : « Modifier » (heures, dose, jours) ou « Supprimer ».', 'Under the medicine card: “Edit” (times, dose, days) or “Delete”.']] }
      ] },
    { v: '1.4.2', d: '2026-12-10',
      add: [
        ['Chrono et minuteur au-dessus des autres apps (WhatsApp, YouTube…), dans une petite fenêtre semi-transparente que tu peux déplacer.', 'Stopwatch and timer above other apps (WhatsApp, YouTube…), in a small semi-transparent window you can move.'],
        ['Comptes : au départ il n’y a plus que les Espèces. Ajoute toi-même tes banques et mobile money avec « + Compte ».', 'Accounts: only Cash at the start. Add your own banks and mobile money with “+ Account”.'],
        ['« Vérifier » ouvre une liste déroulante avec seulement les comptes que tu as ajoutés.', '“Check” opens a dropdown with only the accounts you added.'],
        ['Icônes vectorielles dans toute l’application, plus aucun emoji.', 'Vector icons across the whole app, no more emoji.'],
        ['Cette page « Nouveautés », qui s’ouvre après chaque mise à jour.', 'This “What’s new” page, shown after each update.']
      ],
      fix: [
        ['Une nouvelle dépense utilise les Espèces par défaut (ou le dernier compte choisi).', 'A new expense uses Cash by default (or the last account you chose).']
      ],
      todo: [
        ['Ouvre le chrono depuis le widget, touche « Afficher par-dessus les autres apps » et active l’autorisation.', 'Open the stopwatch from the widget, tap “Show over other apps” and allow it.'],
        ['Xiaomi / Redmi : Autorisations > Autres autorisations > active « Afficher les fenêtres pop-up en arrière-plan ».', 'Xiaomi / Redmi: Permissions > Other permissions > allow “Display pop-up windows while running in the background”.'],
        ['Tu veux repartir de zéro côté comptes ? Touche un compte > Modifier > Supprimer.', 'Want a clean start for accounts? Tap an account > Edit > Delete.']
      ] },
    { v: '1.4.1', d: '2026-12-10',
      add: [], fix: [['Tiroirs chrono, minuteur et argent plus compacts.', 'More compact stopwatch, timer and money panels.']], todo: [] },
    { v: '1.4.0', d: '2026-12-10',
      add: [
        ['Comptes, transferts avec frais et vérification des soldes.', 'Accounts, transfers with fees and balance checks.'],
        ['Graphique façon trader : solde, entrées et dépenses.', 'Trader-style chart: balance, income and expenses.'],
        ['Suivi de prêt avec échéancier, et simulateurs de prêt et d’épargne.', 'Loan tracking with schedule, plus loan and savings calculators.'],
        ['Guide d’utilisation (bouton ? en haut).', 'User guide (? button at the top).'],
        ['Vraie sonnerie d’alarme, moins forte, et widget plus compact.', 'A real alarm beep, less loud, and a more compact widget.']
      ], fix: [], todo: [['Supprime puis remets le widget.', 'Remove and re-add the widget.']] }
  ];
  function openNews(all) {
    var en = I18N.lang === 'en', L = function (p) { return en ? p[1] : p[0]; };
    var list = all ? CHANGELOG : CHANGELOG.slice(0, 1);
    var block = function (title, icon, items, cls) {
      if (!items.length) return '';
      return '<div class="news-sec ' + cls + '"><div class="news-h">' + ic(icon) + ' ' + title + '</div><ul>' + items.map(function (x) { return '<li>' + L(x) + '</li>'; }).join('') + '</ul></div>';
    };
    var html = '<div class="news-top"><div class="news-badge">' + ic('star') + '</div><div><h2 style="margin:0">' + (en ? 'What’s new' : 'Nouveautés') + '</h2>' +
      '<div class="small muted">Tsiaro ' + VERSION + '</div></div></div>' +
      list.map(function (c, i) {
        return (all && i ? '<div class="news-ver">Tsiaro ' + c.v + ' · ' + fr(c.d, { day: 'numeric', month: 'long', year: 'numeric' }) + '</div>' : '') +
          block(en ? 'New' : 'Nouveau', 'star', c.add, 'add') +
          block(en ? 'Fixes' : 'Corrigé', 'check', c.fix, 'fix') +
          block(en ? 'To do after installing' : 'À faire maintenant', 'checksq', c.todo, 'todo') +
          (c.try && c.try.length ? '<div class="news-sec try"><div class="news-h">' + ic('target') + ' ' + (en ? 'Try it now, step by step' : 'Essaie maintenant, pas à pas') + '</div>' +
            c.try.map(function (x) { return '<div class="news-try-t">' + L(x.t) + '</div><ol>' + x.s.map(function (st) { return '<li>' + L(st) + '</li>'; }).join('') + '</ol>'; }).join('') + '</div>' : '');
      }).join('') +
      (all ? '' : '<button class="link" id="n-all" style="display:block;margin:6px auto 0">' + (en ? 'See previous versions' : 'Voir les versions précédentes') + '</button>') +
      '<div class="actions"><button class="btn dark" id="n-guide">' + ic('book') + ' ' + (en ? 'Guide' : 'Guide') + '</button><button class="btn primary" id="n-ok">' + (en ? 'Got it' : 'C’est noté') + '</button></div>';
    openSheet(html, function (sh) {
      var g = function (s) { return sh.querySelector(s); };
      g('#n-ok').onclick = closeSheet;
      g('#n-guide').onclick = function () { closeSheet(); openGuide(); };
      if (g('#n-all')) g('#n-all').onclick = function () { closeSheet(); openNews(true); };
    });
  }

  /* ======================================================================
   * 1.5.0 — POPOVER BUBBLES: a small arrow on the right of an item opens a
   * compact floating bubble (X to close). The item itself no longer opens anything.
   * ==================================================================== */
  var POP = null;
  function closePop() { if (POP) { POP.remove(); POP = null; } }
  /** Small pen/file icon next to an item that has a note or drawing. */
  function noteBadge(k, id) { var n = noteOf(k, id); return n ? ' <span class="nbadge">' + ic(n.kind === 'draw' ? 'pen' : 'note') + '</span>' : ''; }
  /* phone: the floating pen button opens this small menu (tablet has a Notes tab) */
  function fabNotes(anchor) { notesMenu(anchor || $('#fabn')); }

  /** Small floating window (same look as the bubbles): a title, an X, and a few compact choices. */
  function miniMenu(title, items, cb) {
    openSheet('<button class="mx" data-k="x" aria-label="' + tr('Fermer') + '">' + ic('x') + '</button><h3 class="mt">' + h(title) + '</h3><div class="mlist">' +
      items.map(function (it, i) { return '<button class="mi' + (i ? '' : ' pr') + (it[3] ? ' ' + it[3] : '') + '" data-k="' + it[0] + '">' + ic(it[1]) + '<span>' + h(tr(it[2])) + '</span></button>'; }).join('') + '</div>', function (sh) {
      sh.classList.add('float', 'mini');
      sh.onclick = function (e) { var b = e.target.closest('[data-k]'); if (!b) return; closeSheet(); if (b.getAttribute('data-k') !== 'x') cb(b.getAttribute('data-k')); };
    });
  }

  /* 1.6.5: every <select> opens a Tsiaro picker instead of the Android one */
  function openPicker(sel) {
    var lab = sel.closest('.field') && sel.closest('.field').querySelector('label');
    var title = sel.getAttribute('data-title') || (lab ? lab.textContent : '') || tr('Choisis…');
    var o = '';
    function opt(op) {
      if (op.disabled && !op.value) return '';
      var on = op.value === sel.value, txt = op.textContent, dot = '';
      var m = /^●\s*/.exec(txt); if (m) { txt = txt.slice(m[0].length); dot = '<i class="pkd"></i>'; }
      return '<button class="pki' + (on ? ' on' : '') + (op.value === '' ? ' none' : '') + '" data-v="' + h(op.value) + '"' + (op.disabled ? ' disabled' : '') + '>' + dot + '<span>' + h(txt) + '</span>' + (on ? ic('check') : '') + '</button>';
    }
    Array.prototype.forEach.call(sel.children, function (c) {
      if (c.tagName === 'OPTGROUP') { o += '<div class="pkg">' + h(c.label) + '</div>'; Array.prototype.forEach.call(c.children, function (x) { o += opt(x); }); }
      else o += opt(c);
    });
    openSheet('<button class="mx" data-v="__x" aria-label="' + tr('Fermer') + '">' + ic('x') + '</button><h3 class="mt">' + h(title) + '</h3><div class="pkl">' + o + '</div>', function (sh) {
      sh.classList.add('float', 'mini', 'picker');
      var cur = sh.querySelector('.pki.on'); if (cur) setTimeout(function () { cur.scrollIntoView({ block: 'center' }); }, 0);
      sh.onclick = function (e) {
        var b = e.target.closest('[data-v]'); if (!b || b.disabled) return;
        closeSheet(); var v = b.getAttribute('data-v'); if (v === '__x') return;
        if (sel.value !== v) { sel.value = v; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); }
      };
    });
  }
  // selects ignore the finger (CSS pointer-events:none); a tap on their place opens the picker
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.sheet.picker')) return;
    var x = e.clientX, y = e.clientY, hit = document.elementFromPoint(x, y); if (!hit) return;
    var all = document.querySelectorAll('select');
    for (var i = all.length - 1; i >= 0; i--) {
      var s2 = all[i]; if (s2.disabled || !s2.offsetParent) continue;
      var r = s2.getBoundingClientRect();
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom && hit.contains(s2)) { e.preventDefault(); e.stopPropagation(); openPicker(s2); return; }
    }
  }, true);

  function arrowBtn(kind, id, d, cls) {
    return '<button class="arr' + (cls ? ' ' + cls : '') + '" data-action="pop" data-kind="' + kind + '" data-id="' + h(id) + '"' + (d ? ' data-d="' + d + '"' : '') + ' aria-label="' + tr('Détails') + '">' + ic('chev') + '</button>';
  }
  function pchip(icon, txt) { return '<span class="pchip">' + (icon ? ic(icon) + ' ' : '') + h(txt) + '</span>'; }
  function pacts(list) {
    return '<div class="pacts" style="grid-template-columns:repeat(' + list.length + ',1fr)">' + list.map(function (a) {
      return '<button data-pa="' + a[0] + '"' + (a[3] ? ' class="pr"' : '') + '>' + a[1] + '<span>' + tr(a[2]) + '</span></button>';
    }).join('') + '</div>';
  }
  function psec(title, right) { return '<div class="psec"><span>' + tr(title) + '</span>' + (right ? '<span>' + right + '</span>' : '') + '</div>'; }
  function pline(left, right, cls, pa, pid) {
    return '<div class="pln"' + (pa ? ' data-pa="' + pa + '" data-pid="' + h(pid || '') + '"' : '') + '><span class="g">' + left + '</span>' + (right ? '<b class="' + (cls || '') + '">' + right + '</b>' : '') + '</div>';
  }
  function pmore(n) { return n > 0 ? '<div class="pmore">+ ' + n + ' ' + tr(n > 1 ? 'autres' : 'autre') + '</div>' : ''; }
  function txPline(t) {
    var c = catOf(t.cat);
    return pline(h(t.label || c.l) + (accName(t.account) ? ' · ' + h(accName(t.account)) : ''), (t.type === 'in' ? '+' : '−') + fmtN(t.amount), t.type === 'in' ? 'in' : 'out', 'tx', t.id);
  }
  function oneLine(s, n) { s = String(s || '').replace(/\s*\n+\s*/g, ' · ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function noteLine(k, id) {
    var n = noteOf(k, id); if (!n) return '';
    return '<div class="pnote" data-pa="note">' + ic(n.kind === 'draw' ? 'pen' : 'file') + '<span>' + h(n.title || tr(n.kind === 'draw' ? 'Dessin' : 'Note')) + (n.text ? ' · ' + h(oneLine(n.text, 70)) : '') + '</span></div>';
  }

  /** Opens the bubble under (or above) the anchor; the little tip points to the arrow that was tapped. */
  function openPop(anchor, arrowEl, html, onAct) {
    closePop();
    var p = document.createElement('div');
    p.className = 'pop';
    p.innerHTML = '<button class="px" data-pa="x" aria-label="' + tr('Fermer') + '">' + ic('x') + '</button>' + html + '<i class="ptip"></i>';
    document.body.appendChild(p);
    POP = p; p._st = view.scrollTop;
    var r = anchor.getBoundingClientRect(), ar = (arrowEl || anchor).getBoundingClientRect();
    var tabs = document.getElementById('tabs'), navTop = tabs ? tabs.getBoundingClientRect().top : innerHeight;
    var W = p.offsetWidth, H = p.offsetHeight, cx = ar.left + ar.width / 2;
    var maxX = document.body.classList.contains('split') ? innerWidth * (100 - SPLITW) / 100 : innerWidth;
    var left = Math.min(Math.max(10, cx - W + 34), maxX - W - 10);
    var top;
    if (r.bottom + 10 + H <= navTop - 6) { top = r.bottom + 10; p.classList.add('down'); }
    else if (r.top - 10 - H >= 8) { top = r.top - 10 - H; p.classList.add('up'); }
    else { top = Math.max(8, navTop - 6 - H); p.classList.add('down'); }
    p.style.left = left + 'px'; p.style.top = top + 'px';
    p.querySelector('.ptip').style.left = Math.min(Math.max(14, cx - left - 7), W - 28) + 'px';
    p.addEventListener('click', function (e) {
      e.stopPropagation();
      var b = e.target.closest('[data-pa]'); if (!b) return;
      var a = b.getAttribute('data-pa');
      if (a === 'x') { closePop(); return; }
      if (onAct) onAct(a, b.getAttribute('data-pid'), b);
    });
    return p;
  }
  // a tap anywhere outside the bubble closes it (the tap still does its normal job)
  document.addEventListener('click', function (e) {
    if (LP && LP.fired) return; // the end of a long press keeps its menu open
    if (POP && !e.target.closest('.pop') && !e.target.closest('[data-action="pop"]')) closePop();
  }, true);
  window.addEventListener('resize', closePop);
  view.addEventListener('scroll', function () { if (POP && Math.abs(view.scrollTop - (POP._st || 0)) > 40) closePop(); }, { passive: true });

  function popFor(kind, id, d, el) {
    var anchor = el.closest('.item, .list-item, .tx-mini, .acc-card, .cat-row, .med-dose, .cal button, .card') || el;
    d = d || S.date;
    var html = '', act = null;
    if (kind === 'task') {
      var t = DB.get('tasks', id); if (!t) return;
      var sub = t.subtasks || [], txs = txOfTask(id).sort(function (a, b) { return (b.date + (b.time || '')).localeCompare(a.date + (a.time || '')); });
      var rem = REMINDERS.filter(function (r) { return r[0] === (t.reminder === undefined ? null : t.reminder); })[0];
      html = '<h4>' + h(t.title) + '</h4><div class="pchips">' +
        (t.start ? pchip('clock', t.start + (t.end ? '–' + t.end : '')) : pchip('clock', tr('Sans heure'))) +
        (rem && rem[0] !== null ? pchip('alarm', tr(rem[1])) : '') +
        (sub.length ? pchip('checksq', sub.filter(function (x) { return x.done; }).length + '/' + sub.length) : '') +
        (t.priority > 1 ? pchip('flag', tr(t.priority === 3 ? 'Urgente' : 'Haute')) : '') + '</div>' +
        (t.notes ? '<div class="ptext">' + h(oneLine(t.notes, 140)) + '</div>' : '') + noteLine('task', id) +
        txs.slice(0, 3).map(txPline).join('') + pmore(txs.length - 3) +
        pacts([['out', '<b class="out">−</b>', 'Dépense'], ['in', '<b class="in">+</b>', 'Entrée'], ['note', ic('pen'), 'Note'], ['edit', ic('edit'), 'Modifier', 1]]);
      act = function (a, pid) {
        closePop();
        if (a === 'out' || a === 'in') openTx(null, { type: a, taskId: id, date: t.date });
        else if (a === 'note') openItemNote('task', id, t.title);
        else if (a === 'edit') openTask(id);
        else if (a === 'tx') openTx(pid);
      };
    } else if (kind === 'routine') {
      var r = DB.get('routines', id); if (!r) return;
      var rr = REMINDERS.filter(function (x) { return x[0] === (r.reminder === undefined ? null : r.reminder); })[0];
      html = '<h4>' + h(r.title) + '</h4><div class="pchips">' + pchip('clock', r.start + (r.end ? '–' + r.end : '')) +
        (rr && rr[0] !== null ? pchip('alarm', tr(rr[1])) : '') + '</div>' + daysRow(r.days) +
        '<div class="small muted" style="margin:6px 0 2px">' + cap(fr(d, { weekday: 'long', day: 'numeric', month: 'long' })) + ' : ' + tr(routineDone(id, d) ? 'fait ✓' : 'pas encore fait') + '</div>' +
        (r.notes ? '<div class="ptext">' + h(oneLine(r.notes, 120)) + '</div>' : '') + noteLine('routine', id) +
        pacts([['note', ic('pen'), 'Note'], ['edit', ic('edit'), 'Modifier', 1]]);
      act = function (a) { closePop(); if (a === 'note') openItemNote('routine', id, r.title); else if (a === 'edit') openRoutine(id); };
    } else if (kind === 'med') {
      var pp = id.split('|'), mid = pp[0], tm = pp[1], m = DB.get('meds', mid); if (!m) return;
      var st = medStatus(mid, d, tm), f = medForm(m.form);
      html = '<h4>' + f[1] + ' ' + h(m.name) + '</h4><div class="pchips">' + pchip('clock', tm) + (m.dose ? pchip('', m.dose) : '') + pchip('', f[2]) + (m.meal ? pchip('utensils', mealL(m.meal)) : '') + '</div>' +
        (m.note ? '<div class="ptext">' + h(oneLine(m.note, 120)) + '</div>' : '') +
        '<div class="small muted" style="margin:4px 0">' + tr(st === 'taken' ? 'pris ✓' : st === 'skipped' ? 'sauté' : 'pas encore renseigné') + '</div>' +
        pacts([['taken', ic('check'), 'Pris', st === 'taken'], ['skipped', ic('x'), 'Sauté', st === 'skipped'], ['edit', ic('edit'), 'Modifier']]) +
        '<div class="med-disclaimer" style="margin:8px 0 0">' + tr(MED_NOTE) + '</div>';
      act = function (a) {
        closePop();
        if (a === 'taken' || a === 'skipped') { setMedStatus(mid, d, tm, a); if (N) N.vibrate(30); render(); }
        else if (a === 'edit') openMed(mid);
      };
    } else if (kind === 'tx') {
      var x = DB.get('transactions', id); if (!x) return;
      var c = catOf(x.cat), tk = x.taskId && DB.get('tasks', x.taskId);
      html = '<h4>' + h(x.label || c.l) + '</h4><div class="pchips">' + '<span class="pchip">' + c.e + ' ' + h(c.l) + '</span>' +
        (accName(x.account) ? pchip('wallet', accName(x.account)) : '') + (x.time ? pchip('clock', x.time) : '') + (x.contact && (x.contact.name || x.contact.phone) ? pchip('user', x.contact.name || x.contact.phone) : '') + '</div>' +
        pline(tr(x.type === 'in' ? 'Entrée' : 'Dépense') + ' · ' + cap(fr(x.date, { weekday: 'short', day: 'numeric', month: 'short' })), (x.type === 'in' ? '+' : '−') + money(x.amount), x.type === 'in' ? 'in' : 'out') +
        (x.parts && x.parts.length > 1 ? pline(tr('Cumul') + ' : ' + x.parts.map(function (q) { return fmtN(q.a); }).join(' + ')) : '') +
        (tk && !tk.deleted ? pline(tr('Lié à') + ' : ' + h(tk.title)) : '') + noteLine('tx', id) +
        pacts((!webNoCt() && x.contact && x.contact.phone ? [['ask', ic('chat'), x.type === 'in' ? 'Remercier' : 'Demander']].concat(x.type === 'in' ? [] : [['pay', ic('wallet'), 'Payer']]) : []).concat([['note', ic('pen'), 'Note'], ['cumul', ic('layers'), 'Cumul'], ['edit', ic('edit'), 'Modifier', 1]]));
      act = function (a) {
        closePop();
        if (a === 'ask') { contactMsgMenu(el, x.contact, txMessage(x)); return; }
        if (a === 'pay') { payMenu(el, x.contact, x.amount); return; }
        if (a === 'note') openItemNote('tx', id, x.label || c.l);
        else if (a === 'edit') openTx(id);
        else if (a === 'cumul') { openTx(id); setTimeout(function () { var i = document.querySelector('#x-add'); if (i) { i.scrollIntoView({ block: 'center' }); i.focus(); } }, 300); }
      };
    } else if (kind === 'day') {
      html = daySummaryHtml(d);
      act = function (a, pid) {
        closePop();
        if (a === 'open') { S.date = d; setTab('day'); }
        else if (a === 'add') { S.calSel = d; fab(); }
        else if (a === 'tx') openTx(pid);
      };
    } else if (kind === 'acc') {
      var ac = DB.get('accounts', id); if (!ac) return;
      var bal = accBalance(ac), from = ac.openingDate || '0000-00-00';
      var mv = DB.all('transactions').filter(function (q) { return q.account === id && q.date >= from && !q.adjust; })
        .sort(function (a2, b2) { return (b2.date + (b2.time || '')).localeCompare(a2.date + (a2.time || '')); });
      html = '<h4>' + accIcon(ac) + ' ' + h(ac.name) + '</h4>' + pline(tr('Solde'), signedMoney(bal), bal < 0 ? 'out' : '') +
        (ac.lastCheck ? '<div class="small muted">' + tr('Vérifié le') + ' ' + fr(ac.lastCheck, { day: 'numeric', month: 'short' }) + '</div>' : '') +
        (mv.length ? psec('Derniers mouvements') : '') + mv.slice(0, 3).map(txPline).join('') + pmore(mv.length - 3) +
        pacts([['in', '<b class="in">+</b>', 'Entrée'], ['out', '<b class="out">−</b>', 'Dépense'], ['check', ic('search'), 'Vérifier'], ['more', ic('chart'), 'Détails', 1]]);
      act = function (a, pid) {
        closePop();
        if (a === 'in' || a === 'out') openTx(null, { type: a, account: id, date: today() });
        else if (a === 'check') openReconcile(id);
        else if (a === 'more') accountDetail(id);
        else if (a === 'tx') openTx(pid);
      };
    } else if (kind === 'cat') {
      var cp = id.split('|'), ck = cp[0], ty = cp[1], rg = currentRange(), cc = catOf(ck);
      var list = txBetween(rg[0], rg[1]).filter(function (q) { return q.cat === ck && (q.type === 'in') === (ty === 'in'); })
        .sort(function (a2, b2) { return (b2.date + (b2.time || '')).localeCompare(a2.date + (a2.time || '')); });
      var tot = list.reduce(function (s2, q) { return s2 + +q.amount; }, 0);
      html = '<h4>' + cc.e + ' ' + h(cc.l) + '</h4>' + pline(tr('Total') + ' · ' + list.length + ' ' + tr('opérations'), (ty === 'in' ? '+' : '−') + money(tot), ty === 'in' ? 'in' : 'out') +
        list.slice(0, 4).map(txPline).join('') + pmore(list.length - 4) +
        pacts([['all', ic('layers'), 'Tout voir', 1]]);
      act = function (a, pid) { closePop(); if (a === 'all') catDetail(ck, ty); else if (a === 'tx') openTx(pid); };
    } else return;
    openPop(anchor, el, html, act);
  }

  /** Calendar: what happened on that day, short enough to read at a glance (3 lines max per section). */
  function daySummaryHtml(d) {
    var tasks = tasksOn(d).sort(byStart), rts = routinesOn(d), txs = txOn(d).sort(function (a, b) { return (a.time || '').localeCompare(b.time || ''); });
    var s = sums(txs), meds = [];
    medsOn(d).forEach(function (m) { (m.times || []).forEach(function (tm) { meds.push({ m: m, tm: tm, st: medStatus(m.id, d, tm) }); }); });
    meds.sort(function (a, b) { return a.tm.localeCompare(b.tm); });
    var o = '<h4>' + cap(fr(d, { weekday: 'long', day: 'numeric', month: 'long' })) + '</h4>';
    if (tasks.length) {
      o += psec('Tâches', tasks.filter(function (t) { return t.done; }).length + '/' + tasks.length);
      o += tasks.slice(0, 3).map(function (t) { return pline((t.start ? t.start + ' · ' : '') + h(t.title) + (noteOf('task', t.id) ? ' ' + ic('pen', 'tiny') : ''), t.done ? '✓' : '', 'in'); }).join('') + pmore(tasks.length - 3);
    }
    if (rts.length) {
      var rd = rts.filter(function (r) { return routineDone(r.id, d); }).length;
      o += psec('Routines', rd + '/' + rts.length);
    }
    if (txs.length) {
      o += psec('Portefeuille', '<span class="in">+' + fmtN(s.in) + '</span> · <span class="out">−' + fmtN(s.out) + '</span>');
      o += txs.slice(0, 3).map(txPline).join('') + pmore(txs.length - 3);
    }
    if (meds.length) {
      o += psec('Santé', meds.filter(function (x) { return x.st === 'taken'; }).length + '/' + meds.length);
      o += meds.slice(0, 3).map(function (x) { return pline(x.tm + ' · ' + h(x.m.name), tr(x.st === 'taken' ? 'pris' : x.st === 'skipped' ? 'sauté' : '—'), x.st === 'taken' ? 'in' : x.st === 'skipped' ? 'out' : ''); }).join('') + pmore(meds.length - 3);
    }
    if (!tasks.length && !txs.length && !meds.length && !rts.length) o += '<div class="small muted">' + tr('Rien de prévu.') + '</div>';
    return o + pacts([['open', ic('calendar'), 'Ouvrir le jour'], ['add', ic('plus'), 'Ajouter', 1]]);
  }
  function dayHasInfo(d) { return tasksOn(d).length > 0 || txOn(d).length > 0; }

  /* ======================================================================
   * 1.5.0 — NOTES: text notes and drawings. One note per task / routine / entry.
   * ==================================================================== */
  var HL = [['#F6E7A6', 'jaune'], ['#BFE3CC', 'vert'], ['#F3C9D6', 'rose'], ['#C9DDF2', 'bleu']];
  var NFONTS = [['m', 'Montserrat'], ['s', 'Livre'], ['h', 'Manuscrite']];
  var NBGS = [['plain', 'Uni'], ['dots', 'Pointillé'], ['grid', 'Quadrillé']];
  function noteOf(k, id) { return DB.all('notes').filter(function (n) { return n.link && n.link.k === k && n.link.id === id; })[0] || null; }
  function linkLabel(n) {
    if (!n.link) return '';
    var k = n.link.k, o = DB.get(k === 'task' ? 'tasks' : k === 'routine' ? 'routines' : 'transactions', n.link.id);
    if (!o || o.deleted) return '';
    if (k === 'task') return tr('Tâche') + ' · ' + fr(o.date, { day: 'numeric', month: 'short' });
    if (k === 'routine') return tr('Routine') + ' · ' + o.start;
    return tr(o.type === 'in' ? 'Entrée' : 'Dépense') + ' · ' + money(o.amount);
  }
  function askSave(onSave, onQuit) {
    miniMenu(tr('Enregistrer les modifications ?'), [['save', 'save', 'Enregistrer'], ['quit', 'x', 'Quitter sans enregistrer', 'del'], ['stay', 'edit', 'Continuer']], function (k) {
      if (k === 'save') onSave(); else if (k === 'quit') onQuit();
    });
  }
  function chooseNoteKind(cb) {
    miniMenu(tr('Nouvelle note'), [['text', 'file', 'Écrire une note'], ['draw', 'pen', 'Faire un dessin']], cb);
  }

  function newNote(kind, title, link) {
    return DB.put('notes', { kind: kind, title: title || '', html: '', text: '', font: 'm', size: 16, bg: kind === 'draw' ? 'grid' : 'dots', strokes: [], view: { x: 0, y: 0, z: 1 }, link: link || null });
  }
  function openItemNote(k, id, title) {
    var n = noteOf(k, id);
    if (n) { openNote(n.id); return; }
    chooseNoteKind(function (kind) { openNote(newNote(kind, title, { k: k, id: id }).id); });
  }
  function openNote(id) { var n = DB.get('notes', id); if (!n) return; if (n.kind === 'draw') openDrawing(id); else openTextNote(id); }
  function newFreeNote() { chooseNoteKind(function (kind) { openNote(newNote(kind, '', null).id); }); }

  /* 1.6.4: Notes tab with tabs All / Pinned / Folders / Projects */
  var FOLDER_COLORS = ['#A9C9BB', '#F6E7A6', '#F3C9D6', '#C9DDF2', '#E0A090', '#D7C4EC'];
  function folders() { return DB.all('folders').sort(function (a, b) { return (a.name || '').localeCompare(b.name || ''); }); }
  function projectsSorted() { return DB.all('projects').sort(function (a, b) { return (a.name || '').localeCompare(b.name || ''); }); }
  function notesIn(where) {
    return sortedNotes('').filter(function (n) { return where.indexOf('p:') === 0 ? n.projectId === where.slice(2) : n.folderId === where; });
  }
  function renderNotes() {
    var seg = S.noteSeg || 'all';
    var o = '<div class="seg nseg">' + [['all', 'Toutes'], ['pin', 'Épinglées'], ['folders', 'Dossiers'], ['projects', 'Projets']].map(function (x) {
      return '<button class="' + (seg === x[0] ? 'on' : '') + '" data-nseg="' + x[0] + '">' + tr(x[1]) + '</button>'; }).join('') + '</div>';
    if (seg === 'folders' || seg === 'projects') return o + '<div id="nlist">' + boxesHtml(seg) + '</div>';
    return o + '<div class="srch">' + ic('search') + '<input id="nq" placeholder="' + tr('Rechercher une note') + '" value="' + h(S.noteQ || '') + '"></div>' + (seg === 'all' && N && N.openPostit ? '<button class="btn dark sm postitbtn" data-postit="1">' + ic('note') + ' ' + tr('Post-it flottant') + '</button>' : '') + (seg === 'all' ? tplChips('data-tpl') : '') + '<div id="nlist">' + notesListHtml() + '</div>';
  }
  function boxesHtml(seg) {
    var open = S.noteBox;
    if (open && ((seg === 'folders' && open.indexOf('p:') !== 0) || (seg === 'projects' && open.indexOf('p:') === 0))) {
      var isP = open.indexOf('p:') === 0, box = isP ? DB.get('projects', open.slice(2)) : DB.get('folders', open);
      if (!box) { S.noteBox = null; return boxesHtml(seg); }
      var list = notesIn(open);
      return '<div class="boxhead"><button class="link" data-nbox="back">‹ ' + tr(isP ? 'Projets' : 'Dossiers') + '</button><span class="bh"><i style="background:' + (box.color || '#A9C9BB') + '"></i>' + h(box.name) + '</span>' +
        '<button class="round sm" data-nbox="edit" aria-label="' + tr('Modifier') + '">' + ic('edit') + '</button></div>' +
        (isP && box.note ? '<div class="card small pjnote">' + h(oneLine(box.note, 220)) + '</div>' : '') +
        '<div class="row" style="gap:8px;margin-bottom:12px"><button class="btn primary sm" data-nbox="newtext">' + ic('file') + ' ' + tr('Nouvelle note ici') + '</button><button class="btn dark sm" data-nbox="newdraw">' + ic('pen') + ' ' + tr('Dessin') + '</button></div>' +
        (list.length ? list.map(noteRow).join('') : '<div class="card"><div class="empty">' + tr(isP ? 'Aucune note liée à ce projet. Appui long sur une note : « Lier à un projet ».' : 'Dossier vide. Appui long sur une note : « Ranger dans un dossier ».') + '</div></div>');
    }
    var items = seg === 'folders' ? folders() : projectsSorted();
    var cards = items.map(function (f) {
      var n = notesIn((seg === 'projects' ? 'p:' : '') + f.id).length;
      return '<button class="fbox" data-nbox="open" data-id="' + (seg === 'projects' ? 'p:' : '') + f.id + '"' + (seg === 'folders' ? lpAttr('folder', f.id) : '') + '><span class="fic" style="color:' + (f.color || '#A9C9BB') + '">' + ic(seg === 'projects' ? 'target' : 'folder') + '</span><b>' + h(f.name) + '</b><span class="small muted">' + n + ' ' + tr(n > 1 ? 'notes' : 'note') + '</span></button>';
    }).join('');
    var add = seg === 'folders' ? '<button class="fbox add" data-nbox="newfolder"><span class="fic">' + ic('plus') + '</span><b>' + tr('Nouveau dossier') + '</b></button>'
      : '<button class="fbox add" data-nbox="newproj"><span class="fic">' + ic('plus') + '</span><b>' + tr('Nouveau projet') + '</b></button>';
    return '<div class="fgrid">' + cards + add + '</div>' + (seg === 'projects' ? '<div class="small muted" style="text-align:center;margin-top:8px">' + tr('Ce sont aussi tes projets du Pomodoro.') + '</div>' : '');
  }
  function noteRow(n) {
    var when = new Date(n.updatedAt || n.createdAt);
    var ds = when.toISOString().slice(0, 10) === today() ? tr('Aujourd’hui') + ' ' + pad(when.getHours()) + ':' + pad(when.getMinutes()) : I18N.date(when, { day: 'numeric', month: 'short' });
    var ll = linkLabel(n), fo = n.folderId ? DB.get('folders', n.folderId) : null, pj = n.projectId ? DB.get('projects', n.projectId) : null;
    return '<div class="nl' + (n.pinned ? ' pinned' : '') + '" data-action="note-open" data-id="' + n.id + '"' + lpAttr('note', n.id) + '><div class="th">' + ic(n.kind === 'draw' ? 'pen' : 'file') + '</div>' +
      '<div class="g"><div class="t">' + h(n.title || tr(n.kind === 'draw' ? 'Dessin sans titre' : 'Note sans titre')) + '</div>' +
      '<div class="s">' + ds + ' · ' + (n.kind === 'draw' ? tr('dessin') : h(oneLine(n.text, 60)) || '—') + '</div>' +
      (ll ? '<span class="tag">' + ic('layers') + ' ' + h(ll) + '</span>' : '') +
      (fo && !fo.deleted ? '<span class="tag">' + ic('folder') + ' ' + h(fo.name) + '</span>' : '') +
      (pj && !pj.deleted ? '<span class="tag">' + ic('target') + ' ' + h(pj.name) + '</span>' : '') + '</div>' + (n.pinned ? '<span class="pinb">' + ic('pin') + '</span>' : '') + '</div>';
  }
  function notesListHtml() {
    var q = (S.noteQ || '').trim(), seg = S.noteSeg || 'all';
    var list = sortedNotes(q); if (seg === 'pin') list = list.filter(function (n) { return n.pinned; });
    if (!list.length) return '<div class="card"><div class="empty">' + tr(q ? 'Aucune note trouvée.' : seg === 'pin' ? 'Aucune note épinglée. Appui long sur une note : « Épingler ».' : 'Aucune note pour l’instant. Touche + pour écrire ou dessiner.') + '</div></div>';
    return list.map(noteRow).join('') + '<div class="small muted" style="text-align:center;margin-top:6px">' + tr('Appui long : épingler, ranger, dupliquer, supprimer') + '</div>';
  }
  function editFolder(id, done) {
    var f = id ? DB.get('folders', id) : { name: '', color: FOLDER_COLORS[0] }; if (!f) return;
    var col = f.color || FOLDER_COLORS[0];
    openSheet('<h2>' + tr(id ? 'Modifier le dossier' : 'Nouveau dossier') + '</h2><div class="field"><label>' + tr('Nom du dossier') + '</label><input class="input" id="fo-name" maxlength="40" placeholder="' + tr('Ex. Chantier Ivato, Idées, Cours') + '" value="' + h(f.name || '') + '"></div>' +
      '<div class="field"><label>' + tr('Couleur') + '</label><div class="row pjcols">' + FOLDER_COLORS.map(function (c) { return '<button class="pjc' + (c === col ? ' on' : '') + '" data-c="' + c + '" style="background:' + c + '"></button>'; }).join('') + '</div></div>' +
      '<div class="actions">' + (id ? '<button class="btn dark" id="fo-del">' + ic('trash') + ' ' + tr('Supprimer') + '</button>' : '') + '<button class="btn primary" id="fo-save">' + tr('Enregistrer') + '</button></div>' +
      (id ? '<div class="small muted" style="margin-top:8px">' + tr('Supprimer le dossier garde ses notes : elles reviennent dans « Toutes ».') + '</div>' : ''), function (sh) {
      sh.querySelector('.pjcols').onclick = function (e) { var b = e.target.closest('[data-c]'); if (!b) return; col = b.getAttribute('data-c'); sh.querySelectorAll('.pjc').forEach(function (x) { x.classList.toggle('on', x === b); }); };
      sh.querySelector('#fo-save').onclick = function () {
        var name = sh.querySelector('#fo-name').value.trim(); if (!name) { toast('Donne un nom au dossier'); return; }
        var r = DB.put('folders', { id: id || undefined, name: name, color: col }); closeSheet(); toast('Dossier enregistré'); if (done) done(r);
      };
      if (id) sh.querySelector('#fo-del').onclick = function () {
        DB.all('notes').forEach(function (n) { if (n.folderId === id) DB.put('notes', { id: n.id, folderId: null }); });
        DB.remove('folders', id); if (S.noteBox === id) S.noteBox = null; closeSheet(); toast('Dossier supprimé'); render();
      };
      if (!id) setTimeout(function () { sh.querySelector('#fo-name').focus(); }, 250);
    });
  }
  function fileNote(id) {
    var n = DB.get('notes', id); if (!n) return;
    var items = [['none', 'x', 'Aucun dossier']].concat(folders().map(function (f) { return ['f:' + f.id, 'folder', f.name, n.folderId === f.id ? 'on' : '']; })).concat([['new', 'plus', 'Nouveau dossier']]);
    miniMenu(tr('Ranger dans un dossier'), items, function (k) {
      if (k === 'new') { editFolder(null, function (f) { DB.put('notes', { id: id, folderId: f.id }); toast('Note rangée'); render(); refreshDrawers(); }); return; }
      DB.put('notes', { id: id, folderId: k === 'none' ? null : k.slice(2) }); toast(k === 'none' ? 'Note sortie du dossier' : 'Note rangée'); render(); refreshDrawers();
    });
  }
  function linkNoteProject(id) {
    var n = DB.get('notes', id); if (!n) return;
    var items = [['none', 'x', 'Aucun projet']].concat(projectsSorted().map(function (p) { return ['p:' + p.id, 'target', p.name, n.projectId === p.id ? 'on' : '']; })).concat([['new', 'plus', 'Nouveau projet']]);
    miniMenu(tr('Lier à un projet'), items, function (k) {
      if (k === 'new') { openProject(null, function (p) { DB.put('notes', { id: id, projectId: p.id }); toast('Note liée au projet'); render(); }); return; }
      DB.put('notes', { id: id, projectId: k === 'none' ? null : k.slice(2) }); toast(k === 'none' ? 'Note détachée du projet' : 'Note liée au projet'); render(); refreshDrawers();
    });
  }

  function bindNotes() {
    var m = document.querySelector('main');
    var segEl = m && m.querySelector('.nseg');
    if (segEl) segEl.onclick = function (e) { var b = e.target.closest('[data-nseg]'); if (!b) return; S.noteSeg = b.getAttribute('data-nseg'); S.noteBox = null; render(); };
    var pib = m && m.querySelector('[data-postit]');
    if (pib) pib.onclick = function () { try { N.openPostit(); } catch (e) {} };
    var nl = $('#nlist');
    if (nl) nl.onclick = function (e) {
      var b = e.target.closest('[data-nbox]'); if (!b) return;
      var a = b.getAttribute('data-nbox'), box = S.noteBox;
      if (a === 'open') { S.noteBox = b.getAttribute('data-id'); render(); }
      else if (a === 'back') { S.noteBox = null; render(); }
      else if (a === 'newfolder') editFolder(null, function () { render(); });
      else if (a === 'newproj') openProject(null, function () { render(); });
      else if (a === 'edit') { if (box.indexOf('p:') === 0) openProject(box.slice(2), function () { render(); }); else editFolder(box, function () { render(); }); }
      else if (a === 'newtext' || a === 'newdraw') {
        var n = newNote(a === 'newtext' ? 'text' : 'draw', '', null);
        DB.put('notes', box.indexOf('p:') === 0 ? { id: n.id, projectId: box.slice(2) } : { id: n.id, folderId: box });
        openNote(n.id);
      }
    };
    var i = $('#nq'); if (!i) return;
    i.oninput = function () { S.noteQ = this.value; $('#nlist').innerHTML = notesListHtml(); };
    var row = document.querySelector('main .tplrow'); if (row) row.onclick = function (e) { var b = e.target.closest('[data-tpl]'); if (b) newFromTemplate(b.getAttribute('data-tpl')); };
  }

  /* full-screen editors are kept in S.sheets so the Android back button closes them */
  /* tablet only: a note or drawing can sit on the right half while the rest of the app stays usable */
  // any tablet, portrait or landscape: shortest side of at least 600 dp (Android's own tablet rule)
  function isTablet() { var s = Math.min(screen.width || innerWidth, screen.height || innerHeight); return s >= 600 || innerWidth >= 760; }
  function markTablet() { document.documentElement.classList.toggle('tablet', isTablet()); }
  markTablet(); window.addEventListener('resize', markTablet);
  function splitPref() { return lget('tsiaro.split', 'on') !== 'off'; }
  var SPLITW = 46;
  function splitW() { return SPLITW; }
  function applySplitW(w) {
    SPLITW = Math.min(70, Math.max(30, w || 46));
    document.documentElement.style.setProperty('--sw', SPLITW + 'vw');
    document.documentElement.style.setProperty('--aw', (100 - SPLITW) + 'vw');
    // 1.6.8: the + and pen buttons live inside the zoomed app (text size S/L): divide by that zoom so they stay left of the note
    var fz = { s: .9, l: 1.15 }[document.documentElement.getAttribute('data-font')] || 1;
    document.documentElement.style.setProperty('--swz', (SPLITW / fz).toFixed(2) + 'vw');
    document.documentElement.style.setProperty('--fz', fz);
  }
  applySplitW(+lget('tsiaro.splitw', 46));
  function setSplit(el, on) {
    el.classList.toggle('split-on', on);
    document.body.classList.toggle('split', on);
    var b = el.querySelector('[data-na="split"]'); if (b) b.innerHTML = ic(on ? 'expand' : 'columns');
    setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 30);
  }
  function openFull(cls, html, mount, onClose, curId) {
    var el = document.createElement('div');
    el.className = 'full ' + cls;
    var isNote = cls === 'note-ed' || cls === 'draw-ed';
    el.innerHTML = html.replace('<div class="ebar">', '<div class="ebar"><button class="r splitbtn" data-na="split" aria-label="split"></button>' +
      (isNote ? '<button class="r" data-na="drawer" aria-label="' + tr('Mes notes') + '">' + ic('menu') + '</button>' : '')) + '<div class="sgrip" aria-hidden="true"><i></i></div>';
    document.body.appendChild(el);
    setSplit(el, isTablet() && splitPref());
    var toggleDrawer = isNote ? wireDrawer(el, curId) : null;
    el.addEventListener('click', function (e) {
      if (e.target.closest('[data-na="drawer"]') && toggleDrawer) { toggleDrawer(); return; }
      if (!e.target.closest('[data-na="split"]')) return;
      var on = !el.classList.contains('split-on'); lset('tsiaro.split', on ? 'on' : 'off'); setSplit(el, on);
    });
    // tablet: drag the left edge of the note to make it wider or narrower (30 % to 70 % of the screen)
    var grip = el.querySelector('.sgrip');
    grip.addEventListener('pointerdown', function (e) {
      e.preventDefault(); try { grip.setPointerCapture(e.pointerId); } catch (er) { /* synthetic */ }
      // smooth: one update per frame while dragging, the heavy redraw (canvas, PDF pages) only when the finger is lifted
      var want = null, raf = 0;
      document.body.classList.add('sdrag');
      var mv = function (ev) { want = Math.round((innerWidth - ev.clientX) / innerWidth * 100); if (!raf) raf = requestAnimationFrame(function () { raf = 0; if (want !== null) applySplitW(want); }); };
      var up = function () { grip.removeEventListener('pointermove', mv); grip.removeEventListener('pointerup', up); grip.removeEventListener('pointercancel', up); document.body.classList.remove('sdrag'); if (want !== null) applySplitW(want); lset('tsiaro.splitw', splitW()); window.dispatchEvent(new Event('resize')); };
      grip.addEventListener('pointermove', mv); grip.addEventListener('pointerup', up); grip.addEventListener('pointercancel', up);
    });
    var dummy = document.createElement('i');
    S.sheets.push({ bd: dummy, sh: el, onClose: function () { el.setAttribute('data-closing', '1'); if (onClose) onClose(); if (!document.querySelector('.full.split-on:not([data-closing])')) document.body.classList.remove('split'); } });
    if (mount) mount(el);
    return el;
  }

  /* ---------- text note editor ---------- */
  /* ---------- 2.0.4: contact card in a note (Android's own contact list, only the chosen contact is read) ---------- */
  // web version (PWA): no contacts, no Payer, no Demander/Remercier (Stéphan, 15 Dec: too complicated on the web)
  function webNoCt() { return !!(N && N.web); }
  function canContact() { if (webNoCt()) return false; return !!(N && N.pickContact) || !!(navigator.contacts && navigator.contacts.select); }
  /** phone number for WhatsApp: digits with the country code (a local Malagasy 03x number gets 261) */
  function waNumber(t) {
    var d = String(t || '').replace(/[^\d+]/g, '');
    if (d.indexOf('+') === 0) return d.slice(1).replace(/\D/g, '');
    d = d.replace(/\D/g, '');
    if (d.indexOf('00') === 0) return d.slice(2);
    if (d.length === 10 && d.charAt(0) === '0') return '261' + d.slice(1);
    return d;
  }
  function contactHtml(c) {
    return '<span class="nct" contenteditable="false" data-tel="' + h(c.phone || '') + '" data-nm="' + h(c.name || '') + '">' + ic('user') +
      '<b>' + h(c.name || c.phone || '?') + '</b>' + (c.phone && c.name ? ' <span>' + h(c.phone) + '</span>' : '') + '</span>&nbsp;';
  }
  function pickContactInto(body, done) {
    // remember where the cursor was: the contact list takes the focus away
    var sel = window.getSelection(), range = sel.rangeCount && body.contains(sel.anchorNode) ? sel.getRangeAt(0).cloneRange() : null;
    function insert(c) {
      if (!c || c.error) { if (c && c.error) toast('Impossible de lire ce contact'); return; }
      if (!c.phone && !c.name) return;
      body.focus();
      var s2 = window.getSelection(); s2.removeAllRanges();
      if (range && body.contains(range.startContainer)) s2.addRange(range); else placeCaretEnd(body);
      var r = s2.getRangeAt(0); r.deleteContents();
      var tmp = document.createElement('div'); tmp.innerHTML = contactHtml(c);
      var after = tmp.lastChild, frag = document.createDocumentFragment();
      while (tmp.firstChild) frag.appendChild(tmp.firstChild);
      r.insertNode(frag);
      // the cursor goes right after the card, so the person can keep writing
      var r2 = document.createRange(); r2.setStart(after, after.length || 0); r2.collapse(true); s2.removeAllRanges(); s2.addRange(r2);
      done(); toast('Contact ajouté');
    }
    pickContactRaw(insert);
  }
  /** Android's contact list (or the browser's on the web): cb({name, phone}) for the one contact chosen */
  function pickContactRaw(cb) {
    if (N && N.pickContact) { window.tsiaroContact = function (c) { window.tsiaroContact = null; cb(c); }; N.pickContact(); return; }
    navigator.contacts.select(['name', 'tel'], { multiple: false }).then(function (r) {
      var c = r && r[0]; if (!c) return; cb({ name: (c.name || [])[0] || '', phone: (c.tel || [])[0] || '' });
    }).catch(function () { /* cancelled */ });
  }
  /* ---------- 2.0.5: a contact on a money operation or a loan ---------- */
  function contactFieldHtml() { if (webNoCt()) return ''; return '<div class="field ctf"><label>' + tr('Contact (facultatif)') + '</label><div class="ctbox"></div></div>'; }
  /** box = .ctbox; get() returns the contact or null; set(c) stores it */
  function mountContactField(box, get, set, msg) {
    if (!box) return;
    function draw() {
      var c = get();
      if (c && (c.name || c.phone)) {
        box.innerHTML = '<div class="row" style="gap:8px;flex-wrap:wrap;align-items:center"><div class="ctchip">' + ic('user') + '<b>' + h(c.name || c.phone) + '</b>' + (c.name && c.phone ? ' <span>' + h(c.phone) + '</span>' : '') +
          '<button type="button" class="ctx" aria-label="' + tr('Retirer') + '">' + ic('x') + '</button></div>' +
          (msg && c.phone ? '<button type="button" class="btn dark sm ctmsg">' + ic('chat') + ' ' + tr(msg.label()) + '</button>' : '') + '</div>';
      } else if (canContact()) {
        box.innerHTML = '<button type="button" class="btn dark sm ctpick">' + ic('user') + ' ' + tr('Choisir un contact') + '</button>';
      } else {
        box.innerHTML = '<div class="grid2"><input class="input ctn" placeholder="' + tr('Nom') + '" maxlength="60"><input class="input ctp" inputmode="tel" placeholder="' + tr('Numéro') + '" maxlength="24"></div>';
        var upd = function () { var n2 = box.querySelector('.ctn').value.trim(), p2 = box.querySelector('.ctp').value.trim(); set(n2 || p2 ? { name: n2, phone: p2 } : null); };
        box.querySelector('.ctn').oninput = upd; box.querySelector('.ctp').oninput = upd;
      }
    }
    box.onclick = function (e) {
      if (e.target.closest('.ctx')) { set(null); draw(); return; }
      var mb = e.target.closest('.ctmsg'); if (mb) { contactMsgMenu(mb, get(), msg.text()); return; }
      if (e.target.closest('.ctpick')) pickContactRaw(function (c) { if (!c || c.error || !(c.name || c.phone)) { if (c && c.error) toast('Impossible de lire ce contact'); return; } set({ name: c.name || '', phone: c.phone || '' }); draw(); });
    };
    draw();
  }
  function firstName(c) { return String((c && c.name) || '').trim().split(/\s+/)[0] || ''; }
  function plainMoney(v) { return fmtN(v) + ' ' + cur(); }
  /** WhatsApp / SMS with a ready message (the person can change it before sending), or a call */
  function contactMsgMenu(anchor, c, text) {
    var tel = String(c.phone || '').replace(/[^\d+]/g, '');
    if (!tel) { toast('Ce contact n’a pas de numéro'); return; }
    var pm = popMenu(anchor, c.name || c.phone, [['wa', 'chat', 'WhatsApp'], ['sms', 'sms', 'SMS'], ['call', 'phone', 'Appeler']], function (k) {
      if (k === 'wa') openLink('https://wa.me/' + waNumber(tel) + '?text=' + encodeURIComponent(text));
      else if (k === 'sms') openLink('sms:' + tel + '?body=' + encodeURIComponent(text));
      else if (k === 'call') openLink('tel:' + tel);
    });
    // opened from a window (category window, form): the menu must show above it
    if (pm && anchor.closest && anchor.closest('.sheet, .full')) pm.style.zIndex = 400;
  }
  /* ---------- 2.0.6: pay with mobile money. Codes checked 14 Dec 2026 on mvola.mg, orange.mg and Airtel Madagascar.
     The app opens if it is installed, otherwise the USSD code is typed in the phone's dialer. The secret code is
     always typed with the operator, never in Tsiaro. ---------- */
  var PAYS = [
    { k: 'mvola', n: 'MVola', ussd: '#111*1*2#', pkg: 'mg.telma.mvolaapp', pre: ['34', '38'] },
    { k: 'orange', n: 'Orange Money', ussd: '#144#', pkg: 'com.orange.myorange.omg', pre: ['32', '37'] },
    { k: 'airtel', n: 'Airtel Money', ussd: '*436#', pkg: 'com.airtel.africa.selfcare', pre: ['33'] }
  ];
  /** local Malagasy number 03x xx xxx xx, as the operators' menus expect it */
  function localNumber(tel) { var d = waNumber(tel); if (d.indexOf('261') === 0 && d.length === 12) return '0' + d.slice(3); return String(tel || '').replace(/[^\d+]/g, ''); }
  function copyText(t) { if (N && N.copyText) { N.copyText(t); return; } try { navigator.clipboard.writeText(t); } catch (e) { /* none */ } }
  function payMenu(anchor, c, amount) {
    if (!c || !c.phone) { toast('Ce contact n’a pas de numéro'); return; }
    var num = localNumber(c.phone), pre = num.slice(1, 3);
    // the contact's own operator first (034/038 = MVola, 032/037 = Orange, 033 = Airtel)
    var list = PAYS.slice().sort(function (a, b) { return (b.pre.indexOf(pre) >= 0) - (a.pre.indexOf(pre) >= 0); });
    var pm = popMenu(anchor, tr('Payer') + ' ' + (amount ? plainMoney(amount) + ' ' : '') + '· ' + num, list.map(function (o) {
      var app = !!(N && N.hasApp && N.hasApp(o.pkg));
      return [o.k, 'wallet', o.n + (app ? ' · ' + tr('appli') : ' · ' + o.ussd)];
    }), function (k) {
      var o = PAYS.filter(function (x) { return x.k === k; })[0]; if (!o) return;
      copyText(num);
      if (N && N.hasApp && N.hasApp(o.pkg) && N.openApp(o.pkg)) toast(tr('Numéro copié') + ' : ' + num + (amount ? ' · ' + plainMoney(amount) : ''));
      else { openLink('tel:' + o.ussd); toast(tr('Numéro copié') + ' : ' + num + ' · ' + tr('suis le menu') + ' ' + o.n); }
    });
    if (pm && anchor.closest && anchor.closest('.sheet, .full')) pm.style.zIndex = 400;
  }
  function txMessage(x) {
    var c = catOf(x.cat), what = (x.label || c.l) + ', ' + fr(x.date, { day: 'numeric', month: 'short' }), hi = tr('Bonjour') + (firstName(x.contact) ? ' ' + firstName(x.contact) : '') + ', ';
    return x.type === 'in' ? hi + tr('bien reçu') + ' ' + plainMoney(x.amount) + ' (' + what + '). ' + tr('Merci !')
      : hi + tr('petit rappel pour les') + ' ' + plainMoney(x.amount) + ' (' + what + '). ' + tr('Merci !');
  }
  function openLink(url) { if (N && N.openLink && N.openLink(url)) return; window.open(url, '_blank'); }
  function contactMenu(ct, changed) {
    var tel = ct.getAttribute('data-tel') || '', nm = ct.getAttribute('data-nm') || tel, items = [];
    if (tel) items.push(['call', 'phone', 'Appeler'], ['wa', 'chat', 'WhatsApp'], ['sms', 'sms', 'SMS'], ['copy', 'copy', 'Copier le numéro']);
    items.push(['rm', 'trash', 'Retirer la carte', 'del']);
    popMenu(ct, nm, items, function (k) {
      if (k === 'call') openLink('tel:' + tel.replace(/[^\d+]/g, ''));
      else if (k === 'wa') openLink('https://wa.me/' + waNumber(tel));
      else if (k === 'sms') openLink('sms:' + tel.replace(/[^\d+]/g, ''));
      else if (k === 'copy') { try { navigator.clipboard.writeText(tel); toast('Numéro copié'); } catch (e) { toast(tel); } }
      else if (k === 'rm') { ct.remove(); changed(); }
    });
  }
  function openTextNote(id) {
    var n = DB.get('notes', id); if (!n) return;
    var html = '<div class="ebar">' +
      '<input class="ttl" id="ne-title" placeholder="' + tr('Titre') + '" value="' + h(n.title || '') + '" maxlength="80">' +
      '<button class="r" data-na="doc" aria-label="' + tr('Lire à côté de la note') + '">' + ic('book') + '</button><button class="r" data-na="word" aria-label="Word">' + ic('word') + '</button><button class="r" data-na="del" aria-label="' + tr('Supprimer') + '">' + ic('trash') + '</button><button class="r xb" data-na="close" aria-label="' + tr('Fermer') + '">' + ic('x') + '</button></div>' +
      '<div class="tb" id="ne-tb">' +
      '<select id="ne-font">' + NFONTS.map(function (f) { return '<option value="' + f[0] + '"' + (n.font === f[0] ? ' selected' : '') + '>Aa ' + tr(f[1]) + '</option>'; }).join('') + '</select>' +
      '<button data-na="smaller" aria-label="−">A−</button><b class="sz" id="ne-size">' + (n.size || 16) + '</b><button data-na="bigger" aria-label="+">A+</button>' +
      '<button data-na="bold" aria-label="B"><b>B</b></button><button data-na="strike" aria-label="S"><s>S</s></button><button data-na="bul" aria-label="•">' + ic('list') + '</button><button data-na="check" aria-label="☐">' + ic('checksq') + '</button>' +
      (canContact() ? '<button data-na="contact" aria-label="' + tr('Ajouter un contact') + '">' + ic('user') + '</button>' : '') +
      '<span class="hls">' + HL.map(function (c) { return '<button data-na="hl" data-c="' + c[0] + '" style="background:' + c[0] + '" aria-label="' + c[1] + '"></button>'; }).join('') +
      '<button data-na="hl" data-c="transparent" class="none" aria-label="—">' + ic('x') + '</button></span>' +
      '<select id="ne-bg">' + NBGS.map(function (b) { return '<option value="' + b[0] + '"' + (n.bg === b[0] ? ' selected' : '') + '>' + tr(b[1]) + '</option>'; }).join('') + '</select></div>' +
      '<div class="paper ne-body bg-' + (n.bg || 'dots') + ' nf-' + (n.font || 'm') + '" id="ne-body" contenteditable="true" data-notr data-ph="' + tr('Écris ici…') + '" style="font-size:' + (n.size || 16) + 'px">' + (n.html || '') + '</div>';
    var timer = null, el;
    function save() {
      clearTimeout(timer); timer = null;
      var b = el.querySelector('#ne-body');
      n.html = b.innerHTML; n.text = b.innerText.trim().slice(0, 4000);
      n.title = el.querySelector('#ne-title').value.trim();
      if (!n.title && n.text) n.title = oneLine(n.text.split('\n')[0], 40);
      DB.put('notes', { id: n.id, html: n.html, text: n.text, title: n.title, font: n.font, size: n.size, bg: n.bg });
    }
    function later() { clearTimeout(timer); timer = setTimeout(save, 500); }
    var orig = clone(n), snap0 = '', isNew = !n.html && !n.text && (n.updatedAt || 0) - (n.createdAt || 0) < 3000;
    function curState() { var b = el.querySelector('#ne-body'); return JSON.stringify({ h: b.innerHTML, t: el.querySelector('#ne-title').value.trim(), f: n.font, s: n.size, b: n.bg }); }
    /* X or Android back: nothing changed or nothing written -> just close; otherwise ask */
    function askClose() {
      var b = el.querySelector('#ne-body'), empty = !b.innerText.trim() && !el.querySelector('#ne-title').value.trim();
      if (curState() === snap0 || empty) { closeSheet(); return; }
      askSave(function () { closeSheet(); toast('Note enregistrée'); }, function () {
        clearTimeout(timer); timer = null;
        if (isNew) DB.remove('notes', n.id);
        else DB.put('notes', { id: n.id, html: orig.html || '', text: orig.text || '', title: orig.title || '', font: orig.font, size: orig.size, bg: orig.bg });
        n = null; closeSheet();
      });
    }
    el = openFull('note-ed', html, function (el) {
      S.sheets[S.sheets.length - 1].ask = askClose;
      var body = el.querySelector('#ne-body');
      setTimeout(function () { snap0 = curState(); }, 0);
      try { document.execCommand('styleWithCSS', false, true); } catch (e) { /* old WebView */ }
      if (!n.html) setTimeout(function () { (n.title ? body : el.querySelector('#ne-title')).focus(); }, 250);
      if (!n.html && !n.text) {
        var strip = document.createElement('div'); strip.className = 'tplstrip'; strip.innerHTML = '<div class="small muted">' + tr('Commencer avec un modèle') + '</div>' + tplChips('data-tpe');
        body.parentNode.insertBefore(strip, body.nextSibling);
        strip.onclick = function (e) {
          var b = e.target.closest('[data-tpe]'); if (!b) return;
          var t = TEMPLATES.filter(function (x) { return x[0] === b.getAttribute('data-tpe'); })[0]; if (!t) return;
          body.innerHTML = t[3](); var ti = el.querySelector('#ne-title'); if (!ti.value.trim()) ti.value = tr(t[2]) + ' · ' + fr(today(), { day: 'numeric', month: 'short' });
          strip.remove(); later(); body.focus(); placeCaretEnd(body);
        };
        body.addEventListener('input', function () { if (strip.parentNode && body.innerText.trim()) strip.remove(); });
      }
      body.addEventListener('input', later);
      el.querySelector('#ne-title').addEventListener('input', later);
      listKeys(body, later);
      // keep the text selection when a toolbar button is pressed
      el.querySelector('#ne-tb').addEventListener('pointerdown', function (e) { if (e.target.closest('button')) e.preventDefault(); });
      el.querySelector('#ne-font').onchange = function () { n.font = this.value; body.className = body.className.replace(/nf-\w+/, 'nf-' + n.font); save(); };
      el.querySelector('#ne-bg').onchange = function () { n.bg = this.value; body.className = body.className.replace(/bg-\w+/, 'bg-' + n.bg); save(); };
      body.addEventListener('click', function (e) {
        var ct = e.target.closest('.nct'); if (ct) { contactMenu(ct, function () { save(); }); return; }
        var bx = e.target.closest('.nbox'); if (!bx) return;
        bx.classList.toggle('on'); bx.parentNode.classList.toggle('done', bx.classList.contains('on')); save();
      });
      el.addEventListener('click', function (e) {
        e.stopPropagation();
        var b = e.target.closest('[data-na]'); if (!b) return;
        var a = b.getAttribute('data-na');
        if (a === 'close') { askClose(); return; }
        if (a === 'del') { if (!confirm(tr('Supprimer cette note ?'))) return; clearTimeout(timer); timer = null; DB.remove('notes', n.id); n = null; closeSheet(); toast('Note supprimée'); return; }
        if (a === 'word') { save(); exportNoteDocx(DB.get('notes', n.id)); return; }
        if (a === 'doc') { docMenu(el); return; }
        if (a === 'contact') { pickContactInto(body, save); return; }
        var sel = window.getSelection(), inBody = sel.rangeCount && body.contains(sel.anchorNode);
        if (a === 'bold') { if (!inBody) body.focus(); document.execCommand('bold'); }
        else if (a === 'strike') { if (!inBody) body.focus(); document.execCommand('strikeThrough'); }
        else if (a === 'hl') { if (inBody && !sel.isCollapsed) document.execCommand('hiliteColor', false, b.getAttribute('data-c')); else toast('Sélectionne d’abord le texte à surligner'); }
        else if (a === 'check' || a === 'bul') { if (!inBody) { body.focus(); placeCaretEnd(body); } toggleLine(body, a === 'check' ? 'nck' : 'nbul'); }
        else if (a === 'smaller' || a === 'bigger') {
          var SZ = [12, 14, 16, 18, 20, 24, 28, 32];
          if (inBody && !sel.isCollapsed) {
            var cur = parseFloat(getComputedStyle(sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentNode).fontSize) || n.size;
            var nx = SZ.filter(function (v) { return a === 'bigger' ? v > cur : v < cur; });
            var to = a === 'bigger' ? (nx[0] || 32) : (nx[nx.length - 1] || 12);
            document.execCommand('fontSize', false, '7');
            Array.prototype.forEach.call(body.querySelectorAll('font[size="7"]'), function (f) { var sp = document.createElement('span'); sp.style.fontSize = to + 'px'; sp.innerHTML = f.innerHTML; f.parentNode.replaceChild(sp, f); });
            Array.prototype.forEach.call(body.querySelectorAll('span[style*="xxx-large"]'), function (sp) { sp.style.fontSize = to + 'px'; });
          } else {
            var i = SZ.indexOf(n.size || 16); if (i < 0) i = 2;
            n.size = SZ[Math.min(SZ.length - 1, Math.max(0, i + (a === 'bigger' ? 1 : -1)))];
            body.style.fontSize = n.size + 'px'; el.querySelector('#ne-size').textContent = n.size;
          }
        }
        later();
      });
    }, function () { if (el && el._doc && el._doc.doc.kind === 'pdf' && !STUDIO_KEEP) { try { N.pdfClose(); } catch (er) { /* none */ } } if (n && timer) save(); else if (n) save(); if (n && !n.text && !n.title && !n.link) DB.remove('notes', n.id); if (S.tab === 'notes') render(); }, id);
  }
  /* 1.6.3: checkbox lines (.nck) and bullet lines (.nbul) in text notes.
   * Enter on a list line makes a new line of the same kind; Enter on an empty one ends the list;
   * Backspace at the very start turns it back into a normal line. Works with the Android keyboard (beforeinput). */
  var ZW = '​';
  function lineOf(body, node) { while (node && node !== body) { if (node.nodeType === 1 && node.parentNode === body) return node; node = node.parentNode; } return null; }
  function listLine(body) {
    var sel = getSelection(); if (!sel.rangeCount) return null;
    var n = sel.anchorNode; while (n && n !== body) { if (n.nodeType === 1 && n.classList && (n.classList.contains('nck') || n.classList.contains('nbul'))) return n; n = n.parentNode; }
    return null;
  }
  function lineText(ln) { var c = ln.cloneNode(true); var b = c.querySelector('.nbox'); if (b) b.remove(); return c.textContent.replace(/​/g, '').trim(); }
  function newListLine(kind, ln) {
    var d = document.createElement('div'); d.className = kind;
    if (kind === 'nck') { var bx = document.createElement('span'); bx.className = 'nbox'; bx.setAttribute('contenteditable', 'false'); d.appendChild(bx); }
    d.appendChild(document.createTextNode(ZW));
    return d;
  }
  function caretIn(d) { var t = d.lastChild; var r = document.createRange(); if (t && t.nodeType === 3) r.setStart(t, t.length); else r.selectNodeContents(d), r.collapse(false); r.collapse(true); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  function plain(ln) { var b = ln.querySelector('.nbox'); if (b) b.remove(); ln.className = ''; ln.classList.remove('done'); if (!ln.textContent.replace(/​/g, '')) ln.innerHTML = '<br>'; }
  function toggleLine(body, kind) {
    var cur = listLine(body);
    if (cur) { var was = cur.classList.contains(kind); plain(cur); if (!was) { var d0 = newListLine(kind); while (cur.firstChild) d0.appendChild(cur.firstChild); cur.parentNode.replaceChild(d0, cur); caretIn(d0); } return; }
    var sel = getSelection(), ln = sel.rangeCount ? lineOf(body, sel.anchorNode) : null;
    var d = newListLine(kind);
    if (ln && ln.nodeType === 1 && ln.nodeName === 'DIV' && !ln.classList.length) {
      // the current line becomes a list line, keeping its text
      Array.prototype.forEach.call(Array.prototype.slice.call(ln.childNodes), function (c) { if (c.nodeName !== 'BR') d.appendChild(c); });
      body.replaceChild(d, ln);
    } else if (ln && ln.nodeType === 3) { d.appendChild(ln.cloneNode()); body.replaceChild(d, ln); }
    else body.appendChild(d);
    caretIn(d);
  }
  function listKeys(body, changed) {
    function atStart(ln) {
      var sel = getSelection(); if (!sel.rangeCount || !sel.isCollapsed) return false;
      var r = document.createRange(); r.selectNodeContents(ln); r.setEnd(sel.anchorNode, sel.anchorOffset);
      return !r.toString().replace(/​/g, '');
    }
    function enter(e) {
      var ln = listLine(body); if (!ln) return false;
      e.preventDefault();
      var kind = ln.classList.contains('nck') ? 'nck' : 'nbul';
      if (!lineText(ln)) { plain(ln); caretIn(ln); changed(); return true; }
      var sel = getSelection(), r = sel.getRangeAt(0); r.deleteContents();
      var tail = document.createRange(); tail.setStart(r.startContainer, r.startOffset); tail.setEnd(ln, ln.childNodes.length);
      var frag = tail.extractContents();
      var d = newListLine(kind);
      Array.prototype.forEach.call(Array.prototype.slice.call(frag.childNodes), function (c) { if (!(c.classList && c.classList.contains('nbox'))) d.appendChild(c); });
      ln.parentNode.insertBefore(d, ln.nextSibling);
      var r2 = document.createRange(); r2.setStart(d.childNodes[kind === 'nck' ? 1 : 0], 1); r2.collapse(true); sel.removeAllRanges(); sel.addRange(r2);
      changed(); return true;
    }
    body.addEventListener('beforeinput', function (e) {
      if (e.inputType === 'insertParagraph' || e.inputType === 'insertLineBreak') { enter(e); return; }
      if (e.inputType === 'deleteContentBackward') { var ln = listLine(body); if (ln && atStart(ln)) { e.preventDefault(); plain(ln); var r = document.createRange(); r.selectNodeContents(ln); r.collapse(true); var s = getSelection(); s.removeAllRanges(); s.addRange(r); changed(); } }
    });
    // desktop / old WebViews without beforeinput
    body.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !('onbeforeinput' in body)) enter(e); });
  }
  function placeCaretEnd(elm) { var r = document.createRange(); r.selectNodeContents(elm); r.collapse(false); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }

  /** Word export: paragraphs with bold, strike, highlight, size and font. The paper background is not exported. */
  function exportNoteDocx(n) {
    if (!n) return;
    var FONT = { m: 'Arial', s: 'Georgia', h: 'Segoe Print' }[n.font || 'm'];
    var esc = function (s) { return String(s).replace(/[<>&"]/g, function (c) { return { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]; }); };
    var hex = function (c) { var m = String(c).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/); if (!m || m[4] === '0') return null; return [m[1], m[2], m[3]].map(function (v) { return ('0' + (+v).toString(16)).slice(-2); }).join('').toUpperCase(); };
    var box = document.createElement('div');
    box.style.cssText = 'position:fixed;left:-9999px;top:0;width:600px;font-size:' + (n.size || 16) + 'px';
    box.innerHTML = n.html || '';
    document.body.appendChild(box);
    var paras = [], runs = [];
    function flush() { paras.push(runs); runs = []; }
    function walk(node) {
      if (node.nodeType === 3) {
        var t = node.nodeValue.replace(/​/g, ''); if (!t) return;
        var p = node.parentNode, cs = getComputedStyle(p), bold = false, strike = false, bg = null, el2 = p;
        while (el2 && el2 !== box) {
          var st = getComputedStyle(el2);
          if (/^(B|STRONG)$/.test(el2.nodeName) || +st.fontWeight >= 600) bold = true;
          if (/^(S|STRIKE|DEL)$/.test(el2.nodeName) || /line-through/.test(st.textDecorationLine || st.textDecoration)) strike = true;
          if (!bg) bg = hex(st.backgroundColor);
          el2 = el2.parentNode;
        }
        runs.push({ t: t, b: bold, s: strike, bg: bg, sz: Math.round(parseFloat(cs.fontSize) * 1.5) });
        return;
      }
      if (node.nodeType !== 1) return;
      if (node.nodeName === 'BR') { flush(); return; }
      if (node.classList && node.classList.contains('nbox')) { runs.push({ t: node.classList.contains('on') ? '☑ ' : '☐ ', sz: Math.round((n.size || 16) * 1.5) }); return; }
      var block = /^(DIV|P|LI|H\d)$/.test(node.nodeName);
      if (block && runs.length) flush();
      if (node.classList && node.classList.contains('nbul')) runs.push({ t: '•  ', sz: Math.round((n.size || 16) * 1.5) });
      Array.prototype.forEach.call(node.childNodes, walk);
      if (block) flush();
    }
    Array.prototype.forEach.call(box.childNodes, walk);
    if (runs.length) flush();
    box.remove();
    var rx = function (r) {
      return '<w:r><w:rPr><w:rFonts w:ascii="' + FONT + '" w:hAnsi="' + FONT + '" w:cs="' + FONT + '"/>' + (r.b ? '<w:b/>' : '') + (r.s ? '<w:strike/>' : '') +
        (r.bg ? '<w:shd w:val="clear" w:color="auto" w:fill="' + r.bg + '"/>' : '') + '<w:sz w:val="' + (r.sz || 24) + '"/></w:rPr><w:t xml:space="preserve">' + esc(r.t) + '</w:t></w:r>';
    };
    var body = '<w:p><w:pPr><w:spacing w:after="200"/></w:pPr>' + rx({ t: n.title || tr('Note'), b: true, sz: 36 }) + '</w:p>' +
      paras.map(function (p) { return '<w:p><w:pPr><w:spacing w:after="80"/></w:pPr>' + p.map(rx).join('') + '</w:p>'; }).join('');
    var doc = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + body +
      '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr></w:body></w:document>';
    var enc = function (s) { return new TextEncoder().encode(s); };
    var bytes = XLSX.zip([
      { name: '[Content_Types].xml', data: enc('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>') },
      { name: '_rels/.rels', data: enc('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>') },
      { name: 'word/document.xml', data: enc(doc) }
    ]);
    saveFile(fileName(n.title || 'note') + '.docx', bytes, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  }
  function fileName(s) { return 'Tsiaro-' + (String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'note'); }

  /* ---------- drawing: infinite page, zoom, tools ---------- */
  function openDrawing(id) {
    var n = DB.get('notes', id); if (!n) return;
    var strokes = (n.strokes || []).slice(), view = Object.assign({ x: 0, y: 0, z: 1 }, n.view || {});
    var dark = document.documentElement.getAttribute('data-theme') !== 'day';
    var PAL = [dark ? '#DCE4E0' : '#1F3532', dark ? '#FFFFFF' : '#5C7D74', '#A9C9BB', '#E0A090', '#F6E7A6', '#BFE3CC', '#F3C9D6', '#C9DDF2'];
    var SHAPE_IC = { line: 'shapeline', rect: 'shaperect', circle: 'shapecircle', tri: 'shapetri' };
    var tool = 'pen', shape = 'line', color = PAL[0], width = 3, undo = [], redo = [], timer = null;
    var TOOLS = [['pen', 'pen', 'Stylo'], ['marker', 'marker', 'Feutre'], ['hl', 'highlighter', 'Surligneur'], ['eraser', 'eraser', 'Gomme'], ['shape', 'shapeline', 'Formes'], ['text', 'type', 'Texte'], ['sel', 'lasso', 'Sélection'], ['hand', 'hand', 'Déplacer']];
    var html = '<div class="ebar">' +
      '<input class="ttl" id="dr-title" placeholder="' + tr('Titre') + '" value="' + h(n.title || '') + '" maxlength="80">' +
      '<button class="r" data-na="undo">' + ic('undo') + '</button><button class="r" data-na="redo">' + ic('redo') + '</button>' +
      '<button class="r" data-na="png">' + ic('image') + '</button><button class="r" data-na="del">' + ic('trash') + '</button><button class="r xb" data-na="close" aria-label="' + tr('Fermer') + '">' + ic('x') + '</button></div>' +
      '<div class="dwrap"><canvas id="dc"></canvas><button class="zoom" data-na="bg" id="dbg">' + ic('grid') + ' <span>' + tr(NBGS.filter(function (b) { return b[0] === (n.bg || 'grid'); })[0][1]) + '</span></button>' +
      '<button class="zoom zr" data-na="zoom" id="dz">100 %</button>' +
      '<div class="dselbar hidden" id="dsel"><button data-na="seldup">' + ic('copy') + '<span>' + tr('Dupliquer') + '</span></button><button data-na="seldel">' + ic('trash') + '<span>' + tr('Supprimer') + '</span></button></div>' +
      '<div class="pal" id="dpal"><div class="cs">' + PAL.map(function (c, i) { return '<button class="c' + (i ? '' : ' on') + '" data-na="col" data-c="' + c + '" style="background:' + c + '"></button>'; }).join('') +
      '<button class="c cw" data-na="wheel" aria-label="+" style="background:conic-gradient(#F4A3A3,#F6E7A6,#B5E0B8,#A9D3F0,#D7B5E8,#F4A3A3)"></button></div>' +
      '<div class="wheel hidden" id="dwh"><canvas id="dwc" width="340" height="340"></canvas><div class="wl"><span id="dwp"></span><span>' + tr('Clarté') + '</span><input type="range" id="dwl" min="55" max="88" value="72"></div></div>' +
      '<div class="w">' + tr('Épaisseur') + '<input type="range" id="dw" min="1" max="24" value="3"><b id="dwv">3</b></div></div>' +
      '<div class="tools">' + TOOLS.map(function (t, i) { return '<button data-na="tool" data-t="' + t[0] + '" class="' + (i ? '' : 'on') + '" aria-label="' + tr(t[2]) + '">' + ic(t[1]) + '</button>'; }).join('') + '</div></div>';
    var el, cv, ctx, dpr = window.devicePixelRatio || 1;
    function bgColor() { return getComputedStyle(document.documentElement).getPropertyValue('--card').trim() || (dark ? '#1F2B2A' : '#F7F8F6'); }
    // layout size (clientWidth) and not the on-screen rectangle: they differ when a zoom is applied somewhere
    function resize() { var pw = cv.parentNode.clientWidth, ph = cv.parentNode.clientHeight; cv.width = Math.round(pw * dpr); cv.height = Math.round(ph * dpr); cv.style.width = pw + 'px'; cv.style.height = ph + 'px'; draw(); }
    function drawBg(c, x0, y0, x1, y1, z) {
      var bg = n.bg || 'grid'; if (bg === 'plain') return;
      var step = 24; while (step * z < 10) step *= 2;
      c.save();
      c.fillStyle = c.strokeStyle = dark ? 'rgba(220,228,224,' + (bg === 'dots' ? .22 : .08) + ')' : 'rgba(31,53,50,' + (bg === 'dots' ? .25 : .09) + ')';
      c.lineWidth = 1 / z;
      var sx = Math.floor(x0 / step) * step, sy = Math.floor(y0 / step) * step;
      if (bg === 'dots') { var rr = 1.3 / z; for (var x = sx; x <= x1; x += step) for (var y = sy; y <= y1; y += step) { c.beginPath(); c.arc(x, y, rr, 0, 6.3); c.fill(); } }
      else { c.beginPath(); for (var gx = sx; gx <= x1; gx += step) { c.moveTo(gx, y0); c.lineTo(gx, y1); } for (var gy = sy; gy <= y1; gy += step) { c.moveTo(x0, gy); c.lineTo(x1, gy); } c.stroke(); }
      c.restore();
    }
    function paint(c, s) {
      c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = c.fillStyle = s.c;
      if (s.t === 'hl') { c.globalAlpha = .38; c.lineCap = 'butt'; }
      if (s.t === 'marker') c.globalAlpha = .92;
      c.lineWidth = s.t === 'hl' ? s.w * 5 : s.t === 'marker' ? s.w * 2.4 : s.w;
      if (s.t === 'text') { c.font = '600 ' + s.s + 'px Montserrat, sans-serif'; c.textBaseline = 'top'; String(s.text).split('\n').forEach(function (ln, i) { c.fillText(ln, s.x, s.y + s.s * 0.125 + i * s.s * 1.25); }); c.restore(); return; }
      c.beginPath();
      if (s.t === 'line') { c.moveTo(s.a[0], s.a[1]); c.lineTo(s.a[2], s.a[3]); }
      else if (s.t === 'rect') { c.rect(Math.min(s.a[0], s.a[2]), Math.min(s.a[1], s.a[3]), Math.abs(s.a[2] - s.a[0]), Math.abs(s.a[3] - s.a[1])); }
      else if (s.t === 'tri') { var tp = triPts(s.a); c.moveTo(tp[0], tp[1]); c.lineTo(tp[2], tp[3]); c.lineTo(tp[4], tp[5]); c.closePath(); }
      else if (s.t === 'circle') { var cx2 = (s.a[0] + s.a[2]) / 2, cy2 = (s.a[1] + s.a[3]) / 2; c.ellipse(cx2, cy2, Math.abs(s.a[2] - s.a[0]) / 2 || .1, Math.abs(s.a[3] - s.a[1]) / 2 || .1, 0, 0, 6.3); }
      else { var p = s.p; c.moveTo(p[0], p[1]); if (p.length === 2) c.lineTo(p[0] + .01, p[1]); for (var i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); }
      c.stroke(); c.restore();
    }
    function draw() {
      if (!ctx) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.setTransform(dpr * view.z, 0, 0, dpr * view.z, -view.x * view.z * dpr, -view.y * view.z * dpr);
      var w = cv.width / dpr / view.z, hh = cv.height / dpr / view.z;
      drawBg(ctx, view.x, view.y, view.x + w, view.y + hh, view.z);
      strokes.forEach(function (s) { paint(ctx, s); });
      if (live) paint(ctx, live);
      drawSel();
      if (ecur) { ctx.save(); ctx.lineWidth = 1.5 / view.z; ctx.strokeStyle = dark ? 'rgba(220,228,224,.9)' : 'rgba(31,53,50,.8)'; ctx.fillStyle = dark ? 'rgba(220,228,224,.12)' : 'rgba(31,53,50,.08)'; ctx.beginPath(); ctx.arc(ecur[0], ecur[1], erRad(), 0, 6.3); ctx.fill(); ctx.stroke(); ctx.restore(); }
      el.querySelector('#dz').textContent = Math.round(view.z * 100) + ' %';
    }
    /* finger/stylus position -> page position. k corrects any difference between screen pixels and canvas pixels,
       so the line is always drawn exactly under the tip of the stylus. */
    /* While a line is being drawn, the finished drawing is kept as a picture and only the new line is redrawn:
       much faster with big drawings, so the line stays under the stylus. */
    var cache = null, rafOn = false;
    function startCache() {
      draw();
      cache = document.createElement('canvas'); cache.width = cv.width; cache.height = cv.height;
      cache.getContext('2d').drawImage(cv, 0, 0);
    }
    function frame() {
      rafOn = false;
      if (!live || !cache) { draw(); return; }
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(cache, 0, 0);
      ctx.setTransform(dpr * view.z, 0, 0, dpr * view.z, -view.x * view.z * dpr, -view.y * view.z * dpr);
      paint(ctx, live);
    }
    function later2() { if (!rafOn) { rafOn = true; requestAnimationFrame(frame); } }
    function world(e) { var r = cv.getBoundingClientRect(), kx = (cv.clientWidth || r.width) / r.width, ky = (cv.clientHeight || r.height) / r.height; return [view.x + (e.clientX - r.left) * kx / view.z, view.y + (e.clientY - r.top) * ky / view.z]; }
    function snap() { undo.push(JSON.stringify(strokes)); if (undo.length > 60) undo.shift(); redo = []; }
    function save() { clearTimeout(timer); timer = null; n.title = el.querySelector('#dr-title').value.trim(); DB.put('notes', { id: n.id, strokes: strokes, view: view, title: n.title, bg: n.bg, text: '' }); }
    function later() { clearTimeout(timer); timer = setTimeout(save, 700); }
    function hit(s, x, y, rad) {
      var near = function (ax, ay, bx, by) { var dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)) : 0; var px = ax + t * dx - x, py = ay + t * dy - y; return px * px + py * py <= rad * rad; };
      if (s.t === 'text') return x >= s.x - rad && y >= s.y - rad && x <= s.x + s.s * 0.6 * String(s.text).length + rad && y <= s.y + s.s * 1.3 + rad;
      if (s.a && (s.t === 'tri' || s.t === 'circle')) { var pp = polyOf(s); for (var j = 0; j + 3 < pp.length; j += 2) if (near(pp[j], pp[j + 1], pp[j + 2], pp[j + 3])) return true; return false; }
      if (s.a) { var a = s.a; if (s.t === 'line') return near(a[0], a[1], a[2], a[3]); return near(a[0], a[1], a[2], a[1]) || near(a[2], a[1], a[2], a[3]) || near(a[2], a[3], a[0], a[3]) || near(a[0], a[3], a[0], a[1]); }
      for (var i = 0; i + 3 < s.p.length; i += 2) if (near(s.p[i], s.p[i + 1], s.p[i + 2], s.p[i + 3])) return true;
      return s.p.length === 2 && near(s.p[0], s.p[1], s.p[0], s.p[1]);
    }
    /* ---- 2.0.2: triangle, shapes as points, lasso selection ---- */
    function triPts(a) { return [(a[0] + a[2]) / 2, Math.min(a[1], a[3]), Math.max(a[0], a[2]), Math.max(a[1], a[3]), Math.min(a[0], a[2]), Math.max(a[1], a[3])]; }
    /** the outline of a shape as a list of points (closed shapes end where they start) */
    function polyOf(s) {
      var a = s.a;
      if (s.t === 'line') return [a[0], a[1], a[2], a[3]];
      if (s.t === 'rect') return [a[0], a[1], a[2], a[1], a[2], a[3], a[0], a[3], a[0], a[1]];
      if (s.t === 'tri') { var t = triPts(a); return t.concat([t[0], t[1]]); }
      var cx = (a[0] + a[2]) / 2, cy = (a[1] + a[3]) / 2, rx = Math.abs(a[2] - a[0]) / 2, ry = Math.abs(a[3] - a[1]) / 2, o = [];
      for (var i = 0; i <= 72; i++) o.push(cx + rx * Math.cos(i / 72 * 6.2832), cy + ry * Math.sin(i / 72 * 6.2832));
      return o;
    }
    function densify(p, step) {
      var o = [p[0], p[1]];
      for (var i = 2; i < p.length; i += 2) {
        var ax = p[i - 2], ay = p[i - 1], bx = p[i], by = p[i + 1], n2 = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / step));
        for (var k = 1; k <= n2; k++) o.push(Math.round((ax + (bx - ax) * k / n2) * 10) / 10, Math.round((ay + (by - ay) * k / n2) * 10) / 10);
      }
      return o;
    }
    function bounds(s) {
      if (s.t === 'text') { var ls = String(s.text).split('\n'); return [s.x, s.y, s.x + s.s * 0.62 * Math.max.apply(null, ls.map(function (l) { return l.length; })), s.y + s.s * 1.3 * ls.length]; }
      var p = s.a ? [s.a[0], s.a[1], s.a[2], s.a[3]] : s.p, b = [Infinity, Infinity, -Infinity, -Infinity];
      for (var i = 0; i < p.length; i += 2) { b[0] = Math.min(b[0], p[i]); b[1] = Math.min(b[1], p[i + 1]); b[2] = Math.max(b[2], p[i]); b[3] = Math.max(b[3], p[i + 1]); }
      var m = s.t === 'text' ? 0 : (s.t === 'hl' ? s.w * 5 : s.t === 'marker' ? s.w * 2.4 : s.w) / 2;
      return [b[0] - m, b[1] - m, b[2] + m, b[3] + m];
    }
    function inPoly(x, y, poly) {
      var inside = false;
      for (var i = 0, j = poly.length - 2; i < poly.length; j = i, i += 2) {
        var xi = poly[i], yi = poly[i + 1], xj = poly[j], yj = poly[j + 1];
        if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) inside = !inside;
      }
      return inside;
    }
    /** a stroke is caught by the lasso when its centre, or at least half of its points, is inside the loop */
    function caught(s, poly) {
      var b = bounds(s);
      if (inPoly((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, poly)) return true;
      var p = s.a ? polyOf(s) : s.p; if (!p) return false;
      var n2 = 0; for (var i = 0; i < p.length; i += 2) if (inPoly(p[i], p[i + 1], poly)) n2++;
      return n2 * 2 >= p.length / 2;
    }
    function moveStroke(s, dx, dy) {
      var o = clone(s);
      if (o.t === 'text') { o.x = Math.round((o.x + dx) * 10) / 10; o.y = Math.round((o.y + dy) * 10) / 10; }
      else if (o.a) { o.a = [o.a[0] + dx, o.a[1] + dy, o.a[2] + dx, o.a[3] + dy].map(function (v) { return Math.round(v * 10) / 10; }); }
      else o.p = o.p.map(function (v, i) { return Math.round((v + (i % 2 ? dy : dx)) * 10) / 10; });
      return o;
    }
    var sel = null, lasso = null, sdrag = null;
    function selBox() {
      if (!sel) return null;
      var b = [Infinity, Infinity, -Infinity, -Infinity];
      sel.forEach(function (i) { var q = bounds(strokes[i]); b = [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])]; });
      var pad = 8 / view.z; return [b[0] - pad, b[1] - pad, b[2] + pad, b[3] + pad];
    }
    function clearSel() { sel = null; lasso = null; sdrag = null; var bar = el && el.querySelector('#dsel'); if (bar) bar.classList.add('hidden'); }
    function drawSel() {
      var bar = el.querySelector('#dsel');
      ctx.save(); ctx.lineWidth = 1.5 / view.z; ctx.setLineDash([6 / view.z, 5 / view.z]); ctx.strokeStyle = dark ? 'rgba(169,201,187,.95)' : 'rgba(63,110,98,.95)';
      if (lasso && lasso.length > 2) { ctx.beginPath(); ctx.moveTo(lasso[0], lasso[1]); for (var i = 2; i < lasso.length; i += 2) ctx.lineTo(lasso[i], lasso[i + 1]); ctx.closePath(); ctx.fillStyle = dark ? 'rgba(169,201,187,.08)' : 'rgba(63,110,98,.06)'; ctx.fill(); ctx.stroke(); }
      var b = selBox();
      if (b) { ctx.strokeRect(b[0], b[1], b[2] - b[0], b[3] - b[1]); }
      ctx.restore();
      if (!b || sdrag) { bar.classList.add('hidden'); return; }
      var kx = cv.clientWidth || 1, top = (b[1] - view.y) * view.z - 54, left = ((b[0] + b[2]) / 2 - view.x) * view.z;
      if (top < 6) top = (b[3] - view.y) * view.z + 8;
      bar.classList.remove('hidden');
      bar.style.left = Math.max(6, Math.min(kx - bar.offsetWidth - 6, left - bar.offsetWidth / 2)) + 'px';
      bar.style.top = Math.max(6, Math.min((cv.clientHeight || 400) - 50, top)) + 'px';
    }
    function selDown(w) {
      var b = selBox();
      if (b && w[0] >= b[0] && w[0] <= b[2] && w[1] >= b[1] && w[1] <= b[3]) {
        sdrag = { x: w[0], y: w[1], orig: sel.map(function (i) { return strokes[i]; }), moved: false };
        return;
      }
      sel = null; lasso = [w[0], w[1]]; draw();
    }
    function selMove(w) {
      if (sdrag) {
        var dx = w[0] - sdrag.x, dy = w[1] - sdrag.y;
        if (!sdrag.moved) { if (Math.hypot(dx, dy) * view.z < 3) return; snap(); sdrag.moved = true; }
        sel.forEach(function (i, k) { strokes[i] = moveStroke(sdrag.orig[k], dx, dy); });
        draw(); return;
      }
      if (lasso) { var lx = lasso[lasso.length - 2], ly = lasso[lasso.length - 1]; if (Math.hypot(w[0] - lx, w[1] - ly) * view.z >= 3) { lasso.push(w[0], w[1]); draw(); } }
    }
    function selUp() {
      if (sdrag) { var mv = sdrag.moved; sdrag = null; draw(); if (mv) later(); return; }
      if (lasso) {
        var poly = lasso; lasso = null;
        var found = [];
        if (poly.length >= 6) strokes.forEach(function (s, i) { if (caught(s, poly)) found.push(i); });
        sel = found.length ? found : null;
        if (poly.length >= 6 && !found.length) toast('Rien à sélectionner ici');
        draw();
      }
    }
    var pts = {}, live = null, pinch = null, panStart = null, erased = false, ecur = null, penSeen = false, penId = null;
    function erRad() { return Math.max(6, width * 2.2) / view.z; }
    /* With a stylus, fingers never draw: one finger moves the page, two fingers zoom. A palm resting
       on the screen while the stylus writes is ignored, so the page no longer jumps. */
    function onDown(e) {
      if (e.pointerType === 'pen') penSeen = true;
      var finger = penSeen && e.pointerType === 'touch';
      if (finger && penId !== null) return;
      try { cv.setPointerCapture(e.pointerId); } catch (er) { /* synthetic pointer */ }
      pts[e.pointerId] = [e.clientX, e.clientY];
      var ids = Object.keys(pts);
      if (ids.length === 2 && penId === null) {
        live = null; cache = null; panStart = null; ecur = null; lasso = null; if (sdrag) { sdrag.orig.forEach(function (o, k) { strokes[sel[k]] = o; }); sdrag = null; }
        var a = pts[ids[0]], b = pts[ids[1]];
        pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, z: view.z, mx: (a[0] + b[0]) / 2, my: (a[1] + b[1]) / 2, vx: view.x, vy: view.y };
        draw(); return;
      }
      if (ids.length > 1) return;
      var w = world(e);
      if (finger || tool === 'hand') { panStart = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y }; return; }
      if (e.pointerType === 'pen') penId = e.pointerId;
      if (tool === 'text') { addText(w, e); return; }
      if (tool === 'sel') { selDown(w); return; }
      if (tool === 'eraser') { erased = false; ecur = w; erase(w); draw(); return; }
      var r1 = function (v) { return Math.round(v * 10) / 10; };
      live = null; startCache();
      live = tool === 'shape' ? { t: shape, c: color, w: width, a: [r1(w[0]), r1(w[1]), r1(w[0]), r1(w[1])] } : { t: tool, c: color, w: width, p: [r1(w[0]), r1(w[1])] };
      frame();
    }
    /* The eraser removes only what is under it: a line is cut where the eraser passes.
       Shapes and texts are removed whole when touched. */
    function erase(w) {
      var rad = erRad(), r2 = rad * rad, changed = false, next = [];
      strokes.forEach(function (s) {
        if (!hit(s, w[0], w[1], rad)) { next.push(s); return; }
        changed = true;
        if (s.t === 'text') return;
        // 2.0.2: a straight line or a shape is turned into a line of points, so it is erased bit by bit too
        if (s.a) s = { t: 'pen', c: s.c, w: s.w, p: densify(polyOf(s), Math.max(1, rad / 3)) };
        var seg = [], p = s.p;
        var push = function () { if (seg.length >= 4 || (seg.length === 2 && p.length === 2)) next.push(Object.assign({}, s, { p: seg })); seg = []; };
        for (var i = 0; i < p.length; i += 2) {
          var dx = p[i] - w[0], dy = p[i + 1] - w[1];
          if (dx * dx + dy * dy <= r2) push(); else seg.push(p[i], p[i + 1]);
          // a long jump between two points crosses the eraser: cut there too
          if (i + 3 < p.length && seg.length) {
            var mx = (p[i] + p[i + 2]) / 2 - w[0], my = (p[i + 1] + p[i + 3]) / 2 - w[1];
            if (mx * mx + my * my <= r2) push();
          }
        }
        push();
      });
      if (changed) { if (!erased) { snap(); erased = true; } strokes = next; later(); }
    }
    function onMove(e) {
      if (!pts[e.pointerId]) {
        // stylus hovering with the eraser: show where it will erase
        if (tool === 'eraser' && e.pointerType === 'pen' && penId === null) { ecur = world(e); draw(); }
        return;
      }
      if (penId !== null && e.pointerId !== penId) return;
      pts[e.pointerId] = [e.clientX, e.clientY];
      var ids = Object.keys(pts);
      if (pinch && ids.length >= 2) {
        var a = pts[ids[0]], b = pts[ids[1]], r = cv.getBoundingClientRect();
        var z = Math.min(8, Math.max(.15, pinch.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d));
        var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        var wx = pinch.vx + (pinch.mx - r.left) / pinch.z, wy = pinch.vy + (pinch.my - r.top) / pinch.z;
        view.z = z; view.x = wx - (mx - r.left) / z; view.y = wy - (my - r.top) / z;
        draw(); return;
      }
      if (pinch) return;
      if (panStart) { view.x = panStart.vx - (e.clientX - panStart.x) / view.z; view.y = panStart.vy - (e.clientY - panStart.y) / view.z; draw(); return; }
      var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      if (!evs.length) evs = [e];
      if (tool === 'eraser') { evs.forEach(function (ev) { var w2 = world(ev); ecur = w2; erase(w2); }); draw(); return; }
      if (tool === 'sel') { selMove(world(e)); return; }
      if (!live) return;
      evs.forEach(function (ev) {
        var w = world(ev);
        if (live.a) { live.a[2] = Math.round(w[0] * 10) / 10; live.a[3] = Math.round(w[1] * 10) / 10; }
        else { var p = live.p, lx = p[p.length - 2], ly = p[p.length - 1]; if (Math.hypot(w[0] - lx, w[1] - ly) * view.z < 1) return; p.push(Math.round(w[0] * 10) / 10, Math.round(w[1] * 10) / 10); }
      });
      later2();
    }
    function onUp(e) {
      if (!pts[e.pointerId]) return;
      delete pts[e.pointerId];
      if (e.pointerId === penId) penId = null;
      if (pinch) { if (!Object.keys(pts).length) { pinch = null; later(); } return; }
      if (panStart) { if (!Object.keys(pts).length) { panStart = null; later(); } return; }
      if (tool === 'eraser') { ecur = e.pointerType === 'pen' ? ecur : null; draw(); return; }
      if (tool === 'sel') { selUp(); return; }
      if (live) { snap(); strokes.push(live); live = null; cache = null; draw(); later(); }
    }
    function addText(w, e) {
      var r = cv.getBoundingClientRect(), box = document.createElement('textarea');
      box.className = 'dtext'; box.rows = 1;
      // the text starts exactly where the stylus touched (5px = border + padding of the box)
      var kx = (cv.clientWidth || r.width) / r.width, ky = (cv.clientHeight || r.height) / r.height;
      box.style.left = ((e.clientX - r.left) * kx - 5) + 'px'; box.style.top = ((e.clientY - r.top) * ky - 3) + 'px'; box.style.color = color;
      box.style.fontSize = ((10 + width * 2) * view.z) + 'px';
      cv.parentNode.appendChild(box); setTimeout(function () { box.focus(); }, 30);
      var done = false;
      box.addEventListener('blur', function () {
        if (done) return; done = true;
        var t = box.value.trim(); box.remove();
        if (t) { snap(); strokes.push({ t: 'text', c: color, s: 10 + width * 2, x: Math.round(w[0]), y: Math.round(w[1]), text: t }); draw(); later(); }
      });
    }
    function exportPng(withBg) {
      if (!strokes.length) { toast('Le dessin est vide'); return; }
      var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      var grow = function (x, y, m) { x0 = Math.min(x0, x - m); y0 = Math.min(y0, y - m); x1 = Math.max(x1, x + m); y1 = Math.max(y1, y + m); };
      strokes.forEach(function (s) {
        var m = (s.t === 'hl' ? s.w * 5 : s.w * 2.4) / 2 + 2;
        if (s.t === 'text') grow(s.x, s.y, 0), grow(s.x + s.s * 0.62 * Math.max.apply(null, String(s.text).split('\n').map(function (l) { return l.length; })), s.y + s.s * 1.3 * String(s.text).split('\n').length, 0);
        else if (s.a) { grow(s.a[0], s.a[1], m); grow(s.a[2], s.a[3], m); }
        else for (var i = 0; i < s.p.length; i += 2) grow(s.p[i], s.p[i + 1], m);
      });
      x0 -= 30; y0 -= 30; x1 += 30; y1 += 30;
      var sc = Math.min(2, 4096 / Math.max(x1 - x0, y1 - y0));
      var c2 = document.createElement('canvas'); c2.width = Math.ceil((x1 - x0) * sc); c2.height = Math.ceil((y1 - y0) * sc);
      var g = c2.getContext('2d');
      g.fillStyle = bgColor(); g.fillRect(0, 0, c2.width, c2.height);
      g.setTransform(sc, 0, 0, sc, -x0 * sc, -y0 * sc);
      if (withBg) drawBg(g, x0, y0, x1, y1, sc);
      strokes.forEach(function (s) { paint(g, s); });
      var b64 = c2.toDataURL('image/png').split(',')[1], bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      saveFile(fileName(n.title || 'dessin') + '.png', bytes, 'image/png');
    }
    var orig = clone(n), snapD = JSON.stringify({ s: strokes, t: n.title || '', b: n.bg }), isNewD = !(n.strokes || []).length && (n.updatedAt || 0) - (n.createdAt || 0) < 3000;
    function askClose() {
      var t = el.querySelector('#dr-title').value.trim();
      if (JSON.stringify({ s: strokes, t: t, b: n.bg }) === snapD || (!strokes.length && !t)) { closeSheet(); return; }
      askSave(function () { closeSheet(); toast('Dessin enregistré'); }, function () {
        clearTimeout(timer); timer = null;
        if (isNewD) DB.remove('notes', n.id);
        else DB.put('notes', { id: n.id, strokes: orig.strokes || [], view: orig.view, title: orig.title || '', bg: orig.bg });
        n = null; closeSheet();
      });
    }
    el = openFull('draw-ed', html, function (el) {
      S.sheets[S.sheets.length - 1].ask = askClose;
      cv = el.querySelector('#dc');
      // low-latency canvas: the line follows the stylus tip more closely on Android
      try { ctx = cv.getContext('2d', { desynchronized: true }); } catch (er) { ctx = null; }
      if (!ctx) ctx = cv.getContext('2d');
      cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointermove', onMove);
      cv.addEventListener('pointerup', onUp); cv.addEventListener('pointercancel', onUp);
      cv.addEventListener('wheel', function (e) {
        e.preventDefault(); var r = cv.getBoundingClientRect(), wx = view.x + (e.clientX - r.left) / view.z, wy = view.y + (e.clientY - r.top) / view.z;
        view.z = Math.min(8, Math.max(.15, view.z * (e.deltaY < 0 ? 1.1 : 1 / 1.1))); view.x = wx - (e.clientX - r.left) / view.z; view.y = wy - (e.clientY - r.top) / view.z; draw(); later();
      }, { passive: false });
      el.querySelector('#dw').oninput = function () { width = +this.value; el.querySelector('#dwv').textContent = width; };
      // colour wheel: hue around, softness from the centre; lightness never below 55 % (no dark colours)
      var wh = el.querySelector('#dwc'), wg = wh.getContext('2d'), wl = el.querySelector('#dwl'), wsel = null;
      function hsl2hex(hh, ss, ll) { ss /= 100; ll /= 100; var k = function (n) { return (n + hh / 30) % 12; }, a = ss * Math.min(ll, 1 - ll); var f = function (n) { return Math.round(255 * (ll - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))))); }; return '#' + [f(0), f(8), f(4)].map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join(''); }
      function drawWheel() {
        var R = 170, L = +wl.value, img = wg.createImageData(340, 340);
        for (var y = 0; y < 340; y++) for (var x = 0; x < 340; x++) {
          var dx = x - R, dy = y - R, d = Math.sqrt(dx * dx + dy * dy), o = (y * 340 + x) * 4; if (d > R) continue;
          var hx = hsl2hex((Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360, d / R * 90, L);
          img.data[o] = parseInt(hx.substr(1, 2), 16); img.data[o + 1] = parseInt(hx.substr(3, 2), 16); img.data[o + 2] = parseInt(hx.substr(5, 2), 16); img.data[o + 3] = 255;
        }
        wg.putImageData(img, 0, 0);
        if (wsel) { wg.beginPath(); wg.arc(wsel[0], wsel[1], 9, 0, 6.3); wg.lineWidth = 3; wg.strokeStyle = '#1F3532'; wg.stroke(); }
      }
      function pickWheel(ev) {
        var r = wh.getBoundingClientRect(), x = (ev.clientX - r.left) * 340 / r.width, y = (ev.clientY - r.top) * 340 / r.height, dx = x - 170, dy = y - 170, d = Math.min(170, Math.sqrt(dx * dx + dy * dy));
        var ang = Math.atan2(dy, dx); wsel = [170 + Math.cos(ang) * d, 170 + Math.sin(ang) * d];
        color = hsl2hex((ang * 180 / Math.PI + 360) % 360, d / 170 * 90, +wl.value);
        var cw = el.querySelector('.cw'); el.querySelectorAll('#dpal .c').forEach(function (c) { c.classList.remove('on'); }); cw.classList.add('on');
        el.querySelector('#dwp').style.background = color; drawWheel();
      }
      wh.addEventListener('pointerdown', function (ev) { wh.setPointerCapture(ev.pointerId); pickWheel(ev); });
      wh.addEventListener('pointermove', function (ev) { if (ev.buttons || ev.pressure) pickWheel(ev); });
      wl.oninput = function () { if (wsel) { var dx = wsel[0] - 170, dy = wsel[1] - 170; color = hsl2hex((Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360, Math.sqrt(dx * dx + dy * dy) / 170 * 90, +wl.value); el.querySelector('#dwp').style.background = color; } drawWheel(); };
      el.querySelector('#dr-title').addEventListener('input', later);
      el.addEventListener('click', function (e) {
        e.stopPropagation();
        var b = e.target.closest('[data-na]'); if (!b) return;
        var a = b.getAttribute('data-na');
        if (a === 'close') askClose();
        else if (a === 'del') { if (!confirm(tr('Supprimer ce dessin ?'))) return; clearTimeout(timer); timer = null; DB.remove('notes', n.id); n = null; closeSheet(); toast('Dessin supprimé'); }
        else if (a === 'seldel') { if (!sel) return; snap(); var gone = sel.slice(); strokes = strokes.filter(function (x, i) { return gone.indexOf(i) < 0; }); clearSel(); draw(); later(); toast('Sélection supprimée'); }
        else if (a === 'seldup') { if (!sel) return; snap(); var off = 24 / view.z, start = strokes.length; sel.forEach(function (i) { strokes.push(moveStroke(strokes[i], off, off)); }); sel = sel.map(function (x, k) { return start + k; }); draw(); later(); }
        else if (a === 'undo') { clearSel(); if (!undo.length) return; redo.push(JSON.stringify(strokes)); strokes = JSON.parse(undo.pop()); draw(); later(); }
        else if (a === 'redo') { clearSel(); if (!redo.length) return; undo.push(JSON.stringify(strokes)); strokes = JSON.parse(redo.pop()); draw(); later(); }
        else if (a === 'col') { color = b.getAttribute('data-c'); el.querySelectorAll('#dpal .c').forEach(function (c) { c.classList.toggle('on', c === b); }); el.querySelector('#dwh').classList.add('hidden'); }
        else if (a === 'wheel') { var wv = el.querySelector('#dwh'); wv.classList.toggle('hidden'); if (!wv.classList.contains('hidden')) drawWheel(); }
        else if (a === 'tool') {
          var t = b.getAttribute('data-t');
          // 2.0.2: the shape button opens a small menu: line, square, circle, triangle
          if (t === 'shape') {
            popMenu(b, '', [['line', 'shapeline', 'Trait droit'], ['rect', 'shaperect', 'Carré'], ['circle', 'shapecircle', 'Rond'], ['tri', 'shapetri', 'Triangle']], function (k) {
              if (!SHAPE_IC[k]) return; shape = k; b.innerHTML = ic(SHAPE_IC[k]);
            });
          }
          if (t !== 'sel') { clearSel(); draw(); }
          tool = t;
          el.querySelectorAll('.tools button').forEach(function (x) { x.classList.toggle('on', x === b); });
          el.querySelector('#dpal').classList.toggle('hidden', t === 'hand' || t === 'sel');
          el.querySelector('#dpal .cs').classList.toggle('hidden', t === 'eraser');
          if (t !== 'eraser') { ecur = null; draw(); }
        }
        else if (a === 'bg') { var order = ['plain', 'dots', 'grid']; n.bg = order[(order.indexOf(n.bg || 'grid') + 1) % 3]; el.querySelector('#dbg span').textContent = tr(NBGS.filter(function (x) { return x[0] === n.bg; })[0][1]); draw(); later(); }
        else if (a === 'zoom') { view.z = 1; draw(); later(); }
        else if (a === 'png') {
          save();
          openSheet('<h2>' + tr('Exporter en image') + '</h2><div style="display:grid;gap:10px"><button class="btn primary block" data-e="bg">' + tr('Avec le fond') + '</button><button class="btn dark block" data-e="plain">' + tr('Fond uni (pour WhatsApp)') + '</button></div>', function (sh) {
            sh.onclick = function (ev) { var q = ev.target.closest('[data-e]'); if (!q) return; closeSheet(); exportPng(q.getAttribute('data-e') === 'bg'); };
          });
        }
      });
      requestAnimationFrame(resize);
      window.addEventListener('resize', resize);
    }, function () { window.removeEventListener('resize', resize); if (n) { save(); if (!strokes.length && !n.title && !n.link) DB.remove('notes', n.id); } if (S.tab === 'notes') render(); }, id);
  }


  /* ======================================================================
   * 1.6.0 — long press menus, pinned notes, templates, global search, trash, PDF viewer
   * ==================================================================== */
  /** A compact menu in a bubble, anchored to an element (same look as the item bubbles). */
  function popMenu(anchor, title, items, cb) {
    var html = (title ? '<h4>' + h(title) + '</h4>' : '') + '<div class="pm">' + items.map(function (it) {
      return '<button data-pa="' + it[0] + '" class="' + (it[3] || '') + '">' + ic(it[1]) + '<span>' + h(tr(it[2])) + '</span></button>';
    }).join('') + '</div>';
    var p = openPop(anchor, anchor, html, function (a) { closePop(); cb(a); });
    p.classList.add('pmenu');
    return p;
  }

  /* ---------- notes menu (floating pen button, or + on the Notes tab) ---------- */
  function notesMenu(anchor) {
    popMenu(anchor, tr('Notes'), [['text', 'file', 'Écrire une note'], ['draw', 'pen', 'Faire un dessin'], ['tpl', 'layers', 'Depuis un modèle'],
      ['pdf', 'book', 'Ouvrir un PDF'], ['xlsx', 'grid', 'Ouvrir un Excel'], ['list', 'note', tr('Mes notes') + ' (' + DB.all('notes').length + ')']], function (k) {
      if (k === 'list') setTab('notes');
      else if (k === 'tpl') templateMenu(anchor);
      else if (k === 'pdf') openPdf();
      else if (k === 'xlsx') openXlsx();
      else openNote(newNote(k, '', null).id);
    });
  }

  /* ---------- templates: 3 for everyday life, 2 for work ---------- */
  function ckl(list) { return list.map(function (t) { return '<div class="nck"><span class="nbox" contenteditable="false"></span>' + (h(t) || ZW) + '</div>'; }).join(''); }
  function hd(t) { return '<div><b>' + h(tr(t)) + '</b></div>'; }
  var TEMPLATES = [
    ['courses', 'cart', 'Liste de courses', function () { return ckl(['Riz', 'Huile', 'Légumes', 'Savon', '']); }],
    ['journal', 'book', 'Journal du jour', function () { return hd('Ce qui s’est bien passé') + '<div><br></div>' + hd('Ce que j’ai appris') + '<div><br></div>' + hd('Demain, je veux') + ckl(['']); }],
    ['semaine', 'target', 'Objectifs de la semaine', function () { return hd('Mes 3 objectifs') + ckl(['', '', '']) + '<div><br></div>' + hd('Pourquoi c’est important') + '<div><br></div>'; }],
    ['chantier', 'home', 'Visite de chantier', function () {
      return hd('Lieu') + '<div><br></div>' + hd('Présents') + '<div><br></div>' + hd('Avancement') + '<div><br></div>' + hd('Problèmes constatés') + '<div><br></div>' +
        hd('Actions à faire') + ckl(['', '']) + hd('Photos à prendre') + ckl(['']);
    }],
    ['reunion', 'users', 'Compte rendu de réunion', function () {
      return hd('Objet') + '<div><br></div>' + hd('Participants') + '<div><br></div>' + hd('Décisions') + '<div><br></div>' + hd('Actions (qui · quand)') + ckl(['', '']);
    }]
  ];
  function newFromTemplate(k) {
    var t = TEMPLATES.filter(function (x) { return x[0] === k; })[0]; if (!t) return;
    var n = newNote('text', tr(t[2]) + ' · ' + fr(today(), { day: 'numeric', month: 'short' }), null);
    DB.put('notes', { id: n.id, html: t[3](), text: tr(t[2]) });
    openNote(n.id);
  }
  function tplChips(attr) { return '<div class="tplrow"><span class="tpll">' + tr('Modèles') + '</span>' + TEMPLATES.map(function (t) { return '<button class="chip tplc" ' + attr + '="' + t[0] + '">' + ic(t[1]) + '<span>' + h(tr(t[2])) + '</span></button>'; }).join('') + '</div>'; }
  function templateMenu(anchor) {
    var items = TEMPLATES.map(function (t, i) { return [t[0], t[1], t[2], i === 3 ? 'sep' : '']; });
    var go = newFromTemplate;
    if (anchor && document.body.contains(anchor)) popMenu(anchor, tr('Modèles'), items, go);
    else miniMenu(tr('Modèles'), items, go);
  }

  /* ---------- long press: a small menu on tasks, routines and notes ---------- */
  var LP = null;
  function lpAttr(kind, id) { return ' data-lp="' + kind + '|' + h(id) + '"'; }
  document.addEventListener('pointerdown', function (e) {
    var el = e.target.closest('[data-lp]');
    if (!el || e.target.closest('.check, .arr, .toggle, .calarr, input, textarea')) { LP = null; return; }
    if (LP && LP.t) clearTimeout(LP.t);
    LP = { el: el, x: e.clientX, y: e.clientY, fired: false };
    LP.t = setTimeout(function () { if (!LP || LP.el !== el) return; LP.fired = true; if (N && N.vibrate) N.vibrate(25); longMenu(el); }, 520);
  }, true);
  document.addEventListener('pointermove', function (e) { if (LP && !LP.fired && Math.hypot(e.clientX - LP.x, e.clientY - LP.y) > 10) { clearTimeout(LP.t); LP = null; } }, true);
  ['pointerup', 'pointercancel'].forEach(function (t) { document.addEventListener(t, function () { if (LP && !LP.fired) { clearTimeout(LP.t); LP = null; } }, true); });
  // the click that ends a long press must not also open the item
  document.addEventListener('click', function (e) { if (LP && LP.fired) { e.stopPropagation(); e.preventDefault(); LP = null; } }, true);
  document.addEventListener('contextmenu', function (e) { if (e.target.closest('[data-lp]')) e.preventDefault(); }, true);

  function longMenu(el) {
    var p = el.getAttribute('data-lp').split('|'), kind = p[0], id = p.slice(1).join('|');
    if (kind === 'trash') {
      var q = id.split('|');
      miniMenu(tr('Supprimer définitivement ?'), [['del', 'trash', 'Supprimer définitivement', 'del'], ['no', 'x', 'Annuler']], function (k) {
        if (k === 'del') { DB.purge(q[0], q[1]); toast('Supprimé définitivement'); TRASH_DRAW(); }
      });
      return;
    }
    if (kind === 'task') {
      var t = DB.get('tasks', id); if (!t) return;
      popMenu(el, t.title, [['edit', 'edit', 'Modifier'], ['dup', 'layers', 'Dupliquer'], ['note', 'pen', 'Note'], ['del', 'trash', 'Supprimer', 'del']], function (a) {
        if (a === 'edit') openTask(id);
        else if (a === 'note') openItemNote('task', id, t.title);
        else if (a === 'dup') openTask(null, { title: t.title, date: addDays(t.date, 1), start: t.start, end: t.end, priority: t.priority, reminder: t.reminder, notes: t.notes || '',
          subtasks: (t.subtasks || []).map(function (s) { return Object.assign({}, s, { done: false }); }) });
        else if (a === 'del') { DB.remove('tasks', id); txOfTask(id).forEach(function (x) { DB.put('transactions', { id: x.id, taskId: null }); }); toast('Mis à la corbeille (7 jours)'); }
      });
    } else if (kind === 'routine') {
      var r = DB.get('routines', id); if (!r) return;
      popMenu(el, r.title, [['edit', 'edit', 'Modifier'], ['note', 'pen', 'Note'], ['del', 'trash', 'Supprimer', 'del']], function (a) {
        if (a === 'edit') openRoutine(id);
        else if (a === 'note') openItemNote('routine', id, r.title);
        else if (a === 'del') { DB.remove('routines', id); toast('Mis à la corbeille (7 jours)'); }
      });
    } else if (kind === 'folder') {
      var fo = DB.get('folders', id); if (!fo) return;
      popMenu(el, fo.name, [['edit', 'edit', 'Modifier'], ['del', 'trash', 'Supprimer', 'del']], function (a) {
        if (a === 'edit') editFolder(id, function () { render(); });
        else { DB.all('notes').forEach(function (n) { if (n.folderId === id) DB.put('notes', { id: n.id, folderId: null }); }); DB.remove('folders', id); toast('Dossier supprimé'); render(); }
      });
    } else if (kind === 'note') {
      var n = DB.get('notes', id); if (!n) return;
      popMenu(el, n.title || tr(n.kind === 'draw' ? 'Dessin sans titre' : 'Note sans titre'), [['open', n.kind === 'draw' ? 'pen' : 'file', 'Ouvrir'], ['pin', 'pin', n.pinned ? 'Désépingler' : 'Épingler'],
        ['folder', 'folder', 'Ranger dans un dossier'], ['proj', 'target', 'Lier à un projet'],
        ['dup', 'layers', 'Dupliquer'], ['del', 'trash', 'Supprimer', 'del']], function (a) {
        if (a === 'open') { if (el.closest('.ndrawer')) switchNote(id); else openNote(id); }
        else if (a === 'folder') fileNote(id);
        else if (a === 'proj') linkNoteProject(id);
        else if (a === 'pin') { DB.put('notes', { id: id, pinned: !n.pinned }); toast(n.pinned ? 'Note désépinglée' : 'Note épinglée'); refreshDrawers(); }
        else if (a === 'dup') { var c = clone(n); delete c.id; delete c.createdAt; c.title = (n.title || tr('Note')) + ' (' + tr('copie') + ')'; c.link = null; c.pinned = false; DB.put('notes', c); toast('Note dupliquée'); refreshDrawers(); }
        else if (a === 'del') { DB.remove('notes', id); toast('Mis à la corbeille (7 jours)'); refreshDrawers(); }
      });
    }
  }

  /* ---------- drawer (☰) inside the note editor: all notes, switch without closing ---------- */
  function drawerHtml(curId) {
    var list = sortedNotes('');
    return '<div class="dh"><b>' + tr('Mes notes') + '</b><button class="r" data-dr="x">' + ic('x') + '</button></div>' +
      (list.length ? list.map(function (n) {
        return '<div class="dr' + (n.id === curId ? ' on' : '') + '" data-dr="open" data-id="' + n.id + '"' + lpAttr('note', n.id) + '>' + ic(n.kind === 'draw' ? 'pen' : 'file') +
          '<span>' + h(n.title || tr(n.kind === 'draw' ? 'Dessin sans titre' : 'Note sans titre')) + '</span>' + (n.pinned ? ic('pin', 'pinic') : '') + '</div>';
      }).join('') : '<div class="small muted">' + tr('Aucune note pour l’instant.') + '</div>') +
      '<div class="small muted dhint">' + tr('Appui long : épingler, dupliquer, supprimer') + '</div>';
  }
  function refreshDrawers() {
    Array.prototype.forEach.call(document.querySelectorAll('.ndrawer'), function (d) { d.innerHTML = drawerHtml(d.getAttribute('data-cur')); });
    if (S.tab === 'notes' && $('#nlist')) $('#nlist').innerHTML = notesListHtml();
  }
  function switchNote(id) {
    // close the open editor (it saves itself), then open the chosen note in its place
    var top = S.sheets[S.sheets.length - 1], keep = top && top.sh._doc ? top.sh._doc.doc : null;
    STUDIO_KEEP = !!keep;
    if (top && top.sh.classList.contains('full')) closeSheet();
    STUDIO_KEEP = false;
    openNote(id);
    // the PDF / Excel stays open next to the newly chosen note (a drawing has no room for it)
    if (keep) { var nn = DB.get('notes', id); if (nn && nn.kind !== 'draw') attachDoc(keep); else if (keep.kind === 'pdf') { try { N.pdfClose(); } catch (er) { /* none */ } } }
  }
  function wireDrawer(el, curId) {
    var d = document.createElement('div');
    d.className = 'ndrawer hidden'; d.setAttribute('data-cur', curId || '');
    el.appendChild(d);
    d.addEventListener('click', function (e) {
      e.stopPropagation();
      var b = e.target.closest('[data-dr]'); if (!b) return;
      if (b.getAttribute('data-dr') === 'x') { d.classList.add('hidden'); if (d.classList.contains('pin')) { d.classList.remove('pin'); el.classList.remove('withlist'); var lg = el.querySelector('.lgrip'); if (lg) lg.remove(); } return; }
      var id = b.getAttribute('data-id'); d.classList.add('hidden');
      if (id !== curId) switchNote(id);
    });
    return function () {
      d.innerHTML = drawerHtml(curId);
      // in the 3-part screen the list is pinned on the left; ☰ shows or hides it
      if (el.classList.contains('studio') && isTablet()) {
        var on = !el.classList.contains('withlist'); el.classList.toggle('withlist', on); d.classList.toggle('pin', on); d.classList.toggle('hidden', !on);
        var lg = el.querySelector('.lgrip');
        if (on && !lg) { lg = document.createElement('div'); lg.className = 'lgrip'; lg.innerHTML = '<i></i>'; el.appendChild(lg); dragGrip(lg, function (ev) { LISTW = Math.max(160, Math.min(innerWidth * 0.45, ev.clientX)); applyStudio(el); }, function () { lset('tsiaro.listw', LISTW); }); }
        else if (!on && lg) lg.remove();
        window.dispatchEvent(new Event('resize'));
        return;
      }
      d.classList.toggle('hidden');
    };
  }

  function sortedNotes(q) {
    q = (q || '').toLowerCase().trim();
    return DB.all('notes').filter(function (n) {
      return !q || ((n.title || '') + ' ' + (n.text || '')).toLowerCase().indexOf(q) >= 0;
    }).sort(function (a, b) { return (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.updatedAt || 0) - (a.updatedAt || 0); });
  }

  /* ---------- global search ---------- */
  function openSearch() {
    var html = '<div class="srch big">' + ic('search') + '<input id="gs-q" placeholder="' + tr('Chercher partout : tâches, notes, argent') + '" autocomplete="off"></div><div id="gs-res" class="gs"></div>';
    openSheet(html, function (sh) {
      sh.classList.add('tall');
      var q = sh.querySelector('#gs-q'), res = sh.querySelector('#gs-res');
      var run = function () { res.innerHTML = searchHtml(q.value); };
      q.addEventListener('input', run); run();
      setTimeout(function () { q.focus(); }, 250);
      res.addEventListener('click', function (e) {
        var b = e.target.closest('[data-sr]'); if (!b) return;
        var p = b.getAttribute('data-sr').split('|'), k = p[0], id = p[1];
        closeSheet();
        if (k === 'task') { var t = DB.get('tasks', id); if (t) { S.date = t.date; S.scrolled = null; setTab('day'); } openTask(id); }
        else if (k === 'note') openNote(id);
        else if (k === 'tx') openTx(id);
        else if (k === 'routine') openRoutine(id);
      });
    });
  }
  function searchHtml(q) {
    q = (q || '').toLowerCase().trim();
    if (q.length < 2) return '<div class="small muted" style="padding:8px 4px">' + tr('Écris au moins 2 lettres.') + '</div>';
    var has = function (s) { return String(s || '').toLowerCase().indexOf(q) >= 0; };
    var row = function (k, id, icon, t, sub) { return '<div class="list-item" data-sr="' + k + '|' + id + '"><div class="badge">' + ic(icon) + '</div><div class="grow"><div class="t">' + h(t) + '</div><div class="small muted">' + h(sub) + '</div></div></div>'; };
    var sec = function (title, rows) { return rows.length ? '<div class="section-title"><h2>' + tr(title) + ' · ' + rows.length + '</h2></div><div class="card">' + rows.slice(0, 6).join('') + (rows.length > 6 ? '<div class="pmore">+ ' + (rows.length - 6) + ' ' + tr('autres') + '</div>' : '') + '</div>' : ''; };
    var tasks = DB.all('tasks').filter(function (t) { return has(t.title) || has(t.notes) || (t.subtasks || []).some(function (s) { return has(s.title || s.t); }); })
      .sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); })
      .map(function (t) { return row('task', t.id, 'checksq', t.title, cap(fr(t.date, { weekday: 'short', day: 'numeric', month: 'short' })) + (t.start ? ' · ' + t.start : '')); });
    var notes = sortedNotes(q).map(function (n) { return row('note', n.id, n.kind === 'draw' ? 'pen' : 'file', n.title || tr('Note sans titre'), oneLine(n.text, 60)); });
    var txs = DB.all('transactions').filter(function (t) { var c = catOf(t.cat); return has(t.label) || has(c.l) || has(accName(t.account)) || String(t.amount).indexOf(q.replace(/\s/g, '')) === 0; })
      .sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); })
      .map(function (t) { var c = catOf(t.cat); return row('tx', t.id, 'wallet', (t.label || c.l) + ' · ' + (t.type === 'in' ? '+' : '−') + fmtN(t.amount), cap(fr(t.date, { day: 'numeric', month: 'short' })) + ' · ' + c.l); });
    var rts = DB.all('routines').filter(function (r) { return has(r.title); }).map(function (r) { return row('routine', r.id, 'clock', r.title, '↻ ' + r.start); });
    var o = sec('Tâches', tasks) + sec('Notes', notes) + sec('Portefeuille', txs) + sec('Routines', rts);
    return o || '<div class="small muted" style="padding:8px 4px">' + tr('Rien trouvé.') + '</div>';
  }

  /* ---------- trash: everything deleted in the last 7 days can come back ---------- */
  var TRASH = [['tasks', 'checksq', 'Tâche'], ['transactions', 'wallet', 'Opération'], ['notes', 'file', 'Note'], ['routines', 'clock', 'Routine'], ['projects', 'target', 'Projet']];
  function trashItems() {
    var lim = Date.now() - 7 * 86400000, out = [];
    TRASH.forEach(function (c) {
      DB.deleted(c[0]).forEach(function (r) {
        if ((r.updatedAt || 0) < lim || r.purged) return;
        if (c[0] === 'notes' && !r.title && !r.text && !(r.strokes || []).length) return;
        if (c[0] === 'projects') { out.push({ c: c[0], id: r.id, icon: c[1], kind: c[2], t: r.name || tr('Sans titre'), at: r.updatedAt }); return; }
        var t = c[0] === 'transactions' ? (r.label || catOf(r.cat).l) + ' · ' + (r.type === 'in' ? '+' : '−') + fmtN(r.amount) : (r.title || tr('Sans titre'));
        out.push({ c: c[0], id: r.id, icon: c[1], kind: c[2], t: t, at: r.updatedAt });
      });
    });
    return out.sort(function (a, b) { return b.at - a.at; });
  }
  var TRASH_DRAW = function () {};
  function openTrash() {
    var draw = function (sh) {
      var list = trashItems();
      sh.querySelector('#tr-list').innerHTML = list.length ? list.map(function (x) {
        var left = Math.max(1, Math.ceil((x.at + 7 * 86400000 - Date.now()) / 86400000));
        return '<div class="list-item"' + lpAttr('trash', x.c + '|' + x.id) + '><div class="badge">' + ic(x.icon) + '</div><div class="grow"><div class="t">' + h(x.t) + '</div><div class="small muted">' + tr(x.kind) + ' · ' + tr('encore') + ' ' + left + ' ' + tr(left > 1 ? 'jours' : 'jour') + '</div></div>' +
          '<button class="btn primary sm" data-rs="' + x.c + '|' + x.id + '">' + tr('Restaurer') + '</button></div>';
      }).join('') : '<div class="empty">' + tr('La corbeille est vide.') + '</div>';
    };
    openSheet('<div class="trhead"><button class="tr-all" id="tr-all" aria-label="' + tr('Tout supprimer') + '">' + ic('trash') + '</button><h2>' + tr('Corbeille') + '</h2></div>' +
      '<div class="small muted" style="margin-bottom:10px">' + tr('Ce que tu supprimes reste ici 7 jours. Touche « Restaurer » pour le récupérer. Appui long : supprimer définitivement.') + '</div><div class="card" id="tr-list"></div>', function (sh) {
      draw(sh);
      TRASH_DRAW = function () { if (document.body.contains(sh)) draw(sh); };
      sh.querySelector('#tr-all').onclick = function () {
        var list = trashItems(); if (!list.length) { toast('La corbeille est vide.'); return; }
        miniMenu(tr('Tout supprimer définitivement ?') + ' (' + list.length + ')', [['all', 'trash', 'Tout supprimer', 'del'], ['no', 'x', 'Annuler']], function (k) {
          if (k !== 'all') return;
          list.forEach(function (x) { DB.purge(x.c, x.id); });
          toast('Corbeille vidée'); TRASH_DRAW();
        });
      };
      sh.addEventListener('click', function (e) {
        var b = e.target.closest('[data-rs]'); if (!b) return;
        var p = b.getAttribute('data-rs').split('|');
        DB.put(p[0], { id: p[1] });
        if (p[0] === 'transactions') adoptOrphans();
        toast('Restauré'); draw(sh);
      });
    });
  }

  /* ---------- PDF viewer (read and zoom only). Pages are drawn by Android itself. ---------- */
  var PDFCB = null;
  window.tsiaroPdf = function (info) { var cb = PDFCB; PDFCB = null; if (cb) cb(info); };
  function openPdf() {
    if (!N || !N.pdfPick) { toast('Le lecteur PDF marche dans l’app Android.'); return; }
    PDFCB = function (info) {
      if (!info) return;
      if (info.error) { toast('Impossible d’ouvrir ce PDF'); return; }
      showPdf(info);
    };
    N.pdfPick();
  }
  /* the page list + zoom of a PDF, inside any box that holds .pdfv > .pdfin, .pgn and .zl */
  function pdfPagesHtml(info) {
    return '<div class="pdfv"><div class="pdfin">' + info.sizes.map(function (s, i) {
      return '<div class="pg" data-i="' + i + '" style="aspect-ratio:' + s[0] + ' / ' + s[1] + '"><span>' + (i + 1) + '</span></div>';
    }).join('') + '</div></div><div class="pgn">1 / ' + info.pages + '</div>';
  }
  function mountPdf(root, info) {
    var pv = root.querySelector('.pdfv'), pin = root.querySelector('.pdfin'), queue = [], busy = false, z = 1;
    var W = function () { return Math.min(2200, Math.round(pv.clientWidth * (window.devicePixelRatio || 1) * 1.6)); };
    function pump() {
      if (busy || !queue.length) return; busy = true;
      var pg = queue.shift();
      setTimeout(function () {
        try { var src = N.pdfPage(+pg.getAttribute('data-i'), W()); if (src) pg.innerHTML = '<img src="' + src + '" alt="">'; } catch (er) { console.error(er); }
        busy = false; pump();
      }, 10);
    }
    function lazy() {
      var r = pv.getBoundingClientRect();
      Array.prototype.forEach.call(pin.children, function (pg) {
        var b = pg.getBoundingClientRect();
        if (b.bottom > r.top - r.height && b.top < r.bottom + r.height && !pg.querySelector('img') && queue.indexOf(pg) < 0) queue.push(pg);
        if (b.top <= r.top + r.height / 2 && b.bottom >= r.top + r.height / 2) root.querySelector('.pgn').textContent = (+pg.getAttribute('data-i') + 1) + ' / ' + info.pages;
      });
      pump();
    }
    function setZ(nz, cx, cy) {
      nz = Math.min(5, Math.max(0.3, nz));   // 2.0.2: down to 30 % to see whole pages in a small pane
      var r = pv.getBoundingClientRect(); cx = cx === undefined ? r.width / 2 : cx - r.left; cy = cy === undefined ? r.height / 2 : cy - r.top;
      var fx = (pv.scrollLeft + cx) / z, fy = (pv.scrollTop + cy) / z;
      z = nz; pin.style.width = (z * 100) + '%';
      pv.scrollLeft = fx * z - cx; pv.scrollTop = fy * z - cy;
      var zl = root.querySelector('.zl'); if (zl) zl.textContent = Math.round(z * 100) + ' %';
      lazy();
    }
    pv.addEventListener('scroll', lazy, { passive: true });
    var t0 = null;
    pv.addEventListener('touchstart', function (e) { if (e.touches.length === 2) { var a = e.touches[0], b = e.touches[1]; t0 = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), z: z }; } }, { passive: true });
    pv.addEventListener('touchmove', function (e) {
      if (t0 && e.touches.length === 2) { e.preventDefault(); var a = e.touches[0], b = e.touches[1]; setZ(t0.z * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / t0.d, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2); }
    }, { passive: false });
    pv.addEventListener('touchend', function (e) { if (e.touches.length < 2) t0 = null; });
    var lastTap = 0;
    pv.addEventListener('click', function (e) { var now = Date.now(); if (now - lastTap < 300) setZ(z > 1.4 ? 1 : 2.5, e.clientX, e.clientY); lastTap = now; });
    // pages are drawn again at the right width when the pane is resized
    var rw = 0;
    var onRs = function () { if (!document.body.contains(pv)) { window.removeEventListener('resize', onRs); return; } if (Math.abs(pv.clientWidth - rw) > 40) { rw = pv.clientWidth; Array.prototype.forEach.call(pin.children, function (pg) { if (pg.querySelector('img')) pg.innerHTML = '<span>' + (+pg.getAttribute('data-i') + 1) + '</span>'; }); queue = []; } lazy(); };
    window.addEventListener('resize', onRs);
    setTimeout(function () { rw = pv.clientWidth; lazy(); }, 60);
    return { zoom: function (k) { setZ(k === 'in' ? z * 1.25 : k === 'out' ? z / 1.25 : 1); }, refresh: onRs };
  }
  var PDF_KEEP = false;
  function showPdf(info) {
    var html = '<div class="ebar"><div class="ttl">' + h(info.name || 'PDF') + '</div>' +
      '<button class="r" data-na="tonote" aria-label="' + tr('Écrire une note à côté') + '">' + ic('note') + '</button>' +
      '<button class="r" data-na="zout">−</button><button class="r zl" data-na="z1">100 %</button><button class="r" data-na="zin">+</button><button class="r xb" data-na="close" aria-label="' + tr('Fermer') + '">' + ic('x') + '</button></div>' +
      pdfPagesHtml(info);
    openFull('pdf-ed', html, function (el) {
      var v = mountPdf(el, info);
      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-na]'); if (!b) return; e.stopPropagation();
        var a = b.getAttribute('data-na');
        if (a === 'close') closeSheet(); else if (a === 'zin') v.zoom('in'); else if (a === 'zout') v.zoom('out'); else if (a === 'z1') v.zoom('1');
        else if (a === 'tonote') { PDF_KEEP = true; closeSheet(); PDF_KEEP = false; var n = newNote('text', tr('Notes sur') + ' ' + (info.name || 'PDF').replace(/\.pdf$/i, ''), null); openNote(n.id); attachDoc({ kind: 'pdf', info: info }); }
      });
    }, function () { if (!PDF_KEEP) { try { N.pdfClose(); } catch (er) { /* nothing open */ } } });
  }

  /* ======================================================================
   * 1.6.3 — Excel viewer (read only) and the 3-part screen: notes list | document on top, note below
   * ==================================================================== */
  var XLSXCB = null;
  window.tsiaroXlsx = function (info) { var cb = XLSXCB; XLSXCB = null; if (cb) cb(info); };
  function pickXlsx(done) {
    if (!N || !N.xlsxPick) { toast('Le lecteur Excel marche dans l’app Android.'); return; }
    XLSXCB = function (info) {
      if (!info) return;
      if (info.error) { toast(info.error === 'big' ? 'Fichier Excel trop gros' : 'Impossible d’ouvrir ce fichier (.xlsx seulement)'); return; }
      var raw; try { raw = JSON.parse(N.xlsxGet() || '{}'); } catch (e) { raw = null; }
      var book = raw && raw.files ? parseXlsx(raw.name || info.name, raw.files) : null;
      if (!book || !book.sheets.length) { toast('Impossible d’ouvrir ce fichier (.xlsx seulement)'); return; }
      done(book);
    };
    N.xlsxPick();
  }
  function openXlsx() { pickXlsx(showXlsx); }
  function xmlDoc(s) { return s ? new DOMParser().parseFromString(s, 'application/xml') : null; }
  function byTag(node, tag) { return node ? Array.prototype.slice.call(node.getElementsByTagNameNS('*', tag)) : []; }
  function colIndex(ref) { var m = /^([A-Z]+)/.exec(ref || ''), n = 0; if (!m) return 0; for (var i = 0; i < m[1].length; i++) n = n * 26 + (m[1].charCodeAt(i) - 64); return n - 1; }
  function colName(i) { var s = ''; i++; while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }
  /** files: { 'xl/workbook.xml': '<xml…>', … } -> { name, sheets: [{ name, rows: [[{v, f}]], cols }] } */
  function parseXlsx(name, files) {
    var shared = byTag(xmlDoc(files['xl/sharedStrings.xml']), 'si').map(function (si) { return byTag(si, 't').map(function (t) { return t.textContent; }).join(''); });
    // which number formats are dates
    var dateXf = [], st = xmlDoc(files['xl/styles.xml']);
    if (st) {
      var custom = {}; byTag(st, 'numFmt').forEach(function (f) { custom[f.getAttribute('numFmtId')] = f.getAttribute('formatCode') || ''; });
      var cx = byTag(st, 'cellXfs')[0];
      byTag(cx, 'xf').forEach(function (xf, i) {
        var id = +xf.getAttribute('numFmtId'), code = custom[id] || '';
        dateXf[i] = (id >= 14 && id <= 22) || (/[dy]/i.test(code.replace(/"[^"]*"|\[[^\]]*\]/g, '')) && !/^[#0.,%\s]+$/.test(code));
      });
    }
    var wb = xmlDoc(files['xl/workbook.xml']), rels = {};
    byTag(xmlDoc(files['xl/_rels/workbook.xml.rels']), 'Relationship').forEach(function (r) { rels[r.getAttribute('Id')] = r.getAttribute('Target'); });
    var sheets = byTag(wb, 'sheet').map(function (sh, i) {
      var rid = sh.getAttribute('r:id') || sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
      var target = rels[rid] || ('worksheets/sheet' + (i + 1) + '.xml');
      target = target.replace(/^\/?xl\//, '').replace(/^\//, '');
      var doc = xmlDoc(files['xl/' + target]), rows = [], maxC = 0;
      byTag(doc, 'row').forEach(function (r) {
        var ri = (+r.getAttribute('r') || rows.length + 1) - 1; if (ri > 1999) return;
        var row = rows[ri] = [];
        byTag(r, 'c').forEach(function (c, k) {
          var ci = c.getAttribute('r') ? colIndex(c.getAttribute('r')) : k; if (ci > 79) return;
          var t = c.getAttribute('t'), vEl = byTag(c, 'v')[0], f = byTag(c, 'f').length > 0, v = vEl ? vEl.textContent : '';
          if (t === 's') v = shared[+v] || '';
          else if (t === 'inlineStr') v = byTag(c, 't').map(function (x) { return x.textContent; }).join('');
          else if (t === 'b') v = v === '1' ? 'VRAI' : 'FAUX';
          else if (t === 'e') v = v || '#ERR';
          else if (v !== '' && !isNaN(+v)) {
            var num = +v;
            if (dateXf[+c.getAttribute('s')] && num > 0 && num < 2958465) { var d = new Date(Math.round((num - 25569) * 86400000)); v = I18N.date(d, { day: '2-digit', month: '2-digit', year: 'numeric' }); }
            else v = Math.abs(num) >= 1000 || num % 1 ? num.toLocaleString(I18N.lang === 'en' ? 'en-US' : 'fr-FR', { maximumFractionDigits: 2 }) : String(num);
            row.num = row.num || {}; row.num[ci] = 1;
          }
          row[ci] = { v: v, f: f, n: t !== 's' && t !== 'inlineStr' && v !== '' && !isNaN(parseFloat(String(v).replace(/\s/g, '').replace(',', '.'))) };
          if (ci + 1 > maxC) maxC = ci + 1;
        });
      });
      return { name: sh.getAttribute('name') || ('Feuille ' + (i + 1)), rows: rows, cols: maxC };
    });
    return { name: name, sheets: sheets };
  }
  function xlsxTable(sheet) {
    var cols = Math.max(1, sheet.cols), n = Math.max(1, sheet.rows.length), o = '<table class="xt"><thead><tr><th class="xc"></th>';
    for (var c = 0; c < cols; c++) o += '<th>' + colName(c) + '</th>';
    o += '</tr></thead><tbody>';
    for (var r = 0; r < n; r++) {
      var row = sheet.rows[r] || [];
      o += '<tr><th class="xc">' + (r + 1) + '</th>';
      for (var k = 0; k < cols; k++) { var cell = row[k]; o += cell ? '<td class="' + (cell.n ? 'num' : '') + (cell.f ? ' fx' : '') + '">' + h(cell.v) + '</td>' : '<td></td>'; }
      o += '</tr>';
    }
    return o + '</tbody></table>' + (sheet.rows.length >= 2000 ? '<div class="small muted" style="padding:8px">' + tr('Seules les 2000 premières lignes sont affichées.') + '</div>' : '');
  }
  function xlsxViewHtml(book) {
    return '<div class="xv"><div class="xin">' + xlsxTable(book.sheets[0]) + '</div></div>' +
      (book.sheets.length > 1 ? '<div class="xtabs">' + book.sheets.map(function (s, i) { return '<button class="chip' + (i ? '' : ' on') + '" data-xs="' + i + '">' + h(s.name) + '</button>'; }).join('') + '</div>' : '');
  }
  function mountXlsx(root, book) {
    var z = 1, xin = root.querySelector('.xin');
    function setZ(nz) { z = Math.min(2.5, Math.max(0.5, nz)); xin.style.fontSize = (13 * z) + 'px'; var zl = root.querySelector('.zl'); if (zl) zl.textContent = Math.round(z * 100) + ' %'; }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-xs]'); if (!b) return; e.stopPropagation();
      xin.innerHTML = xlsxTable(book.sheets[+b.getAttribute('data-xs')]);
      Array.prototype.forEach.call(root.querySelectorAll('[data-xs]'), function (x) { x.classList.toggle('on', x === b); });
    });
    var t0 = null, xv = root.querySelector('.xv');
    xv.addEventListener('touchstart', function (e) { if (e.touches.length === 2) { var a = e.touches[0], b = e.touches[1]; t0 = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), z: z }; } }, { passive: true });
    xv.addEventListener('touchmove', function (e) { if (t0 && e.touches.length === 2) { e.preventDefault(); var a = e.touches[0], b = e.touches[1]; setZ(t0.z * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / t0.d); } }, { passive: false });
    xv.addEventListener('touchend', function (e) { if (e.touches.length < 2) t0 = null; });
    return { zoom: function (k) { setZ(k === 'in' ? z * 1.2 : k === 'out' ? z / 1.2 : 1); }, refresh: function () {} };
  }
  function showXlsx(book) {
    var html = '<div class="ebar"><div class="ttl">' + h(book.name || 'Excel') + '</div>' +
      '<button class="r" data-na="tonote" aria-label="' + tr('Écrire une note à côté') + '">' + ic('note') + '</button>' +
      '<button class="r" data-na="zout">−</button><button class="r zl" data-na="z1">100 %</button><button class="r" data-na="zin">+</button><button class="r xb" data-na="close" aria-label="' + tr('Fermer') + '">' + ic('x') + '</button></div>' +
      xlsxViewHtml(book);
    openFull('pdf-ed xls-ed', html, function (el) {
      var v = mountXlsx(el, book);
      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-na]'); if (!b) return; e.stopPropagation();
        var a = b.getAttribute('data-na');
        if (a === 'close') closeSheet(); else if (a === 'zin') v.zoom('in'); else if (a === 'zout') v.zoom('out'); else if (a === 'z1') v.zoom('1');
        else if (a === 'tonote') { closeSheet(); var n = newNote('text', tr('Notes sur') + ' ' + (book.name || 'Excel').replace(/\.xlsx$/i, ''), null); openNote(n.id); attachDoc({ kind: 'xlsx', book: book }); }
      });
    });
  }

  /* --- the 3-part screen: inside a text note, a PDF or Excel on top, the note below, the notes list on the left (tablet) --- */
  var STUDIO_KEEP = false;
  var DOCH = +lget('tsiaro.doch', 48), LISTW = +lget('tsiaro.listw', 260);
  function topNoteEditor() { var t = S.sheets[S.sheets.length - 1]; return t && t.sh.classList.contains('note-ed') ? t.sh : null; }
  function docMenu(el) {
    var has = el.classList.contains('studio');
    miniMenu(tr('Lire à côté de la note'), [['pdf', 'book', 'Un PDF'], ['xlsx', 'grid', 'Un fichier Excel']].concat(has ? [['off', 'x', 'Fermer le document', 'del']] : []), function (k) {
      if (k === 'off') { detachDoc(el); return; }
      if (k === 'xlsx') pickXlsx(function (book) { attachDoc({ kind: 'xlsx', book: book }, el); });
      else {
        if (!N || !N.pdfPick) { toast('Le lecteur PDF marche dans l’app Android.'); return; }
        PDFCB = function (info) { if (!info) return; if (info.error) { toast('Impossible d’ouvrir ce PDF'); return; } attachDoc({ kind: 'pdf', info: info }, el); };
        N.pdfPick();
      }
    });
  }
  function attachDoc(doc, el) {
    el = el || topNoteEditor(); if (!el) return;
    var wasStudio = el.classList.contains('studio'), old = el._doc;
    if (old && old.doc.kind === 'pdf' && doc.kind !== 'pdf') { try { N.pdfClose(); } catch (er) { /* none */ } }
    detachDoc(el, true);
    var name = doc.kind === 'pdf' ? (doc.info.name || 'PDF') : (doc.book.name || 'Excel');
    var box = document.createElement('div'); box.className = 'sdoc ' + doc.kind;
    box.innerHTML = '<div class="sbar">' + ic(doc.kind === 'pdf' ? 'book' : 'grid') + '<span class="sn">' + h(name) + '</span>' +
      '<button class="r" data-sd="out">−</button><button class="r zl" data-sd="1">100 %</button><button class="r" data-sd="in">+</button><button class="r" data-sd="x" aria-label="' + tr('Fermer le document') + '">' + ic('x') + '</button></div>' +
      '<div class="sview">' + (doc.kind === 'pdf' ? pdfPagesHtml(doc.info) : xlsxViewHtml(doc.book)) + '</div>';
    var grip = document.createElement('div'); grip.className = 'hgrip'; grip.innerHTML = '<i></i>';
    var bar = el.querySelector('.ebar');
    bar.parentNode.insertBefore(box, bar.nextSibling);
    box.parentNode.insertBefore(grip, box.nextSibling);
    el.classList.add('studio');
    if (!wasStudio) el._wasSplit = el.classList.contains('split-on');
    // tablet: the whole screen, with the notes list pinned on the left
    if (isTablet()) {
      setSplit(el, false); el.classList.add('withlist');
      var d = el.querySelector('.ndrawer'); if (d) { d.innerHTML = drawerHtml(d.getAttribute('data-cur')); d.classList.remove('hidden'); d.classList.add('pin'); }
      var lg = document.createElement('div'); lg.className = 'lgrip'; lg.innerHTML = '<i></i>'; el.appendChild(lg);
      dragGrip(lg, function (ev) { LISTW = Math.max(160, Math.min(innerWidth * 0.45, ev.clientX)); applyStudio(el); }, function () { lset('tsiaro.listw', LISTW); });
    }
    applyStudio(el);
    var v = doc.kind === 'pdf' ? mountPdf(box, doc.info) : mountXlsx(box, doc.book);
    el._doc = { doc: doc, view: v };
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sd]'); if (!b) return; e.stopPropagation();
      var a = b.getAttribute('data-sd');
      if (a === 'x') detachDoc(el); else v.zoom(a === 'in' ? 'in' : a === 'out' ? 'out' : '1');
    });
    dragGrip(grip, function (ev) { var r = el.getBoundingClientRect(), top = box.getBoundingClientRect().top; DOCH = Math.max(18, Math.min(80, (ev.clientY - top) / (r.bottom - top) * 100)); applyStudio(el); }, function () { lset('tsiaro.doch', Math.round(DOCH)); v.refresh(); });
  }
  function applyStudio(el) { el.style.setProperty('--dh', DOCH + '%'); el.style.setProperty('--lw', LISTW + 'px'); }
  function dragGrip(g, move, end) {
    g.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation(); try { g.setPointerCapture(e.pointerId); } catch (er) { /* synthetic */ }
      var up = function () { g.removeEventListener('pointermove', move); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up); end(); window.dispatchEvent(new Event('resize')); };
      g.addEventListener('pointermove', move); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
    });
  }
  function detachDoc(el, quiet) {
    if (!el || !el.classList.contains('studio')) return;
    var d0 = el._doc; el._doc = null;
    ['.sdoc', '.hgrip', '.lgrip'].forEach(function (q) { var x = el.querySelector(q); if (x) x.remove(); });
    el.classList.remove('studio', 'withlist');
    var d = el.querySelector('.ndrawer'); if (d) { d.classList.remove('pin'); d.classList.add('hidden'); }
    if (!quiet && d0 && d0.doc.kind === 'pdf') { try { N.pdfClose(); } catch (er) { /* none */ } }
    if (!quiet && isTablet()) setSplit(el, !!el._wasSplit);
  }

  /* ======================================================================
   * 1.6.1 — home screen: the 6 parts of the app as big squares, after the logo
   * ==================================================================== */
  function homeOn() { var hm = $('#home'); return hm && !hm.classList.contains('hidden'); }
  function hideHome() { var hm = $('#home'); if (hm) hm.classList.add('hidden'); }
  function showHome() {
    closePop(); closeAllSheets();
    var hm = $('#home'); if (!hm) return;
    var st = DB.settings(), t = today(), hr = new Date().getHours();
    var tasks = tasksOn(t), done = tasks.filter(function (x) { return x.done; }).length, m = sums(txOn(t));
    var rts = routinesOn(t).length, nn = DB.all('notes').length;
    var svg = function (tab) { var b = document.querySelector('#tabs button[data-tab="' + tab + '"] svg'); return b ? b.outerHTML : ''; };
    var sq = function (tab, label, info) { return '<button class="hsq" data-home="' + tab + '">' + svg(tab) + '<b>' + tr(label) + '</b><span>' + info + '</span></button>'; };
    hm.innerHTML = '<div class="hwrap"><div class="hhead"><div class="logo"></div><div><div class="hhello">' + h(tr(hr < 12 ? 'Bonjour' : hr < 18 ? 'Bon après-midi' : 'Bonsoir') + (st.name ? ' ' + st.name : '')) + '</div>' +
      '<div class="small muted">' + cap(fr(t, { weekday: 'long', day: 'numeric', month: 'long' })) + '</div></div>' +
      '<div class="hacts"><button class="icon-btn syncbtn' + (SY.busy ? ' spin' : '') + '" data-hact="sync" aria-label="Synchroniser">' + ic('sync') + '</button>' +
      '<button class="icon-btn" data-hact="settings" aria-label="Réglages">' + ((document.querySelector('header [data-action="settings"] svg') || {}).outerHTML || ic('gear')) + '</button></div></div><div class="hgrid">' +
      sq('day', 'Agenda', (tasks.length ? done + '/' + tasks.length + ' ' + tr('tâches') : tr('Rien de prévu')) + (rts ? ' · ' + rts + ' ' + tr('routines') : '')) +
      sq('money', 'Portefeuille', m.out ? '−' + fmtN(m.out) + ' ' + tr('aujourd’hui') : signedMoney(totalBalance())) +
      sq('focus', 'Focus', 'Pomodoro') +
      sq('notes', 'Notes', nn + ' ' + tr(nn > 1 ? 'notes' : 'note')) +
      '</div></div>';
    hm.classList.remove('hidden');
    hm.onclick = function (e) {
      var ha = e.target.closest('[data-hact]');
      if (ha) {
        if (ha.getAttribute('data-hact') === 'settings') { hideHome(); openSettings(); }
        else syncButton();
        return;
      }
      var b = e.target.closest('[data-home]'); if (!b) return;
      hideHome(); var tab = b.getAttribute('data-home');
      if (tab === 'day') { S.date = today(); S.scrolled = null; }
      setTab(tab);
    };
  }

  /* ======================================================================
   * 1.6.2 — projects for Pomodoro, app lock
   * ==================================================================== */
  var PJ_COLORS = ['#A9C9BB', '#F6E7A6', '#F3C9D6', '#C9DDF2', '#E0A090', '#D7C4EC'];
  function fmtMin(m) { return m >= 60 ? Math.floor(m / 60) + ' h ' + pad(m % 60) : m + ' min'; }
  function projectMinutes(pid, from) { return DB.all('focus').filter(function (f) { return f.taskId === 'p:' + pid && (!from || f.date >= from); }).reduce(function (a, f) { return a + (+f.minutes || 0); }, 0); }
  function openProject(id, onSaved) {
    var pj = id ? DB.get('projects', id) : { name: '', note: '', color: PJ_COLORS[0] };
    if (!pj) return;
    var col = pj.color || PJ_COLORS[0];
    var html = '<h2>' + tr(id ? 'Modifier le projet' : 'Nouveau projet') + '</h2>' +
      '<div class="field"><label>' + tr('Nom du projet') + '</label><input class="input" id="pj-name" maxlength="60" placeholder="' + tr('Ex. Mémoire, Site web DECIMAL') + '" value="' + h(pj.name || '') + '"></div>' +
      '<div class="field"><label>' + tr('Couleur') + '</label><div class="row pjcols">' + PJ_COLORS.map(function (c) { return '<button class="pjc' + (c === col ? ' on' : '') + '" data-c="' + c + '" style="background:' + c + '"></button>'; }).join('') + '</div></div>' +
      '<div class="field"><label>' + tr('Notes du projet') + '</label><textarea class="input" id="pj-note" rows="6" placeholder="' + tr('Objectif, étapes, idées…') + '">' + h(pj.note || '') + '</textarea></div>' +
      (id ? '<div class="small muted" style="margin-bottom:10px">' + tr('Temps de focus') + ' : ' + fmtMin(projectMinutes(id, '')) + '</div>' : '') +
      '<div class="actions">' + (id ? '<button class="btn dark" id="pj-del">' + ic('trash') + ' ' + tr('Supprimer') + '</button>' : '') + '<button class="btn primary" id="pj-save">' + tr('Enregistrer') + '</button></div>';
    openSheet(html, function (sh) {
      sh.querySelector('.pjcols').onclick = function (e) { var b = e.target.closest('[data-c]'); if (!b) return; col = b.getAttribute('data-c'); sh.querySelectorAll('.pjc').forEach(function (x) { x.classList.toggle('on', x === b); }); };
      sh.querySelector('#pj-save').onclick = function () {
        var name = sh.querySelector('#pj-name').value.trim(); if (!name) { toast('Donne un nom au projet'); return; }
        var r = DB.put('projects', { id: id || undefined, name: name, note: sh.querySelector('#pj-note').value, color: col });
        closeSheet(); toast('Projet enregistré'); if (onSaved) onSaved(r);
      };
      if (id) sh.querySelector('#pj-del').onclick = function () {
        DB.remove('projects', id); var t = timer(); if (t.taskId === 'p:' + id) { t.taskId = ''; lset(TKEY, t); }
        closeSheet(); toast('Mis à la corbeille (7 jours)'); render();
      };
      if (!id) setTimeout(function () { sh.querySelector('#pj-name').focus(); }, 250);
    });
  }
  function manageProjects() {
    var list = DB.all('projects').sort(function (a, b) { return (a.name || '').localeCompare(b.name || ''); });
    openSheet('<h2>' + tr('Mes projets') + '</h2><div class="card">' + list.map(function (pj) {
      return '<div class="list-item" data-pj="' + pj.id + '"><i class="pjdot" style="background:' + (pj.color || PJ_COLORS[0]) + '"></i><div class="grow"><div class="t">' + h(pj.name) + '</div><div class="small muted">' + fmtMin(projectMinutes(pj.id, '')) + (pj.note ? ' · ' + h(oneLine(pj.note, 50)) : '') + '</div></div>' + ic('edit') + '</div>';
    }).join('') + '</div><button class="btn primary block" id="pj-new">+ ' + tr('Ajouter un projet') + '</button>', function (sh) {
      sh.onclick = function (e) {
        if (e.target.closest('#pj-new')) { closeSheet(); openProject(null, function () { render(); }); return; }
        var r = e.target.closest('[data-pj]'); if (!r) return; closeSheet(); openProject(r.getAttribute('data-pj'), function () { render(); });
      };
    });
  }

  /* ---------- 1.6.2 app lock, mixed:
   * - the phone has a PIN / pattern / fingerprint: Android asks for it (native side, nothing to recover);
   * - otherwise: a Tsiaro pattern + a 6-character backup code shown once. Only salted hashes are kept, on this phone only. */
  function sha256(str) {
    var K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var bytes = unescape(encodeURIComponent(str)), l = bytes.length, words = [], i, j;
    for (i = 0; i < l; i++) words[i >> 2] |= bytes.charCodeAt(i) << (24 - (i % 4) * 8);
    words[l >> 2] |= 0x80 << (24 - (l % 4) * 8);
    var n = ((l + 8) >> 6) + 1; words[n * 16 - 1] = l * 8;
    function rr(x, c) { return (x >>> c) | (x << (32 - c)); }
    for (i = 0; i < n * 16; i += 16) {
      var w = [], a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], hh = H[7];
      for (j = 0; j < 64; j++) {
        if (j < 16) w[j] = words[i + j] | 0;
        else { var s0 = rr(w[j - 15], 7) ^ rr(w[j - 15], 18) ^ (w[j - 15] >>> 3), s1 = rr(w[j - 2], 17) ^ rr(w[j - 2], 19) ^ (w[j - 2] >>> 10); w[j] = (w[j - 16] + s0 + w[j - 7] + s1) | 0; }
        var t1 = (hh + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & f) ^ (~e & g)) + K[j] + w[j]) | 0;
        var t2 = ((rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0; H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + hh) | 0;
    }
    return H.map(function (x) { return ('00000000' + (x >>> 0).toString(16)).slice(-8); }).join('');
  }
  var LKEY = 'tsiaro.lock', LOCK_ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  function lockData() { return lget(LKEY, null); }
  function patOn() { var d = lockData(); return !!(d && d.pat && DB.settings().lock); }
  function rnd(n, alpha) { var o = '', a = new Uint32Array(n); (window.crypto || window.msCrypto).getRandomValues(a); for (var i = 0; i < n; i++) o += alpha[a[i] % alpha.length]; return o; }
  function normCode(c) { return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function fmtCode(c) { return c.slice(0, 3) + '-' + c.slice(3); }

  // a 3x3 pattern pad; cb(seq) when the finger is lifted
  function patPad(box, cb) {
    var P = [50, 130, 210], dots = [], seq = [], drawing = false, svg;
    box.innerHTML = '<svg class="patsvg" viewBox="0 0 260 260"><polyline class="pl" points=""/><polyline class="pll" points=""/>' +
      [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return '<circle class="pd" data-i="' + i + '" cx="' + P[i % 3] + '" cy="' + P[Math.floor(i / 3)] + '" r="11"/>'; }).join('') + '</svg>';
    svg = box.querySelector('svg'); dots = svg.querySelectorAll('.pd');
    function pt(e) { var r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * 260 / r.width, (e.clientY - r.top) * 260 / r.height]; }
    function hit(p) { for (var i = 0; i < 9; i++) if (Math.hypot(p[0] - P[i % 3], p[1] - P[Math.floor(i / 3)]) < 34) return i; return -1; }
    function pts() { return seq.map(function (i) { return P[i % 3] + ',' + P[Math.floor(i / 3)]; }).join(' '); }
    function add(i) {
      if (i < 0 || seq.indexOf(i) >= 0) return;
      var last = seq[seq.length - 1];
      if (last != null) { var mid = (last + i) / 2; if ((last + i) % 2 === 0 && Math.abs((last % 3) - (i % 3)) !== 1 && Math.abs(Math.floor(last / 3) - Math.floor(i / 3)) !== 1 && seq.indexOf(mid) < 0) seq.push(mid); }
      seq.push(i); dots[i].classList.add('on'); if (seq.length && dots[seq[seq.length - 2]]) dots[seq[seq.length - 2]].classList.add('on');
      svg.querySelector('.pl').setAttribute('points', pts()); if (N && N.vibrate) N.vibrate(12);
    }
    svg.addEventListener('pointerdown', function (e) { e.preventDefault(); try { svg.setPointerCapture(e.pointerId); } catch (x) {} drawing = true; reset(); add(hit(pt(e))); });
    svg.addEventListener('pointermove', function (e) {
      if (!drawing) return; var p = pt(e); add(hit(p));
      svg.querySelector('.pll').setAttribute('points', seq.length ? P[seq[seq.length - 1] % 3] + ',' + P[Math.floor(seq[seq.length - 1] / 3)] + ' ' + p[0] + ',' + p[1] : '');
    });
    function end() { if (!drawing) return; drawing = false; svg.querySelector('.pll').setAttribute('points', ''); if (seq.length) cb(seq.join('-')); }
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
    function reset() { seq = []; svg.querySelector('.pl').setAttribute('points', ''); svg.classList.remove('bad'); Array.prototype.forEach.call(dots, function (d) { d.classList.remove('on'); }); }
    return { reset: reset, bad: function () { svg.classList.add('bad'); setTimeout(reset, 700); } };
  }

  function lockLayer(html) {
    var old = document.getElementById('lockscr'); if (old) old.remove();
    var el = document.createElement('div'); el.id = 'lockscr'; el.innerHTML = '<div class="lkin">' + html + '</div>';
    document.body.appendChild(el); return el;
  }
  function closeLock() { var el = document.getElementById('lockscr'); if (el) el.remove(); }
  function lockShown() { return !!document.getElementById('lockscr'); }

  // the lock screen itself
  function showLock() {
    if (!patOn() || lockShown()) return;
    var d = lockData();
    var el = lockLayer('<div class="sl"></div><h2>' + tr('Tsiaro est verrouillé') + '</h2><div class="lkmsg">' + tr('Dessine ton schéma') + '</div><div class="patbox"></div>' +
      '<button class="link lkforgot">' + tr('Schéma oublié ? Utiliser le code de secours') + '</button>');
    el.classList.add('locked');
    var msg = el.querySelector('.lkmsg');
    var pad = patPad(el.querySelector('.patbox'), function (seq) {
      var w = lockData() || d;
      if (w.until && Date.now() < w.until) { msg.textContent = tr('Trop d’essais. Réessaie dans 30 secondes.'); pad.bad(); return; }
      if (seq.split('-').length >= 4 && sha256(w.salt + '|p|' + seq) === w.pat) { w.fails = 0; w.until = 0; lset(LKEY, w); closeLock(); return; }
      w.fails = (w.fails || 0) + 1; if (w.fails >= 5) { w.fails = 0; w.until = Date.now() + 30000; }
      lset(LKEY, w); msg.textContent = tr(w.until && Date.now() < w.until ? 'Trop d’essais. Réessaie dans 30 secondes.' : 'Schéma incorrect'); pad.bad();
    });
    el.querySelector('.lkforgot').onclick = function () { askBackupCode(); };
  }
  function askBackupCode() {
    var el = lockLayer('<div class="sl"></div><h2>' + tr('Code de secours') + '</h2><div class="lkmsg">' + tr('Écris le code de 6 caractères que tu as noté.') + '</div>' +
      '<input class="input lkcode" maxlength="7" autocomplete="off" autocapitalize="characters" placeholder="ABC-123">' +
      '<button class="btn primary block lkok">' + tr('Valider') + '</button><button class="link lkback">' + tr('Retour au schéma') + '</button>');
    el.classList.add('locked');
    var inp = el.querySelector('.lkcode'), msg = el.querySelector('.lkmsg');
    el.querySelector('.lkback').onclick = function () { closeLock(); showLock(); };
    el.querySelector('.lkok').onclick = function () {
      var w = lockData();
      if (w.until && Date.now() < w.until) { msg.textContent = tr('Trop d’essais. Réessaie dans 30 secondes.'); return; }
      if (sha256(w.salt + '|c|' + normCode(inp.value)) === w.code) {
        w.fails = 0; w.until = 0; lset(LKEY, w);
        setupPattern(true, function () { toast('Nouveau schéma enregistré'); });
        return;
      }
      w.fails = (w.fails || 0) + 1; if (w.fails >= 5) { w.fails = 0; w.until = Date.now() + 30000; }
      lset(LKEY, w); msg.textContent = tr('Code incorrect'); inp.value = '';
    };
  }
  // draw a new pattern twice; keepCode = after a forgotten pattern (the backup code stays the same)
  function setupPattern(keepCode, done) {
    var first = null;
    var el = lockLayer('<div class="sl"></div><h2>' + tr(keepCode ? 'Nouveau schéma' : 'Crée ton schéma') + '</h2><div class="lkmsg">' + tr('Relie au moins 4 points') + '</div><div class="patbox"></div>' +
      (keepCode ? '' : '<button class="link lkcancel">' + tr('Annuler') + '</button>'));
    if (keepCode) el.classList.add('locked');
    var msg = el.querySelector('.lkmsg');
    if (!keepCode) el.querySelector('.lkcancel').onclick = closeLock;
    var pad = patPad(el.querySelector('.patbox'), function (seq) {
      if (seq.split('-').length < 4) { msg.textContent = tr('Relie au moins 4 points'); pad.bad(); return; }
      if (!first) { first = seq; msg.textContent = tr('Dessine-le encore pour confirmer'); setTimeout(pad.reset, 300); return; }
      if (seq !== first) { first = null; msg.textContent = tr('Pas pareil. Recommence.'); pad.bad(); return; }
      var w = lockData() || {};
      if (keepCode && w.code) { w.pat = sha256(w.salt + '|p|' + seq); lset(LKEY, w); closeLock(); if (done) done(); return; }
      var salt = rnd(16, LOCK_ALPHA + 'abcdefghjkmnpqrstuvwxyz'), code = rnd(6, LOCK_ALPHA);
      lset(LKEY, { salt: salt, pat: sha256(salt + '|p|' + seq), code: sha256(salt + '|c|' + code), fails: 0, until: 0 });
      var e2 = lockLayer('<div class="sl"></div><h2>' + tr('Ton code de secours') + '</h2><div class="lkcodebig" data-notr>' + fmtCode(code) + '</div>' +
        '<div class="lkmsg">' + tr('Note-le sur papier et garde-le. Si tu oublies ton schéma, ce code te permet d’en créer un nouveau. Il ne sera plus jamais affiché.') + '</div>' +
        '<button class="btn primary block lkdone">' + tr('J’ai noté mon code') + '</button>');
      e2.querySelector('.lkdone').onclick = function () { closeLock(); if (done) done(); };
    });
  }
  var LOCK_PAUSED = 0;
  window.tsiaroPause = function () { LOCK_PAUSED = Date.now(); DB.flush(); syncMaybe('leave'); };
  window.tsiaroPickDone = function () { LOCK_PAUSED = 0; };
  function lockOnResume() { if (patOn() && LOCK_PAUSED && Date.now() - LOCK_PAUSED > 60000) showLock(); LOCK_PAUSED = 0; }
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (!LOCK_PAUSED) LOCK_PAUSED = Date.now(); } else lockOnResume(); });

  function toggleLock(btn) {
    var st = DB.settings();
    if (st.lock) {
      miniMenu(tr('Retirer le verrouillage ?'), [['off', 'unlock', 'Retirer le verrouillage', 'del'], ['no', 'x', 'Annuler']], function (k) {
        if (k !== 'off') return;
        if (N && N.setLock) N.setLock(false);
        localStorage.removeItem(LKEY); DB.setSettings({ lock: false, lockMode: '' }); pushMoneySummary();
        toast('Verrouillage retiré'); refreshLockCard();
      });
      return;
    }
    var r = (N && N.setLock) ? N.setLock(true) : 'nosecure';
    if (r === 'ok') { DB.setSettings({ lock: true, lockMode: 'phone' }); pushMoneySummary(); toast('Tsiaro est verrouillé'); refreshLockCard(); return; }
    // no lock on the phone: Tsiaro pattern + backup code
    setupPattern(false, function () { DB.setSettings({ lock: true, lockMode: 'pattern' }); pushMoneySummary(); toast('Tsiaro est verrouillé'); refreshLockCard(); });
  }
  function lockCardHtml() {
    var st = DB.settings(), mode = st.lock ? (st.lockMode || 'phone') : '';
    return '<div class="row" style="gap:12px"><div class="grow"><b>' + tr('Verrouiller Tsiaro') + '</b>' +
      '<div class="small muted">' + tr(mode === 'pattern' ? 'Verrouillé par un schéma Tsiaro. Si tu l’oublies : code de secours.' : mode === 'phone' ? 'Verrouillé par le code, le schéma ou l’empreinte de ton téléphone.' :
        'Si ton téléphone a un code ou une empreinte, Tsiaro l’utilise. Sinon tu dessines un schéma et tu reçois un code de secours de 6 caractères.') + '</div></div>' +
      '<button class="toggle' + (st.lock ? ' on' : '') + '" id="s-lock"></button></div>' +
      (mode === 'pattern' ? '<button class="btn dark block" id="s-lockchg" style="margin-top:10px">' + tr('Changer le schéma') + '</button>' : '');
  }
  function refreshLockCard() { var c = document.getElementById('s-lockcard'); if (!c) return; c.innerHTML = lockCardHtml(); wireLockCard(); }
  function wireLockCard() {
    var b = document.getElementById('s-lock'); if (b) b.onclick = function () { toggleLock(b); };
    var c = document.getElementById('s-lockchg'); if (c) c.onclick = function () { setupPattern(false, function () { toast('Nouveau schéma enregistré'); refreshLockCard(); }); };
  }

  /* ---------- GUIDE (how the app works) ---------- */
  var GUIDE = [
    [ic('calendar'), 'Jour et planning', 'Today and planner',
      'L’onglet Jour montre ta journée en créneaux de 15 min (ou 30 min, dans les Réglages). Touche un créneau vide pour ajouter une tâche à cette heure. Les flèches ‹ › changent de jour, et la bande de la semaine permet de sauter à un jour précis. La ligne rouge montre l’heure actuelle.',
      'The Today tab shows your day in 15-minute slots (or 30, in Settings). Tap an empty slot to add a task at that time. The ‹ › arrows change the day, and the week strip jumps to any day. The red line shows the current time.'],
    [ic('check'), 'Tâches et sous-tâches', 'Tasks and subtasks',
      'Touche une tâche pour voir son résumé, puis « Modifier ». Tu peux ajouter une liste (ex. courses), une priorité, un rappel (alarme) et de l’argent lié à la tâche : par exemple les dépenses du marché. Coche le rond pour marquer une tâche comme faite.',
      'Tap a task to see its summary, then “Edit”. You can add a list (e.g. shopping), a priority, a reminder (alarm) and money linked to the task, such as market spending. Tick the circle to mark it done.'],
    [ic('cash'), 'Dépenses et entrées', 'Expenses and income',
      'Le bouton + puis « Une dépense » ou « Une entrée ». Choisis la catégorie et, si tu as créé tes comptes, le compte utilisé (BNI, MVola, espèces…). L’onglet Portefeuille montre la semaine ou le mois : entrées à gauche, dépenses à droite, et le détail par catégorie quand tu la touches. Le mois propose aussi un budget, une prévision et l’export Excel.',
      'Tap + then “An expense” or “Income”. Pick the category and, if you created accounts, the account used (bank, mobile money, cash…). The Money tab shows the week or month: income on the left, expenses on the right, and details when you tap a category. The month view also has a budget, a forecast and the Excel export.'],
    [ic('bank'), 'Comptes, transferts et vérification', 'Accounts, transfers and reconciliation',
      'Portefeuille > Comptes. Crée tes comptes et recopie leur vrai solde une fois. Ensuite Tsiaro calcule chaque solde à partir de tes opérations. Un retrait MVola vers tes espèces est un « Transfert » : ce n’est pas une dépense, seuls les frais en sont une. Chaque semaine, « Vérifier » : tu écris le solde affiché par ta vraie app, Tsiaro montre l’écart et peut le corriger. Tsiaro ne demande jamais tes codes ni tes mots de passe.',
      'Wallet > Accounts. Create your accounts and copy their real balance once. Tsiaro then computes each balance from your entries. Withdrawing mobile money to cash is a “Transfer”: not an expense, only the fee is. Every week, tap “Check”: type the balance shown by your real app, Tsiaro shows the gap and can fix it. Tsiaro never asks for your PIN or passwords.'],
    [ic('chart'), 'Le graphique', 'The chart',
      'La ligne claire du haut montre ton solde jour après jour. En bas, la ligne verte montre les entrées et la rouge les dépenses : les pics sont les grosses journées. Touche le graphique pour lire les chiffres d’un jour.',
      'The light top line is your balance day by day. Below, the green line shows income and the red one expenses: peaks are the big days. Tap the chart to read a given day.'],
    [ic('bank'), 'Prêts et simulateurs', 'Loans and calculators',
      'Portefeuille > Prêts. « Suivre un prêt » : montant, taux annuel, durée et date de la 1re mensualité. Tsiaro calcule la mensualité, l’échéancier et ce qu’il reste à payer, et te rappelle chaque échéance. Touche « J’ai payé » quand tu paies. Les simulateurs calculent un prêt (et s’il passe avec ton budget réel) ou l’épargne nécessaire pour un objectif.',
      'Wallet > Loans. “Track a loan”: amount, yearly rate, length and first instalment date. Tsiaro computes the instalment, the schedule and what is left, and reminds you of each due date. Tap “I paid” when you pay. The calculators simulate a loan (and whether your real budget can take it) or the savings needed for a goal.'],
    ['↻', 'Routines', 'Routines',
      'Pour ce qui revient chaque semaine (réveil, sport, trajet). Choisis les jours et l’heure : l’alarme sonne automatiquement. Les routines s’affichent dans ton planning.',
      'For what repeats every week (wake up, gym, commute). Choose the days and time: the alarm rings automatically. Routines appear in your planner.'],
    [ic('pill'), 'Rappels médicaux', 'Medication reminders',
      'Routines > Rappels médicaux. Nom, dose, forme, moment du repas, heures de prise. L’alarme propose Pris, Reporter 10 min ou Sauté. Tu vois le suivi sur 7 et 30 jours, le stock restant, et tu peux exporter un fichier Excel pour ton médecin. C’est un rappel uniquement : suis toujours les consignes de ton médecin. Ces données restent sur l’appareil.',
      'Routines > Medication reminders. Name, dose, form, meal timing, times. The alarm offers Taken, Remind in 10 min or Skipped. You see the 7- and 30-day follow-up, the stock left, and can export an Excel file for your doctor. Reminder only: always follow your doctor’s instructions. This data stays on the device.'],
    [ic('stopwatch'), 'Focus : Pomodoro, chrono, minuteur', 'Focus: Pomodoro, stopwatch, timer',
      'Pomodoro : 25 min de travail puis une pause, avec une alarme à la fin. Chrono : avec des tours. Minuteur : 1, 5, 10, 15, 30 min ou une durée libre ; à la fin, une petite sonnerie et des vibrations jusqu’à ce que tu l’arrêtes.',
      'Pomodoro: 25 min of work then a break, with an alarm at the end. Stopwatch: with laps. Timer: 1, 5, 10, 15, 30 min or any length; at the end, a soft tone and vibration until you stop it.'],
    [ic('grid'), 'Widget et tiroirs flottants', 'Widget and floating panels',
      'Sur l’écran d’accueil, ajoute le widget Tsiaro (appui long sur l’écran > Widgets). Le calendrier ouvre la journée, la carte bancaire ouvre un tiroir avec tes soldes et tes 3 dernières dépenses, le sablier ouvre le Pomodoro, le chrono et le minuteur s’ouvrent dans une petite fenêtre sans ouvrir l’app. Autorise « Afficher par-dessus les autres apps » pour les garder au-dessus de WhatsApp, YouTube, etc. Fais glisser un tiroir pour le déplacer, et vers le bas pour le fermer.',
      'On the home screen, add the Tsiaro widget (long-press the screen > Widgets). The calendar opens your day, the bank card opens a panel with your balances and last 3 expenses, the hourglass opens Pomodoro, the stopwatch and timer open in a small window without opening the app. Allow “Display over other apps” to keep them above WhatsApp, YouTube, etc. Drag a panel to move it, swipe it down to close it.'],
    [ic('bell'), 'Pour que les alarmes sonnent', 'Making sure alarms ring',
      'Réglages > Alarmes : tout doit être ✓. Sur Samsung : Batterie > Applications jamais en veille > Tsiaro. Sur Xiaomi / Redmi : Démarrage automatique activé et batterie « Pas de restrictions ». Fais un test d’alarme après chaque mise à jour.',
      'Settings > Alarms: everything should show ✓. On Samsung: Battery > Never sleeping apps > Tsiaro. On Xiaomi / Redmi: enable Autostart and set battery to “No restrictions”. Test an alarm after each update.'],
    [ic('save'), 'Sauvegarde et réglages', 'Backup and settings',
      'Tout fonctionne sans internet (sauf le cours du jour des devises). Une sauvegarde automatique est faite chaque semaine dans Téléchargements/Tsiaro ; tu peux aussi exporter et importer à la main. Dans les Réglages : langue, monnaie, thème sombre ou clair, taille du texte et longueur des créneaux.',
      'Everything works offline (except the daily exchange rates). An automatic backup is saved every week in Downloads/Tsiaro; you can also export and import by hand. In Settings: language, currency, dark or light theme, text size and slot length.']
  ];
  function openGuide() {
    var en = I18N.lang === 'en';
    var html = '<h2>' + ic('book') + ' ' + (en ? 'How Tsiaro works' : 'Comment marche Tsiaro') + '</h2>' +
      '<div class="small muted" style="margin:0 4px 12px">' + (en ? 'Tap a topic to open it.' : 'Touche un sujet pour l’ouvrir.') + '</div>' +
      GUIDE.map(function (g, i) {
        return '<details class="guide"' + (i === 0 ? ' open' : '') + '><summary><span>' + g[0] + '</span> ' + (en ? g[2] : g[1]) + '</summary><p>' + (en ? g[4] : g[3]) + '</p></details>';
      }).join('') +
      '<div class="small muted" style="text-align:center;margin:16px 0 4px">Tsiaro ' + VERSION + '</div>' +
      '<div class="actions"><button class="btn primary" id="g-close">' + (en ? 'Got it' : 'C’est compris') + '</button></div>';
    openSheet(html, function (sh) { sh.querySelector('#g-close').onclick = closeSheet; });
  }

  /** Called by the home screen widget and the launcher shortcuts. */
  window.tsiaroOpen = function (target, date) {
    closeAllSheets(); hideHome();
    if (target === 'focus') pullPomo();
    if (target === 'day') { S.date = /^\d{4}-\d{2}-\d{2}$/.test(date || '') ? date : today(); S.scrolled = null; setTab('day'); }
    else if (target === 'money' || target === 'expense') { S.moneyMode = 'week'; S.weekStart = mondayOf(today()); setTab('money'); openTx(null, { type: 'out', date: today() }); }
    else if (target === 'focus') { S.focusMode = 'pomo'; setTab('focus'); }
    else if (target === 'chrono') { S.focusMode = 'chrono'; setTab('focus'); }
    else if (target === 'timer') { S.focusMode = 'timer'; setTab('focus'); }
    else if (target === 'notes') { setTab('notes'); newFreeNote(); }
    else if (target === 'income') { S.moneyMode = 'week'; S.weekStart = mondayOf(today()); setTab('money'); openTx(null, { type: 'in', date: today() }); }
  };

  if (N && N.setLang) N.setLang(I18N.lang);
  (function () { var sp = document.getElementById('splash'); if (!sp) return; setTimeout(function () { sp.classList.add('out'); setTimeout(function () { sp.remove(); }, 450); }, 1650); })();
  applyTheme();
  I18N.start();
  cashAccount(); dedupAccounts(); adoptOrphans();
  pullMedEvents();
  pullPomo();
  pullPostits();
  fixedRun();
  // 2.0.6: the small "touch here" help lines only show for the first 5 starts
  (function () { var o = (DB.settings().opens || 0) + 1; if (o <= 6) DB.setSettings({ opens: o }); HINTS = o <= 5; })();
  render();
  syncAlarms();
  pushMoneySummary();
  pushCal();
  if (gOn()) { window.tsiaroG(); setTimeout(function () { syncMaybe('start'); }, 2500); setInterval(function () { syncMaybe('tick'); }, 600000); }
  if (!DB.settings().onboarded) setTimeout(onboarding, 300);
  else {
    showHome();
    showLock();
    setTimeout(autoBackup, 4000);
    // after an update: show what's new once
    if (DB.settings().seenVersion !== VERSION) setTimeout(function () { DB.setSettings({ seenVersion: VERSION, guideSeen: '1.4' }); if (!S.sheets.length) openNews(false); }, 700);
  }
})();
