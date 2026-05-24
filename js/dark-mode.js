/* ============================================================
   dark-mode.js — Toggle dark mode, persist preference.
   Add <script src="js/dark-mode.js"></script> in <head> so the
   class is applied before paint, preventing a flash.
   ============================================================ */
(function () {
  var KEY = 'uah_dark';

  function syncBtn(btn, dark) {
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    btn.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    var label = btn.querySelector('.dark-toggle-label');
    if (label) label.textContent = dark ? '☀︎' : '☽';
  }

  function applyDark(dark) {
    document.documentElement.classList.toggle('dark', dark);
    /* Update all toggle buttons — .dark-toggle (nav), .dm-sidebar-btn (sidebar), .dark-toggle-float (public) */
    document.querySelectorAll('.dark-toggle, .dm-sidebar-btn, .dark-toggle-float').forEach(function (btn) {
      syncBtn(btn, dark);
    });
  }

  /* Read saved preference; fall back to OS preference */
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  var isDark = stored === '1' ||
    (stored === null && window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);
  applyDark(isDark);

  /* Public API */
  window.toggleDarkMode = function () {
    var dark = !document.documentElement.classList.contains('dark');
    try { localStorage.setItem(KEY, dark ? '1' : '0'); } catch (e) {}
    applyDark(dark);
    /* Re-run adaptive theme so background colours recalculate for the new mode */
    if (typeof applyTheme === 'function') applyTheme();
  };

  /* Follow OS preference changes unless the user made an explicit choice */
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
      try { if (localStorage.getItem(KEY) === null) applyDark(e.matches); } catch (err) {}
    });
  }
})();
