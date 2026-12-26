/* Strokeloom free tools — shared site script (no dependencies). Copied from Calcwren assets. */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'strokeloom.tool.theme';

  function setTheme(t) {
    if (t === 'dark' || t === 'light') root.setAttribute('data-theme', t);
  }
  // Early theme resolution (also repeated inline in <head> to avoid flash)
  try {
    var saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') setTheme(saved);
    else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) setTheme('dark');
    else setTheme('light');
  } catch (e) { setTheme('light'); }

  function bindThemeToggle() {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      btn.setAttribute('aria-label', next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    });
  }

  /* ---------- toast ---------- */
  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 1800);
  }

  /* ---------- clipboard ---------- */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.left = '-9999px';
      document.body.appendChild(ta); ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  /* ---------- formatting helpers (shared by tool scripts) ---------- */
  function money(v, digits) {
    var d = digits == null ? 0 : digits;
    if (!isFinite(v)) return '—';
    var neg = v < 0;
    var s = Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
    return (neg ? '−$' : '$') + s;
  }
  function pct(v, digits) {
    var d = digits == null ? 1 : digits;
    if (!isFinite(v)) return '—';
    return (v * 100).toFixed(d) + '%';
  }
  function num(v, digits) {
    var d = digits == null ? 1 : digits;
    if (!isFinite(v)) return '—';
    return v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function intFmt(v) {
    if (!isFinite(v)) return '—';
    return Math.round(v).toLocaleString('en-US');
  }
  function clampNum(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  window.CW = {
    money: money, pct: pct, num: num, intFmt: intFmt, clampNum: clampNum,
    toast: toast, copyText: copyText, setTheme: setTheme
  };

  /* ---------- home: search + category filter ---------- */
  function bindHomeFilter() {
    var input = document.getElementById('toolSearch');
    if (!input) return;
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-tool-card]'));
    var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
    var countEl = document.getElementById('resultCount');
    var emptyEl = document.getElementById('emptyState');
    var activeCat = 'all';

    function apply() {
      var q = (input.value || '').trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (card) {
        var cat = card.getAttribute('data-cat') || '';
        var text = (card.getAttribute('data-keywords') + ' ' + card.textContent).toLowerCase();
        var okCat = activeCat === 'all' || cat === activeCat;
        var okQ = !q || text.indexOf(q) !== -1;
        var vis = okCat && okQ;
        card.hidden = !vis;
        if (vis) shown++;
      });
      if (countEl) countEl.textContent = shown + ' of ' + cards.length + ' tools shown';
      if (emptyEl) emptyEl.classList.toggle('is-on', shown === 0);
    }

    input.addEventListener('input', apply);
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        activeCat = chip.getAttribute('data-filter');
        chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
        apply();
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== input && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
        e.preventDefault(); input.focus();
      }
    });
    apply();
  }

  /* ---------- generic copy buttons: [data-copy-target] or [data-copy-text] ---------- */
  function bindCopyButtons() {
    document.querySelectorAll('[data-copy-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var getter = window[btn.getAttribute('data-copy-btn')];
        if (typeof getter !== 'function') return;
        var text = getter();
        if (!text || !String(text).trim()) { toast('Nothing to copy yet'); return; }
        copyText(text).then(function (ok) {
          toast(ok ? 'Copied to clipboard' : 'Copy failed — select the text manually');
          if (ok) {
            var note = document.getElementById(btn.getAttribute('data-copy-note') || '');
            if (note) { note.textContent = 'Copied ✓'; setTimeout(function () { note.textContent = ''; }, 1800); }
          }
        });
      });
    });
  }

  bindThemeToggle();
  bindHomeFilter();
  bindCopyButtons();

  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
})();
