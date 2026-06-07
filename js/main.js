/* ============================================================
   Unfinished, After Hours — main.js
   Shared utilities: theme engine, session helpers, sidebar init.
   ============================================================ */
'use strict';

// ── One-time privacy wipe ────────────────────────────────────
// Clears stored account records from old schema versions.
// Runs once per browser, keyed by version flag.
// NOTE: uah_last_email and uah_last_profile are cleared on explicit sign-out
// but preserved during the privacy wipe so session restore still works across
// tabs and mobile navigations within an active session.
(function () {
  var WIPE_KEY = 'uah_privacy_wipe_v1';
  if (localStorage.getItem(WIPE_KEY)) return;
  var toRemove = [];
  for (var i = 0; i < localStorage.length; i++) {
    var k = localStorage.key(i);
    if (k && (k === 'uah_accounts' || k === 'uah_plus')) {
      toRemove.push(k);
    }
  }
  toRemove.forEach(function (k) { localStorage.removeItem(k); });
  sessionStorage.removeItem('uah_user');
  localStorage.setItem(WIPE_KEY, '1');
})();


// ── Colour helpers ──────────────────────────────────────────
function hexToRgb(hex) {
  if (!hex) return [160,120,160];
  var rgb = hex.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
  if (rgb) return [+rgb[1],+rgb[2],+rgb[3]];
  if (hex.length < 7) return [160,120,160];
  return [parseInt(hex.slice(1,3),16),parseInt(hex.slice(3,5),16),parseInt(hex.slice(5,7),16)];
}
function rgbStr(r,g,b) { return 'rgb('+Math.round(r)+','+Math.round(g)+','+Math.round(b)+')'; }
function darken(rgb,p)  { return [rgb[0]*p,rgb[1]*p,rgb[2]*p]; }
function lighten(rgb,m) { return [rgb[0]+(255-rgb[0])*m,rgb[1]+(255-rgb[1])*m,rgb[2]+(255-rgb[2])*m]; }
function lum(rgb) {
  return rgb.map(function(v){ v/=255; return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4); })
    .reduce(function(s,v,i){ return s+v*[.2126,.7152,.0722][i]; }, 0);
}
function contrast(a,b) { var l1=lum(a),l2=lum(b); return (Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05); }

// ── Session ─────────────────────────────────────────────────
// Session lives in sessionStorage only — cleared when the browser closes,
// so users always see the login screen on a fresh browser open.
function getUser() {
  var u = {};
  try { u = JSON.parse(sessionStorage.getItem('uah_user') || '{}'); } catch(e) {}
  return u;
}
function setUser(u) { try { sessionStorage.setItem('uah_user', JSON.stringify(u)); } catch(e) {} }
function isPlusMember(u) { u = u||getUser(); return !!(u.plus); }
function getAccounts() { try { return JSON.parse(localStorage.getItem('uah_accounts')||'{}'); } catch(e) { return {}; } }
function getAccount(email) { return getAccounts()[email.toLowerCase()]||null; }

// ── Adaptive theme ──────────────────────────────────────────
function applyTheme(u, sidebarEl) {
  u = u||getUser();
  if (!u.swatches||!u.swatches.length) return;
  var av   = u.avoidColor||null;
  var safe = u.swatches.filter(function(h) {
    if (!av) return true;
    var a=hexToRgb(av),b=hexToRgb(h);
    return (Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2]))>40;
  });
  if (!safe.length) safe = ['#7BAE8E','#C9A84C'];
  var p=hexToRgb(safe[0]), s=safe[1]?hexToRgb(safe[1]):darken(p,.75);
  var dp=darken(p,.45),dpm=darken(p,.65),dpl=darken(p,.80);
  var acc=s; if(contrast(acc,[255,255,255])<3) acc=darken(acc,.6);
  var root=document.documentElement;
  var isDark = root.classList.contains('dark');

  // Accent colours are the same in both modes
  root.style.setProperty('--coral',       rgbStr.apply(null,acc));
  root.style.setProperty('--coral-hover', rgbStr.apply(null,darken(acc,.85)));

  if (isDark) {
    // Dark mode: deep tinted backgrounds derived from the adaptive primary
    var darkBg   = darken(dp, .38);   // very dark tinted bg (warm-white equiv)
    var darkCard = darken(dp, .52);   // slightly lighter for cards (cream equiv)
    root.style.setProperty('--warm-white', rgbStr.apply(null,darkBg));
    root.style.setProperty('--cream',      rgbStr.apply(null,darkCard));
    // Muted and text-soft shift to readable light tones
    root.style.setProperty('--muted',      rgbStr.apply(null,lighten(dp,.52)));
    root.style.setProperty('--text-soft',  rgbStr.apply(null,lighten(dp,.60)));
    // --plum is used for text/headings in dark mode, so it must be LIGHT
    // The sidebar gets its colour directly via sidebarEl.style.background (dp)
    root.style.setProperty('--plum',       rgbStr.apply(null,lighten(p,.55)));
    root.style.setProperty('--plum-mid',   rgbStr.apply(null,lighten(p,.45)));
    root.style.setProperty('--plum-light', rgbStr.apply(null,lighten(p,.35)));
    // --plum-bg stays dark — used for buttons/cards that need a dark accent bg
    root.style.setProperty('--plum-bg',    rgbStr.apply(null,dp));
    document.body.style.background = rgbStr.apply(null,darkBg);
  } else {
    // Light mode: sidebar/plum colours are dark (good contrast on light backgrounds)
    root.style.setProperty('--plum',        rgbStr.apply(null,dp));
    root.style.setProperty('--plum-mid',    rgbStr.apply(null,dpm));
    root.style.setProperty('--plum-light',  rgbStr.apply(null,dpl));
    root.style.setProperty('--warm-white', rgbStr.apply(null,lighten(p,.92)));
    root.style.setProperty('--cream',      rgbStr.apply(null,lighten(p,.94)));
    root.style.setProperty('--muted',      rgbStr.apply(null,lighten(dp,.45)));
    root.style.setProperty('--text-soft',  rgbStr.apply(null,darken(p,.5)));
    document.body.style.background = rgbStr.apply(null,lighten(p,.92));
  }

  if (sidebarEl) sidebarEl.style.background = rgbStr.apply(null,dp);
}

// ── Email verification banner ────────────────────────────────
function showVerificationBanner(email) {
  if (document.getElementById('verify-banner')) return; // already shown
  var banner = document.createElement('div');
  banner.id = 'verify-banner';
  banner.style.cssText = [
    'position:fixed;top:0;left:0;right:0;z-index:9999',
    'background:#f0a500;color:#fff;font-family:"DM Sans",sans-serif',
    'font-size:.82rem;padding:.65rem 1.2rem',
    'display:flex;align-items:center;justify-content:center;gap:.8rem',
    'box-shadow:0 2px 8px rgba(0,0,0,.15)'
  ].join(';');
  banner.innerHTML =
    '<span>&#128274; Please verify your email address to keep your account secure.</span>' +
    '<button id="resend-verify-btn" style="background:rgba(255,255,255,.25);border:1px solid rgba(255,255,255,.5);' +
    'color:#fff;padding:.3rem .8rem;border-radius:100px;font-size:.78rem;cursor:pointer;font-family:inherit;">Resend email</button>' +
    '<button id="dismiss-verify-btn" style="background:none;border:none;color:#fff;font-size:1.1rem;cursor:pointer;line-height:1;margin-left:.2rem;">&times;</button>';
  document.body.insertBefore(banner, document.body.firstChild);

  document.getElementById('dismiss-verify-btn').addEventListener('click', function() {
    banner.remove();
  });

  document.getElementById('resend-verify-btn').addEventListener('click', function() {
    var btn = this;
    btn.textContent = 'Sending…';
    btn.disabled = true;
    if (typeof dbResendVerification === 'function') {
      dbResendVerification(email).then(function() {
        btn.textContent = 'Sent!';
        setTimeout(function() { btn.textContent = 'Resend email'; btn.disabled = false; }, 3000);
      }).catch(function() {
        btn.textContent = 'Try again';
        btn.disabled = false;
      });
    }
  });
}

function checkEmailVerification() {
  if (typeof dbGetSession !== 'function') return;
  dbGetSession().then(function(res) {
    if (!res.data || !res.data.session) return;
    var user = res.data.session.user;
    if (user && !user.email_confirmed_at) {
      showVerificationBanner(user.email);
    }
  }).catch(function() {});
}

// ── Sidebar init ────────────────────────────────────────────
function initSidebar() {
  var u  = getUser();
  var sb = document.getElementById('sidebar');
  applyTheme(u, sb);
  var av=document.getElementById('profile-avatar'),pn=document.getElementById('profile-name'),pt=document.getElementById('profile-tag');
  if (av) av.textContent = u.name ? u.name.charAt(0).toUpperCase() : '?';
  if (pn) pn.textContent = u.name||'You';
  if (pt) pt.textContent = u.profile||'—';
  var soBtn = document.getElementById('signout-btn');
  if (soBtn) {
    soBtn.addEventListener('click', function() {
      sessionStorage.removeItem('uah_user');
      try {
        localStorage.removeItem('uah_last_email');
        // uah_last_profile kept intentionally — used to restore returning-user
        // gate if Supabase has no profile row (e.g. pre-migration accounts).
      } catch(e) {}
      if (typeof dbSignOut === 'function') dbSignOut().catch(function(){});
      window.location.href = '/';
    });
  }
  // Show upgrade link for free users
  var ul = document.getElementById('upgrade-nav-link');
  if (ul) ul.style.display = isPlusMember(u) ? 'none' : 'flex';

  // Show Toolkits nav link only for users who have paid (Plus or individual kit purchase)
  var hasPaidForToolkits = isPlusMember(u) ||
    (u.toolkits && Array.isArray(u.toolkits) && u.toolkits.length > 0) ||
    ['kit_guilt', 'kit_deadline', 'kit_plateau', 'bundle_kits'].some(function(k) {
      return !!localStorage.getItem('uah_purchase_' + k);
    });
  var tl = document.getElementById('toolkits-nav-link');
  if (tl) tl.style.display = hasPaidForToolkits ? 'flex' : 'none';

  // Dark mode toggle button in sidebar
  var dm = document.getElementById('dark-mode-btn');
  if (dm) {
    var _isDark = document.documentElement.classList.contains('dark');
    dm.setAttribute('aria-pressed', _isDark ? 'true' : 'false');
    dm.title = _isDark ? 'Switch to light mode' : 'Switch to dark mode';
    var _lbl = dm.querySelector('.dark-toggle-label');
    if (_lbl) _lbl.textContent = _isDark ? '☀︎' : '☽';
    /* onclick="toggleDarkMode()" is already on the button element in every page's HTML;
       adding a second listener here would fire it twice and cancel itself out. */
  }

  // Show email verification banner if email not yet confirmed
  if (u.email) checkEmailVerification();
}

// ── Toast ───────────────────────────────────────────────────
function showToast(msg, toastId) {
  toastId = toastId||'toast';
  var t = document.getElementById(toastId);
  if (!t) return;
  if (msg) t.textContent = msg;
  t.classList.add('show');
  setTimeout(function(){ t.classList.remove('show'); }, 2200);
}

// ── Free-tier limit check ───────────────────────────────────
// localStorage + date-keyed buckets (daily or monthly)
var MONTHLY_KEYS = ['convos', 'checkins'];
var DAILY_KEYS   = ['resets', 'journal_saves', 'todo_tasks'];

function todayKey()  { return new Date().toISOString().slice(0, 10); }
function monthKey()  { return new Date().toISOString().slice(0, 7);  }

function _getLimitBucket(period) {
  var isMonthly = (period === 'monthly');
  var currentKey = isMonthly ? monthKey() : todayKey();
  var storageKey = 'uah_limits_' + period + '_' + currentKey;
  // Prune stale buckets
  try {
    var prefix = 'uah_limits_' + period + '_';
    Object.keys(localStorage).forEach(function(k) {
      if (k.indexOf(prefix) === 0 && k !== storageKey)
        localStorage.removeItem(k);
    });
  } catch(e) {}
  var bucket = {};
  try { bucket = JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch(e) {}
  return { storageKey: storageKey, bucket: bucket };
}

function checkFreeLimit(key, limit, bannerId) {
  var u = getUser();
  if (isPlusMember(u)) return true;
  var period = MONTHLY_KEYS.indexOf(key) >= 0 ? 'monthly' : 'daily';
  var data   = _getLimitBucket(period);
  var count  = (data.bucket[key] || 0) + 1;
  data.bucket[key] = count;
  try { localStorage.setItem(data.storageKey, JSON.stringify(data.bucket)); } catch(e) {}
  if (count > limit) {
    var el = document.getElementById(bannerId);
    if (el) el.classList.add('show');
    return false;
  }
  return true;
}

// Read usage without incrementing (for "X left today" badges)
function getLimitStatus(key, limit) {
  var u = getUser();
  if (isPlusMember(u)) return { used:0, limit:Infinity, remaining:Infinity };
  var period = MONTHLY_KEYS.indexOf(key) >= 0 ? 'monthly' : 'daily';
  var data   = _getLimitBucket(period);
  var used   = data.bucket[key] || 0;
  return { used:used, limit:limit, remaining:Math.max(0, limit - used) };
}

// Gate entirely-Plus features (export, audio)
function requirePlus(bannerId) {
  var u = getUser();
  if (isPlusMember(u)) return true;
  var el = document.getElementById(bannerId);
  if (el) el.classList.add('show');
  return false;
}

// ── Auth guard ───────────────────────────────────────────────
// Call on any authenticated page. Redirects to quiz.html if no session.
function requireAuth() {
  var u = getUser();
  if (!u || !u.name) {
    window.location.href = '/Users_veiw/quiz.html';
    return false;
  }
  return true;
}

document.addEventListener('DOMContentLoaded', function() {
  if (document.getElementById('sidebar')) initSidebar();
});
