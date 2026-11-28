/* ============================================================
   3AM Brain Spiral — app.js
   Zero dependencies. State persisted in localStorage.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- storage ---------------- */
  var LS_KEY = 'brainSpiral.v1';
  var HOLD_MS = 2000; // 2 second hold to dissolve

  function loadState() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && typeof s === 'object' && Array.isArray(s.thoughts)) return s;
      }
    } catch (e) { /* corrupted or unavailable — start fresh */ }
    return null;
  }

  var seeded = false;
  function defaultState() {
    seeded = true;
    return {
      thoughts: [
        {
          id: uid(), text: 'I said \u201Cyou too\u201D when the barista said \u201Cenjoy your drink.\u201D She\u2019s telling her friends right now. Possibly a group chat.',
          category: 'Social Replay', noise: 3, isExample: true,
          created: Date.now() - 1000 * 60 * 42
        },
        {
          id: uid(), text: 'What if the faint noise the fridge is making is actually a slow gas leak and everyone\u2019s been mildly poisoned for weeks?',
          category: 'What-If Catastrophe', noise: 4, isExample: true,
          created: Date.now() - 1000 * 60 * 95
        },
        {
          id: uid(), text: 'I have to reply to one (1) email. It will take 90 seconds. This is somehow a monumental task that will define my entire week.',
          category: 'Tiny Task Dread', noise: 2, isExample: true,
          created: Date.now() - 1000 * 60 * 130
        }
      ],
      dissolved: [],
      lampMode: false,
      firstVisit: true
    };
  }

  var state = loadState() || defaultState();

  function save() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); }
    catch (e) { /* storage full/blocked; app still works in-session */ }
  }
  save();

  /* ---------------- utils ---------------- */
  function uid() {
    return 't_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    var d = document.createElement('div');
    d.textContent = s || '';
    return d.innerHTML;
  }
  function fmtDate(ts) {
    var d = new Date(ts);
    return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) +
      ' \u00B7 ' + d.toLocaleDateString([], { month: 'short', day: 'numeric' });
  }
  var noiseWords = ['', 'a murmur', 'a hum', 'background chatter', 'loud', 'full 3AM broadcast'];

  var toastTimer = null;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2400);
  }

  /* ---------------- DOM refs ---------------- */
  var catchForm = $('catchForm');
  var thoughtInput = $('thoughtInput');
  var categorySelect = $('categorySelect');
  var noiseSlider = $('noiseSlider');
  var noiseOut = $('noiseOut');
  var clearExamplesBtn = $('clearExamples');
  var thoughtList = $('thoughtList');
  var emptyJar = $('emptyJar');
  var archiveList = $('archiveList');
  var emptyArchive = $('emptyArchive');
  var drawer = $('drawer');
  var drawerOverlay = $('drawerOverlay');
  var drawerSheet = $('drawerSheet');
  var drawerClose = $('drawerClose');
  var drawerThought = $('drawerThought');
  var drawerMeta = $('drawerMeta');
  var screamInput = $('screamInput');
  var truthInput = $('truthInput');
  var tinyStepInput = $('tinyStepInput');
  var dissolveBtn = $('dissolveBtn');
  var holdBar = $('holdBar');
  var lampToggle = $('lampToggle');

  /* ============================================================
     FEATURE 1 — Catch a Spiral (thought jar)
     ============================================================ */

  noiseSlider.addEventListener('input', function () {
    noiseOut.textContent = noiseSlider.value;
  });

  catchForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = thoughtInput.value.trim();
    if (!text) return;
    state.thoughts.unshift({
      id: uid(),
      text: text,
      category: categorySelect.value,
      noise: parseInt(noiseSlider.value, 10),
      isExample: false,
      created: Date.now()
    });
    thoughtInput.value = '';
    noiseSlider.value = 3;
    noiseOut.textContent = '3';
    categorySelect.selectedIndex = 0;
    save();
    renderThoughts();
    renderLedger();
    toast('Caught. It\u2019s paper now, not a haunting.');
  });

  clearExamplesBtn.addEventListener('click', function () {
    state.thoughts = state.thoughts.filter(function (t) { return !t.isExample; });
    save();
    renderThoughts();
    renderLedger();
    toast('Examples cleared. Your own 3AM material only.');
  });

  function renderThoughts() {
    thoughtList.innerHTML = '';
    var hasExamples = state.thoughts.some(function (t) { return t.isExample; });
    clearExamplesBtn.hidden = !hasExamples;

    state.thoughts.forEach(function (t) {
      thoughtList.appendChild(buildThoughtCard(t));
    });
    emptyJar.hidden = state.thoughts.length > 0;
  }

  function buildThoughtCard(t) {
    var card = document.createElement('article');
    card.className = 'thought-card' + (t.isExample ? ' example-card' : '');
    card.dataset.id = t.id;
    card.setAttribute('role', 'button');
    card.tabIndex = 0;

    var pips = '\u25CF'.repeat(t.noise) + '\u25CB'.repeat(5 - t.noise);

    card.innerHTML =
      '<p class="thought-card-text">' + esc(t.text) + '</p>' +
      '<div class="thought-card-meta">' +
        '<span class="cat-badge">' + esc(t.category) + '</span>' +
        '<span class="noise-badge">noise: <span class="noise-pips">' + pips + '</span> ' + esc(noiseWords[t.noise]) + '</span>' +
        '<span class="card-open-hint">click to talk it down \u2192</span>' +
      '</div>';

    function openIt() { openDrawer(t.id); }
    card.addEventListener('click', openIt);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openIt(); }
    });
    return card;
  }

  /* ============================================================
     FEATURE 2 — Talk the Ghost Down (drawer)
     ============================================================ */

  var current = null;   // thought currently in the drawer
  var currentStep = 1;
  var pillAnswers = { fiveDays: null, fiveMonths: null };
  var holdTimer = null;
  var holdStart = 0;

  function getThought(id) {
    for (var i = 0; i < state.thoughts.length; i++) {
      if (state.thoughts[i].id === id) return state.thoughts[i];
    }
    return null;
  }

  function openDrawer(id) {
    var t = getThought(id);
    if (!t) return;
    current = t;
    currentStep = 1;
    pillAnswers = { fiveDays: null, fiveMonths: null };

    // reset form
    screamInput.value = t.check && t.check.scream ? t.check.scream : '';
    truthInput.value = t.check && t.check.truth ? t.check.truth : '';
    tinyStepInput.value = t.check && t.check.tinyStep ? t.check.tinyStep : '';
    document.querySelectorAll('.pill').forEach(function (p) { p.classList.remove('active'); });

    drawerThought.textContent = '\u201C' + t.text + '\u201D';
    drawerMeta.textContent = t.category + ' \u00B7 noise level ' + t.noise + ' \u00B7 ' + fmtDate(t.created);

    showStep(1);
    drawer.hidden = false;
    drawerOverlay.hidden = false;
    document.body.style.overflow = 'hidden';
    // slide-in restart
    drawerSheet.style.animation = 'none';
    void drawerSheet.offsetWidth;
    drawerSheet.style.animation = '';
    setTimeout(function () { screamInput.focus(); }, 240);
  }

  function closeDrawer() {
    // persist any partial check
    if (current) {
      current.check = {
        scream: screamInput.value,
        truth: truthInput.value,
        tinyStep: tinyStepInput.value,
        pills: pillAnswers
      };
      save();
    }
    current = null;
    cancelHold();
    drawer.hidden = true;
    drawerOverlay.hidden = true;
    document.body.style.overflow = '';
  }

  drawerClose.addEventListener('click', closeDrawer);
  drawerOverlay.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !drawer.hidden) closeDrawer();
  });

  function showStep(n) {
    currentStep = n;
    [1, 2, 3].forEach(function (i) {
      $('step' + i).hidden = (i !== n);
    });
    if (n === 2) {
      // restore pill states
      document.querySelectorAll('.pill').forEach(function (p) {
        var group = p.closest('.pills').dataset.pillgroup;
        var val = p.dataset.value;
        if (pillAnswers[group] === val) p.classList.add('active');
      });
    }
    drawerSheet.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // step navigation buttons
  document.querySelectorAll('[data-next]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var n = parseInt(btn.dataset.next, 10);
      if (n === 2 && !screamInput.value.trim() && !truthInput.value.trim()) {
        toast('Give the ghost one line first \u2014 even a bad one.');
        return;
      }
      showStep(n);
    });
  });
  document.querySelectorAll('[data-back]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      showStep(parseInt(btn.dataset.back, 10));
    });
  });

  // pill toggles
  document.querySelectorAll('.pill').forEach(function (p) {
    p.addEventListener('click', function () {
      var group = p.closest('.pills').dataset.pillgroup;
      var pillsInGroup = p.closest('.pills').querySelectorAll('.pill');
      var already = p.classList.contains('active');
      pillsInGroup.forEach(function (q) { q.classList.remove('active'); });
      if (already) {
        pillAnswers[group] = null;
      } else {
        p.classList.add('active');
        pillAnswers[group] = p.dataset.value;
      }
      // auto-advance nudge: if both answered, pulse the next button
      if (pillAnswers.fiveDays && pillAnswers.fiveMonths) {
        toast('Both perspectives logged. Onto the tiny step.');
      }
    });
  });

  /* ---- hold-to-dissolve ---- */
  function startHold() {
    if (holdTimer) return;
    dissolveBtn.classList.add('holding');
    holdStart = Date.now();
    var bar = dissolveBtn.querySelector('.dissolve-fill');
    bar.style.transition = 'none';
    bar.style.width = '0%';
    void bar.offsetWidth;
    bar.style.transition = 'width 2s linear';
    bar.style.width = '100%';
    holdBar.style.transition = 'none';
    holdBar.style.width = '0%';
    void holdBar.offsetWidth;
    holdBar.style.transition = 'width 2s linear';
    holdBar.style.width = '100%';

    holdTimer = setTimeout(dissolveCurrent, HOLD_MS);
  }

  function cancelHold() {
    if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
    dissolveBtn.classList.remove('holding');
    var bar = dissolveBtn.querySelector('.dissolve-fill');
    bar.style.transition = 'width .18s ease';
    bar.style.width = '0%';
    holdBar.style.transition = 'width .18s ease';
    holdBar.style.width = '0%';
  }

  function bindHold() {
    var isDown = false;
    function down(e) {
      e.preventDefault();
      isDown = true;
      startHold();
    }
    function up() {
      if (!isDown) return;
      isDown = false;
      var held = Date.now() - holdStart;
      if (holdTimer) { // released early
        cancelHold();
        if (held > 150) toast('Almost. You have to actually hold it. Ghosts can tell.');
      }
    }
    dissolveBtn.addEventListener('mousedown', down);
    dissolveBtn.addEventListener('touchstart', down, { passive: false });
    ['mouseup', 'mouseleave', 'touchend', 'touchcancel'].forEach(function (ev) {
      dissolveBtn.addEventListener(ev, up);
    });
  }
  bindHold();

  // finish-with-step button
  $('finishStepBtn').addEventListener('click', function () {
    dissolveCurrent(tinyStepInput.value.trim());
  });

  function dissolveCurrent(tinyStep) {
    if (!current) return;
    var cardEl = thoughtList.querySelector('[data-id="' + current.id + '"]');
    var t = current;

    // save reality check + archive
    t.check = {
      scream: screamInput.value,
      truth: truthInput.value,
      tinyStep: tinyStep || '',
      pills: pillAnswers
    };
    t.dissolvedAt = Date.now();
    state.dissolved.unshift(t);
    state.thoughts = state.thoughts.filter(function (x) { return x.id !== t.id; });
    save();

    // close drawer
    current = null;
    cancelHold();
    drawer.hidden = true;
    drawerOverlay.hidden = true;
    document.body.style.overflow = '';

    // fade the card out in the jar
    if (cardEl) {
      cardEl.classList.add('dissolving');
      setTimeout(function () {
        renderThoughts();
        renderLedger();
        renderArchive();
      }, 900);
    } else {
      renderThoughts();
      renderLedger();
      renderArchive();
    }
    toast(tinyStep ? 'Step logged. Ghost dissolved.' : 'Dissolved. It was mostly fog anyway.');
  }

  /* ============================================================
     FEATURE 3 — Nightstand Ledger & Quiet Archive
     ============================================================ */

  function renderLedger() {
    $('activeCount').textContent = state.thoughts.length;
    $('dissolvedCount').textContent = state.dissolved.length;

    // most common category among ALL spirals ever caught
    var counts = {};
    state.thoughts.concat(state.dissolved).forEach(function (t) {
      counts[t.category] = (counts[t.category] || 0) + 1;
    });
    var best = null, bestN = 0, tie = false;
    Object.keys(counts).forEach(function (k) {
      if (counts[k] > bestN) { best = k; bestN = counts[k]; tie = false; }
      else if (counts[k] === bestN) { tie = true; }
    });
    $('topCategory').textContent =
      best === null ? '\u2014' :
      tie ? 'a tie \u2014 classic' :
      best + ' (' + bestN + ')';
  }

  function renderArchive() {
    archiveList.innerHTML = '';
    state.dissolved.forEach(function (t) {
      var item = document.createElement('div');
      item.className = 'archive-item';
      item.innerHTML =
        '<span class="archive-item-text">' + esc(t.text) + '</span>' +
        (t.check && t.check.tinyStep
          ? '<span class="archive-item-step">\u2713 ' + esc(t.check.tinyStep) + '</span>' : '') +
        '<span class="archive-item-date">' + fmtDate(t.dissolvedAt) + '</span>';
      archiveList.appendChild(item);
    });
    emptyArchive.hidden = state.dissolved.length > 0;
  }

  /* ---- Bedtime Lamp Mode ---- */
  function applyLamp() {
    lampToggle.setAttribute('aria-pressed', state.lampMode ? 'true' : 'false');
    document.body.classList.toggle('lamp', state.lampMode);
  }
  lampToggle.addEventListener('click', function () {
    state.lampMode = !state.lampMode;
    save();
    applyLamp();
    toast(state.lampMode
      ? 'Lamp on. The room leans back a little.'
      : 'Lamp off. Full morning judgment restored.');
  });

  /* ---------------- init ---------------- */
  if (!seeded && state.firstVisit) { /* examples were only seeded on true first visit */ }
  state.firstVisit = false;
  save();
  applyLamp();
  renderThoughts();
  renderLedger();
  renderArchive();
})();
