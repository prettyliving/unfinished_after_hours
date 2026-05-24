/* ============================================================
   Unfinished, After Hours — page-journal.js
   Loads / saves via Supabase; falls back to localStorage.
   ============================================================ */
document.addEventListener('DOMContentLoaded', function() {
  if (!requireAuth()) return;
  var u = getUser();

  var allPrompts = [
    '"What am I tired of explaining?"',
    '"What am I avoiding right now?"',
    '"What would \'done enough\' actually look like?"',
    '"What do I wish someone would just say to me?"',
    '"Where does the pressure actually come from?"',
    '"What am I pretending is fine?"',
    '"What would I do if no one was watching or judging?"',
    '"What do I want to put down for a while?"'
  ];
  var profilePrompts = {
    'The Over-Functioner': ['"What would feel like enough, right now?"','"What am I afraid will happen if I slow down?"','"When did I start believing rest had to be earned?"'],
    'The Spiral Planner':  ['"What would \'done enough\' actually look like today?"','"What am I trying to control by planning?"','"If the plan fell apart, what would actually happen?"'],
    'The Quiet Quitter':   ['"What did I used to love doing that I\'ve set aside?"','"What would I do today if I had no obligations?"','"What part of me stepped back, and why?"'],
    'The Numb Drifter':    ['"What am I pretending is fine?"','"What did I feel before everything went flat?"','"What\'s one small thing that still feels real?"']
  };

  var prompts = allPrompts.slice();
  if (u.profile && profilePrompts[u.profile]) prompts = profilePrompts[u.profile].concat(prompts);
  var currentPrompt = 0;

  function renderPrompt() {
    var el = document.getElementById('promptText');
    var counter = document.getElementById('promptCounter');
    if (el) el.textContent = prompts[currentPrompt];
    if (counter) counter.textContent = (currentPrompt + 1) + ' / ' + prompts.length;
    var pd = document.getElementById('promptDisplay');
    if (pd) { pd.classList.remove('fade-in'); void pd.offsetWidth; pd.classList.add('fade-in'); }
  }
  window.nextPrompt = function() { currentPrompt = (currentPrompt + 1) % prompts.length; renderPrompt(); };
  window.prevPrompt = function() { currentPrompt = (currentPrompt - 1 + prompts.length) % prompts.length; renderPrompt(); };

  var hints = ['Nothing to fix. Just write.', 'You don\'t have to make sense.', 'This is just for you.', 'No right way to do this.', 'Write badly. That\'s allowed.'];
  window.updateCount = function() {
    var text = document.getElementById('journalText').value;
    var words = text.trim() ? text.trim().split(/\s+/).length : 0;
    var wc = document.getElementById('wordCount');
    if (wc) wc.textContent = words + ' word' + (words !== 1 ? 's' : '');
    if (words > 0 && words % 20 === 0) {
      var h = document.getElementById('writeHint');
      if (h) h.textContent = hints[Math.floor(Math.random() * hints.length)];
    }
  };

  // ── Entry storage ─────────────────────────────────────────
  var JOURNAL_KEY = 'uah_journal_' + (u.email || 'guest');
  var entries = [];

  function formatDate(isoStr) {
    try {
      return new Date(isoStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    } catch(e) { return 'Saved'; }
  }

  function renderEntries() {
    var list = document.getElementById('entriesList');
    if (!list) return;
    if (!entries.length) {
      list.innerHTML = '<p style="font-size:.88rem;color:var(--muted);font-style:italic;text-align:center;padding:2rem 0;">No entries yet. Write something — even one line.</p>';
      return;
    }
    list.innerHTML = entries.map(function(e) {
      return '<div class="entry-card">' +
        '<div class="entry-meta">' +
          '<span class="entry-prompt-ref">' + (e.prompt || '') + '</span>' +
          '<span class="entry-date">' + (e.date || '') + '</span>' +
        '</div>' +
        '<p class="entry-preview">' + (e.preview || '') + '</p>' +
      '</div>';
    }).join('');
  }

  // Load from Supabase first; fall back to localStorage
  function loadEntries() {
    if (u.email && typeof dbGetJournalEntries === 'function') {
      dbGetJournalEntries(20).then(function(res) {
        if (res.data && res.data.length) {
          entries = res.data.map(function(row) {
            return {
              id:      row.id,
              prompt:  row.prompt || '',
              date:    formatDate(row.created_at),
              preview: (row.content || '').slice(0, 160) + ((row.content || '').length > 160 ? '...' : '')
            };
          });
          // Mirror to localStorage as offline cache
          try { localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries)); } catch(e) {}
          renderEntries();
        }
      }).catch(function(err) {
        console.warn('[journal] Supabase load failed, using localStorage:', err);
      });
    }
    // Load localStorage immediately (shows instantly while Supabase fetches)
    try { entries = JSON.parse(localStorage.getItem(JOURNAL_KEY) || '[]'); } catch(e) {}
    renderEntries();
  }

  window.saveEntry = function() {
    if (!checkFreeLimit('journal_saves', 1, 'journal-paywall')) return;
    var text = document.getElementById('journalText').value.trim();
    if (!text) return;

    var promptText = prompts[currentPrompt];

    // Optimistic local update
    entries.unshift({
      prompt:  promptText,
      date:    'Just now',
      preview: text.slice(0, 160) + (text.length > 160 ? '...' : '')
    });
    try { localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries)); } catch(e) {}
    document.getElementById('journalText').value = '';
    var wc = document.getElementById('wordCount'); if (wc) wc.textContent = '0 words';
    renderEntries();
    showToast('Entry saved ✓');

    // Persist to Supabase
    if (u.email && typeof dbSaveJournalEntry === 'function') {
      dbSaveJournalEntry(promptText, text)
        .catch(function(err) { console.warn('[journal] Supabase save failed:', err); });
    }
  };

  window.discardEntry = function() {
    document.getElementById('journalText').value = '';
    var wc = document.getElementById('wordCount'); if (wc) wc.textContent = '0 words';
  };

  renderPrompt();
  loadEntries();

  // Show export button for Plus members — downloads all entries as .txt
  var exportBtn = document.getElementById('exportBtn');
  if (exportBtn && isPlusMember(u)) {
    exportBtn.style.display = 'inline-flex';
    exportBtn.onclick = function() {
      var lines = ['Unfinished, After Hours — Journal Export', '=' .repeat(42), ''];
      if (typeof dbGetJournalEntries === 'function' && u.email) {
        dbGetJournalEntries(200).then(function(res) {
          var rows = (res.data && res.data.length) ? res.data : entries;
          rows.forEach(function(e, i) {
            lines.push('Entry ' + (i + 1) + ' — ' + (e.date || e.created_at || ''));
            if (e.prompt || e.prompt_text) lines.push('Prompt: ' + (e.prompt || e.prompt_text || ''));
            lines.push('');
            lines.push(e.content || e.preview || '');
            lines.push('', '-'.repeat(40), '');
          });
          _downloadTxt(lines.join('\n'));
        }).catch(function() {
          entries.forEach(function(e, i) {
            lines.push('Entry ' + (i + 1) + ' — ' + (e.date || ''));
            if (e.prompt) lines.push('Prompt: ' + e.prompt);
            lines.push('', e.preview || '', '', '-'.repeat(40), '');
          });
          _downloadTxt(lines.join('\n'));
        });
      } else {
        entries.forEach(function(e, i) {
          lines.push('Entry ' + (i + 1) + ' — ' + (e.date || ''));
          if (e.prompt) lines.push('Prompt: ' + e.prompt);
          lines.push('', e.preview || '', '', '-'.repeat(40), '');
        });
        _downloadTxt(lines.join('\n'));
      }
    };
  }

  function _downloadTxt(text) {
    var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = 'my-journal-' + new Date().toISOString().slice(0,10) + '.txt';
    document.body.appendChild(a); a.click();
    setTimeout(function() { document.body.removeChild(a); URL.revokeObjectURL(url); }, 100);
  }
});
