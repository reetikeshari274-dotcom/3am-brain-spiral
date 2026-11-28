const NOTES_STORAGE_KEY = '3am_corkboard_notes_v1';

const GUIDE_STEPS = [
  {
    icon: '🫂👻',
    title: 'Like a best friend sitting with you at 3 AM',
    desc: 'Tell me what’s hurting or spinning in your head. I’ll console you honestly, never repeat the same canned line, and give you a calm step.'
  },
  {
    icon: '📖✨',
    title: 'Flip Through Open Book Pages',
    desc: 'Use "Next Page / Previous Page" or corner turn tags to flip between Best Friend Comfort, Ghost Tap Reset, and Soft Night Truths.'
  },
  {
    icon: '📌💾',
    title: 'Scroll Down to Pin & Save Sticky Notes',
    desc: 'Below the book is your persistent corkboard—pin looping thoughts onto sticky notes, reality-check them, or hold 2s to dissolve them.'
  },
  {
    icon: '💧🤍',
    title: 'Instant Comfort When You’re Crying',
    desc: 'Tap the soft pink button at the top anytime tears feel close or everything feels too heavy.'
  }
];

const FLOATING_GHOST_ITEMS = [
  { glyph: '👻', tag: '3AM pal', left: '4%', top: '16%', dur: '17s', size: '1.85rem' },
  { glyph: '👻', tag: 'still here', left: '89%', top: '22%', dur: '21s', size: '1.7rem' },
  { glyph: '👻', tag: 'breathe', left: '6%', top: '68%', dur: '23s', size: '1.65rem' },
  { glyph: '👻', tag: 'no rush', left: '90%', top: '66%', dur: '19s', size: '1.9rem' },
  { glyph: '🕯️', tag: 'warm light', left: '48%', top: '91%', dur: '25s', size: '1.45rem' }
];

const COMFORT_BANK = {
  crying: {
    consoles: [
      'Hey… come here for a second. 🫂💧 If tears are coming out right now, let them fall. Holding everything inside at 3 AM hurts way more—crying is just your heart letting out weight it has carried all day.',
      'I’m so sorry it hurts this much tonight. 🥺🤍 You don’t have to act strong, smile, or have everything figured out right now. Just let yourself feel what you feel without beating yourself up.',
      'Take a slow breath with me. 🕯️💧 When you’re crying alone at night, everything feels ten times sadder—but you are not broken, and this heavy ache will not stay this sharp forever.'
    ],
    actions: [
      'Grab a tissue, drink a few sips of cool water, and unclench your jaw. You don’t need to solve anything in the next 5 minutes—just let the tears come and go. 💧🌿',
      'Put your hand over your chest or hold a pillow, breathe in for 4 seconds, and breathe out slowly. Right now, your only job is to be gentle with yourself. 🫂🕯️'
    ],
    followups: ['I feel a little softer now 🤍', 'Still crying / super heavy 😭', 'Let’s do 60s breathing 🌬️']
  },
  replay: {
    consoles: [
      'Ugh, I know that feeling so well. 🔁😵‍💫 When your mind gets stuck replaying a scene or word over and over, it’s not telling you the future—it’s just an exhausted brain trying to rewind tape.',
      'You’re not crazy for overthinking it, even if it’s driving you nuts right now. 🧠🌀 Late at night, our brains replay moments with a magnifying glass and make them look way worse than they are.'
    ],
    actions: [
      'Tell that looping thought: "I’ve already replayed you enough for tonight." Flip to Page 3 and tap the floating worry ghosts to break the loop. 👻✨',
      'Scroll down and pin the thought onto your sticky-note corkboard so it leaves your head and sits on paper until morning. 📌🌙'
    ],
    followups: ['It keeps coming back 🔁', 'What if I embarrassed myself? 😳', 'Help me distract my mind 👻']
  },
  lonely: {
    consoles: [
      'Midnight loneliness hits different, doesn’t it? 🌧️🥀 Even when people exist around you in life, 3 AM can make the room feel way too quiet and heavy. Your feelings make complete sense.',
      'I’m right here in your corner tonight. 🫂🌙 Feeling alone doesn’t mean nobody cares—it just means right now you’re craving warmth, closeness, and someone who actually understands.'
    ],
    actions: [
      'Wrap up in a cozy blanket or hoodie and message a close friend a simple "Hey, hope you’re doing okay" for tomorrow—even a tiny connection helps ease that hollow feeling. 🤍📱',
      'Read Page 5’s comfort notes slowly and remind yourself: one lonely night is a moment in time, not the story of your whole life. 🌟🕯️'
    ],
    followups: ['I miss feeling understood 🥀', 'Why does night feel so empty? 🌙', 'Read a comfort note 🌟']
  },
  pressure: {
    consoles: [
      'Hey, pause for a second. ⚡😰 Looking at exams, tasks, or your future at 3 AM while exhausted makes every single step look like a giant mountain. You’re carrying too much at once.',
      'It’s totally okay to feel overwhelmed when pressure piles up. 🌪️📚 Your brain is panicking because it’s tired—not because you’re incapable of handling things.'
    ],
    actions: [
      'Pick just ONE tiny task for tomorrow morning—nothing more. Give yourself permission to leave the rest of the mountain for when you have daylight and sleep. 🌱☀️',
      'Close the study tabs or notes for tonight. Pushing through exhaustion at 3 AM drains your confidence without actually helping you win. 🕯️💤'
    ],
    followups: ['I’m scared of falling behind 📚', 'What if tomorrow goes bad? 😰', 'Okay, I’ll take one step 🌱']
  },
  hurt: {
    consoles: [
      'That sting when someone’s tone, text, or silence feels off is real. 💔😶 You’re allowed to feel hurt—don’t gaslight yourself into pretending it didn’t bother you.',
      'When someone acts distant or sharp, it’s so easy to blame yourself first. 😔💬 Sometimes people are distracted, stressed, or bad at communicating—it isn’t always about your worth.'
    ],
    actions: [
      'Don’t send a long text or react while your heart is aching tonight. Sleep on it first so you don’t regret words written in pain. 🕊️🌙',
      'Ask yourself gently: "If my best friend came to me with this exact text or situation, what would I tell them?" Give yourself that same kindness. 🫂🤍'
    ],
    followups: ['I keep blaming myself 😔', 'They barely replied 💬', 'Feeling a bit calmer now 🌿']
  },
  general: {
    consoles: [
      'I’m listening to you, truly. 🫂🕯️ When your mind is tangled up at night, you don’t have to explain it perfectly—just tell me what’s pinching your heart the most right now.',
      'Hey, take a breath—you don’t have to carry all of this alone in silence. 🌙🤍 What happened today or what’s swirling around in your head right now?',
      'That restless, heavy feeling in your head is exhausting. 😔✨ I’m right here with you—what feels the most overwhelming at this exact second?'
    ],
    actions: [
      'Try naming it in three words (like "tired + worried" or "hurt + confused"), or scroll down and pin it to your corkboard so you can let it go. 📌🕯️',
      'If your thoughts won’t slow down, flip to Page 3 to tap drifting worry ghosts or Page 4 for 60 seconds of slow breathing. 👻🌬️'
    ],
    followups: ['I feel drained & restless 😴', 'Something hurt me today 💔', 'Let’s try Page 3 ghosts 👻']
  }
};

const BUBBLE_TEXTS = [
  '👻 “Did I sound awkward?”',
  '👻 “What if tomorrow goes wrong?”',
  '👻 “Everyone else is ahead”',
  '👻 “Why can’t I sleep yet?”',
  '👻 “Why did they act distant?”',
  '👻 “I’m behind on everything”'
];

const FRIEND_QUOTES = [
  '“At 3 AM, your tired mind turns tiny cracks into giant walls. You don’t have to fix your whole life tonight—just let yourself breathe and rest. 🌙🤍”',
  '“If you’re crying or hurting right now, that doesn’t mean you’re weak—it means you’ve been trying hard. Even rain needs a cloud to fall from. 💧🌈”',
  '“You don’t owe the world perfection at midnight. Be as gentle with yourself tonight as you would be with a best friend sitting next to you. 🫂🕯️”',
  '“Bad nights happen even to strong, caring people. Tomorrow morning brings fresher air and clearer eyes—let tonight be a soft landing. ✨🌿”'
];

const SPREAD_NAMES = [
  'Pages 1–2 • Best Friend Comfort & Action Step',
  'Pages 3–4 • Ghost Tap Reset & Gentle Breath',
  'Pages 5–6 • Soft Night Truths & Relief Check'
];

const DEFAULT_PINNED_NOTES = [
  {
    id: 'note-1',
    text: "Why did I say 'you too' when the delivery person said enjoy your food?",
    category: 'Social Replay',
    noise: 3,
    worstCase: 'They will remember my awkwardness forever.',
    realCase: 'They already forgot five seconds later.',
    horizon: 'Not at all',
    dissolved: false,
    time: '2:42 AM'
  },
  {
    id: 'note-2',
    text: 'They replied "Okay." with a period. Are they secretly mad at me?',
    category: 'What-If Catastrophe',
    noise: 4,
    worstCase: 'Everything between us is ruined.',
    realCase: 'They were probably busy or typing with one hand.',
    horizon: '5 days',
    dissolved: false,
    time: '3:04 AM'
  }
];

let currentSpread = 1;
let guideIndex = 0;
let poppedTotal = 0;
let quoteIndex = 0;
let breathTimer = null;
let breathRunning = false;
let lastUsedMap = {};
let pinnedNotes = [];
let corkTab = 'pinned';
let activeNoteId = null;

// Floating Kiro Ghosts
function renderFloatingGhosts() {
  const layer = document.getElementById('floatingGhostsLayer');
  layer.innerHTML = '';
  FLOATING_GHOST_ITEMS.forEach((g, i) => {
    const el = document.createElement('div');
    el.className = 'ambient-ghost';
    el.style.left = g.left;
    el.style.top = g.top;
    el.style.setProperty('--dur', g.dur);
    el.style.setProperty('--size', g.size);
    el.style.animationDelay = `${i * -2.8}s`;
    el.innerHTML = `<span class="ghost-glyph">${g.glyph}</span><span class="ghost-tag">${g.tag}</span>`;
    layer.appendChild(el);
  });
}
renderFloatingGhosts();

const ghostToggleBtn = document.getElementById('ghostToggleBtn');
ghostToggleBtn.addEventListener('click', () => {
  const hidden = document.body.classList.toggle('ghosts-hidden');
  ghostToggleBtn.textContent = hidden ? '👻 Ghosts: Off' : '👻 Ghosts: Floating';
});

// Guide Pop-up
const guideBackdrop = document.getElementById('guideBackdrop');
function drawGuide() {
  const item = GUIDE_STEPS[guideIndex];
  document.getElementById('guideStepTag').textContent = `Step ${guideIndex + 1} of ${GUIDE_STEPS.length}`;
  document.getElementById('guideIcon').textContent = item.icon;
  document.getElementById('guideTitle').textContent = item.title;
  document.getElementById('guideDesc').textContent = item.desc;
  document.getElementById('prevGuideBtn').style.visibility = guideIndex === 0 ? 'hidden' : 'visible';
  document.getElementById('nextGuideBtn').textContent = guideIndex === GUIDE_STEPS.length - 1 ? 'Start Talking 🫂✦' : 'Next →';
  document.getElementById('guideDots').innerHTML = GUIDE_STEPS.map((_, i) =>
    `<span class="${i === guideIndex ? 'active' : ''}"></span>`
  ).join('');
}

function openGuide() { guideIndex = 0; drawGuide(); guideBackdrop.classList.remove('hidden'); }
function closeGuide() { guideBackdrop.classList.add('hidden'); }

document.getElementById('nextGuideBtn').addEventListener('click', () => {
  if (guideIndex < GUIDE_STEPS.length - 1) { guideIndex++; drawGuide(); } else { closeGuide(); }
});
document.getElementById('prevGuideBtn').addEventListener('click', () => {
  if (guideIndex > 0) { guideIndex--; drawGuide(); }
});
document.getElementById('skipGuideBtn').addEventListener('click', closeGuide);
document.getElementById('openGuideBtn').addEventListener('click', openGuide);

// Book Page Turn Animation
const pageTurnSheet = document.getElementById('pageTurnSheet');
function goToSpread(target) {
  if (target < 1 || target > 3 || target === currentSpread) return;
  const direction = target > currentSpread ? 'next' : 'prev';

  pageTurnSheet.classList.remove('turning-next', 'turning-prev');
  void pageTurnSheet.offsetWidth;
  pageTurnSheet.classList.add(direction === 'next' ? 'turning-next' : 'turning-prev');

  setTimeout(() => {
    document.getElementById(`spread-${currentSpread}`).classList.add('hidden-spread');
    document.getElementById(`spread-${currentSpread}`).classList.remove('active-spread');

    currentSpread = target;
    document.getElementById(`spread-${currentSpread}`).classList.remove('hidden-spread');
    document.getElementById(`spread-${currentSpread}`).classList.add('active-spread');

    document.getElementById('spreadIndicator').textContent = SPREAD_NAMES[currentSpread - 1];
    document.getElementById('prevSpreadBtn').disabled = currentSpread === 1;
    document.getElementById('nextSpreadBtn').disabled = currentSpread === 3;
  }, 250);
}

document.getElementById('prevSpreadBtn').addEventListener('click', () => goToSpread(currentSpread - 1));
document.getElementById('nextSpreadBtn').addEventListener('click', () => goToSpread(currentSpread + 1));
document.getElementById('turnRightCorner1').addEventListener('click', () => goToSpread(2));
document.getElementById('turnLeftCorner2').addEventListener('click', () => goToSpread(1));
document.getElementById('turnRightCorner2').addEventListener('click', () => goToSpread(3));
document.getElementById('turnLeftCorner3').addEventListener('click', () => goToSpread(2));

// Best Friend Comfort Engine
const chatStream = document.getElementById('chatStream');
const actionPlanText = document.getElementById('actionPlanText');
const followUpChips = document.getElementById('followUpChips');

function pushBubble(text, who = 'friend') {
  const div = document.createElement('div');
  div.className = `bubble ${who}`;
  div.textContent = text;
  chatStream.appendChild(div);
  chatStream.scrollTop = chatStream.scrollHeight;
}

function detectTopic(msg) {
  const m = msg.toLowerCase();
  if (m.includes('cry') || m.includes('crying') || m.includes('tears') || m.includes('broken') || m.includes('sobbing')) return 'crying';
  if (m.includes('replay') || m.includes('overthink') || m.includes('loop') || m.includes('rewind') || m.includes('embarrass')) return 'replay';
  if (m.includes('lonel') || m.includes('alone') || m.includes('empty') || m.includes('miss')) return 'lonely';
  if (m.includes('tomorrow') || m.includes('future') || m.includes('exam') || m.includes('study') || m.includes('work') || m.includes('stress') || m.includes('behind') || m.includes('scared')) return 'pressure';
  if (m.includes('hurt') || m.includes('reply') || m.includes('distant') || m.includes('attitude') || m.includes('blame') || m.includes('rude') || m.includes('silence')) return 'hurt';
  return 'general';
}

function pickNonRepeating(arr, key) {
  if (!arr.length) return '';
  if (arr.length === 1) return arr[0];
  const prevIdx = lastUsedMap[key] ?? -1;
  const nextIdx = (prevIdx + 1) % arr.length;
  lastUsedMap[key] = nextIdx;
  return arr[nextIdx];
}

function buildPersonalTouch(userText) {
  const clean = userText.trim();
  if (clean.length > 0 && clean.length <= 90) {
    return `Hearing you say "${clean}" makes me want to sit right next to you and help unpack it. `;
  }
  return '';
}

function respondAsBestFriend(userText) {
  pushBubble(userText, 'me');
  const topic = detectTopic(userText);
  const pack = COMFORT_BANK[topic];
  const baseConsole = pickNonRepeating(pack.consoles, topic + '_c');
  const touch = buildPersonalTouch(userText);
  const finalConsole = touch && !baseConsole.startsWith('Hey') ? touch + baseConsole : baseConsole;
  const actionStep = pickNonRepeating(pack.actions, topic + '_a');

  setTimeout(() => {
    pushBubble(finalConsole, 'friend');
    actionPlanText.textContent = actionStep;

    followUpChips.innerHTML = '';
    pack.followups.forEach(label => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'followup-btn';
      btn.textContent = label;
      btn.addEventListener('click', () => {
        if (label.includes('Page 3') || label.includes('ghost') || label.includes('distract') || label.includes('breathing')) {
          goToSpread(2);
        } else if (label.includes('comfort note') || label.includes('Page 5')) {
          goToSpread(3);
        } else {
          respondAsBestFriend(label);
        }
      });
      followUpChips.appendChild(btn);
    });
  }, 300);
}

document.getElementById('friendChatForm').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('userMessageInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  respondAsBestFriend(text);
});

document.querySelectorAll('.sit-chip').forEach(chip => {
  chip.addEventListener('click', () => respondAsBestFriend(chip.dataset.sit));
});

document.getElementById('cryButton').addEventListener('click', () => {
  goToSpread(1);
  respondAsBestFriend('I feel like crying and everything feels so heavy tonight 😭💧');
});

pushBubble(
  'Hey bestie, I’m right here with you. 🫂🕯️ Tell me what’s going on in your head—did someone hurt you, are you stressed, or does your heart just feel heavy tonight?',
  'friend'
);
followUpChips.innerHTML = ['I feel like crying 😭', 'My mind won’t stop 🌀', 'I feel lonely tonight 🥀'].map(t =>
  `<button type="button" class="followup-btn">${t}</button>`
).join('');
followUpChips.querySelectorAll('.followup-btn').forEach(btn => {
  btn.addEventListener('click', () => respondAsBestFriend(btn.textContent));
});

// Spread 2: Pop Worry Ghosts
const bubbleArena = document.getElementById('bubbleArena');
function createBubbles() {
  bubbleArena.querySelectorAll('.worry-bubble').forEach(b => b.remove());
  BUBBLE_TEXTS.forEach((txt, idx) => {
    const bubble = document.createElement('button');
    bubble.type = 'button';
    bubble.className = 'worry-bubble';
    bubble.textContent = `${txt} • tap`;
    bubble.style.left = `${10 + ((idx * 25) % 66)}%`;
    bubble.style.top = `${52 + ((idx * 44) % 195)}px`;

    bubble.addEventListener('click', () => {
      bubble.classList.add('popped');
      poppedTotal++;
      document.getElementById('poppedCount').textContent = poppedTotal;
      setTimeout(() => bubble.remove(), 300);
    });

    bubbleArena.appendChild(bubble);
  });
}
document.getElementById('refillBubblesBtn').addEventListener('click', createBubbles);
createBubbles();

// Spread 2: Breathing Circle
const breathCircle = document.getElementById('breathCircle');
const breathWord = document.getElementById('breathWord');
const breathHint = document.getElementById('breathHint');
const startBreathBtn = document.getElementById('startBreathBtn');

function resetBreath() {
  breathRunning = false;
  clearInterval(breathTimer);
  breathCircle.classList.remove('big');
  breathWord.textContent = 'Ready 🕯️';
  breathHint.textContent = '4 sec breathe in slowly • 4 sec breathe out & drop your shoulders';
  startBreathBtn.textContent = '▶ Start Breathing 🌬️';
}

startBreathBtn.addEventListener('click', () => {
  if (breathRunning) { resetBreath(); return; }
  breathRunning = true;
  startBreathBtn.textContent = '⏸ Pause 🕯️';
  let phase = 0;
  const tick = () => {
    if (phase % 2 === 0) {
      breathCircle.classList.add('big');
      breathWord.textContent = 'Breathe In 🌱';
      breathHint.textContent = 'Slowly in through your nose… (4s)';
    } else {
      breathCircle.classList.remove('big');
      breathWord.textContent = 'Let Out 🍃';
      breathHint.textContent = 'Gently out as your shoulders soften… (4s)';
    }
    phase++;
  };
  tick();
  breathTimer = setInterval(tick, 4000);
});

// Spread 3: Quotes & Relief Check
function drawQuote() {
  document.getElementById('friendQuote').textContent = FRIEND_QUOTES[quoteIndex];
}
document.getElementById('nextQuoteBtn').addEventListener('click', () => {
  quoteIndex = (quoteIndex + 1) % FRIEND_QUOTES.length;
  drawQuote();
});
document.getElementById('prevQuoteBtn').addEventListener('click', () => {
  quoteIndex = (quoteIndex - 1 + FRIEND_QUOTES.length) % FRIEND_QUOTES.length;
  drawQuote();
});

const moodResultMsg = document.getElementById('moodResultMsg');
document.querySelectorAll('.relief-option').forEach(btn => {
  btn.addEventListener('click', () => {
    const mood = btn.dataset.mood;
    if (mood === 'lighter') {
      moodResultMsg.textContent = 'Even a tiny bit of relief is a big win tonight. 🌿🤍 Let your mind rest—you don’t have to carry everything at once.';
    } else if (mood === 'still-stuck') {
      moodResultMsg.textContent = 'That’s completely okay—heavy feelings take time. 🫂✨ Flipping back to Page 1 so we can take it one small thought at a time.';
      setTimeout(() => goToSpread(1), 700);
    } else {
      document.body.classList.add('lamp-dimmed');
      lampSwitch.textContent = '☀️ Warm Lamp';
      moodResultMsg.textContent = 'Lamp turned down low. 🕯️😴 Set your phone aside or rest your eyes whenever you’re ready—you did enough tonight.';
    }
  });
});

// Dim Lamp Toggle
const lampSwitch = document.getElementById('lampSwitch');
lampSwitch.addEventListener('click', () => {
  const dimmed = document.body.classList.toggle('lamp-dimmed');
  lampSwitch.textContent = dimmed ? '☀️ Warm Lamp' : '🕯️ Dim Lamp';
});

// SECTION 2: Pinned Sticky-Note Corkboard (Saved in localStorage)
function loadNotes() {
  const raw = localStorage.getItem(NOTES_STORAGE_KEY);
  if (raw) {
    pinnedNotes = JSON.parse(raw);
  } else {
    pinnedNotes = [...DEFAULT_PINNED_NOTES];
    saveNotes();
  }
}

function saveNotes() {
  localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(pinnedNotes));
}

function getNoteClass(cat) {
  if (cat === 'What-If Catastrophe') return 'cat-catastrophe';
  if (cat === 'Tiny Task Dread') return 'cat-dread';
  if (cat === '2AM Existential') return 'cat-existential';
  return '';
}

function escapeText(str) {
  return str.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderCorkboard() {
  const active = pinnedNotes.filter(n => !n.dissolved);
  const archived = pinnedNotes.filter(n => n.dissolved);

  document.getElementById('awakeStat').textContent = active.length;
  document.getElementById('dissolvedStat').textContent = archived.length;
  document.getElementById('pinnedTabCount').textContent = active.length;
  document.getElementById('archiveTabCount').textContent = archived.length;

  if (pinnedNotes.length === 0) {
    document.getElementById('triggerStat').textContent = '—';
  } else {
    const counts = {};
    pinnedNotes.forEach(n => { counts[n.category] = (counts[n.category] || 0) + 1; });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
    document.getElementById('triggerStat').textContent = top.split(' ')[0];
  }

  const list = corkTab === 'pinned' ? active : archived;
  const grid = document.getElementById('stickyCardsGrid');

  if (list.length === 0) {
    grid.innerHTML = `<p style="color:#cbbba8; font-size:0.86rem; grid-column:1/-1; padding:1.5rem 0;">${
      corkTab === 'pinned' ? 'No pinned thoughts right now. Use the left notebook pad whenever you want to save one! 📌' : 'No dissolved ghosts yet. Click any pinned note and hold the dissolve button to let it go. 👻'
    }</p>`;
    return;
  }

  grid.innerHTML = list.map(n => `
    <article class="sticky-note ${getNoteClass(n.category)}" data-id="${n.id}">
      <div class="red-pin" aria-hidden="true"></div>
      <div class="note-top">
        <span>${n.category}</span>
        <span>Vol ${n.noise}/5</span>
      </div>
      <p class="note-body">“${escapeText(n.text)}”</p>
      <div class="note-bottom">
        <span>🕒 ${n.time}</span>
        <span>${n.dissolved ? '🌿 Dissolved' : 'Reality check →'}</span>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.sticky-note').forEach(card => {
    card.addEventListener('click', () => openRitualModal(card.dataset.id));
  });
}

const noiseRangeInput = document.getElementById('noiseRangeInput');
noiseRangeInput.addEventListener('input', () => {
  document.getElementById('noiseValLabel').textContent = `${noiseRangeInput.value}/5`;
});

document.getElementById('pinNoteForm').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('pinThoughtInput');
  const val = input.value.trim();
  if (!val) return;

  pinnedNotes.unshift({
    id: 'note-' + Date.now(),
    text: val,
    category: document.getElementById('pinCategorySelect').value,
    noise: Number(noiseRangeInput.value),
    worstCase: '',
    realCase: '',
    horizon: '5 days',
    dissolved: false,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });
  saveNotes();
  input.value = '';
  corkTab = 'pinned';
  document.getElementById('showPinnedTab').classList.add('active');
  document.getElementById('showArchiveTab').classList.remove('active');
  renderCorkboard();
});

document.getElementById('showPinnedTab').addEventListener('click', () => {
  corkTab = 'pinned';
  document.getElementById('showPinnedTab').classList.add('active');
  document.getElementById('showArchiveTab').classList.remove('active');
  renderCorkboard();
});

document.getElementById('showArchiveTab').addEventListener('click', () => {
  corkTab = 'archive';
  document.getElementById('showArchiveTab').classList.add('active');
  document.getElementById('showPinnedTab').classList.remove('active');
  renderCorkboard();
});

// Reality Check Modal for Sticky Notes
const ritualBackdrop = document.getElementById('ritualBackdrop');
const worstCaseInput = document.getElementById('worstCaseInput');
const realCaseInput = document.getElementById('realCaseInput');

function openRitualModal(id) {
  const note = pinnedNotes.find(n => n.id === id);
  if (!note) return;
  activeNoteId = id;
  document.getElementById('ritualCategoryTag').textContent = `${note.category} • Noise ${note.noise}/5`;
  document.getElementById('ritualThoughtTitle').textContent = `“${note.text}”`;
  worstCaseInput.value = note.worstCase || '';
  realCaseInput.value = note.realCase || '';
  document.querySelectorAll('.pill-choice').forEach(b => {
    b.classList.toggle('selected', b.dataset.horizon === (note.horizon || '5 days'));
  });
  ritualBackdrop.classList.remove('hidden');
}

document.querySelectorAll('.pill-choice').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pill-choice').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
});

document.getElementById('saveNotesBtn').addEventListener('click', () => {
  const note = pinnedNotes.find(n => n.id === activeNoteId);
  if (!note) return;
  note.worstCase = worstCaseInput.value.trim();
  note.realCase = realCaseInput.value.trim();
  const sel = document.querySelector('.pill-choice.selected');
  if (sel) note.horizon = sel.dataset.horizon;
  saveNotes();
  ritualBackdrop.classList.add('hidden');
  renderCorkboard();
});

document.getElementById('closeRitualBtn').addEventListener('click', () => {
  ritualBackdrop.classList.add('hidden');
});

const dissolveHoldBtn = document.getElementById('dissolveHoldBtn');
const holdFill = document.getElementById('holdFill');
let holdTimer = null;
let holdPct = 0;

function startDissolveHold() {
  holdPct = 0;
  holdTimer = setInterval(() => {
    holdPct += 5;
    holdFill.style.width = `${holdPct}%`;
    if (holdPct >= 100) {
      clearInterval(holdTimer);
      holdFill.style.width = '0%';
      const note = pinnedNotes.find(n => n.id === activeNoteId);
      if (note) {
        note.worstCase = worstCaseInput.value.trim();
        note.realCase = realCaseInput.value.trim();
        note.dissolved = true;
        saveNotes();
      }
      ritualBackdrop.classList.add('hidden');
      renderCorkboard();
    }
  }, 80);
}

function stopDissolveHold() {
  clearInterval(holdTimer);
  holdPct = 0;
  holdFill.style.width = '0%';
}

dissolveHoldBtn.addEventListener('mousedown', startDissolveHold);
dissolveHoldBtn.addEventListener('touchstart', startDissolveHold);
dissolveHoldBtn.addEventListener('mouseup', stopDissolveHold);
dissolveHoldBtn.addEventListener('mouseleave', stopDissolveHold);
dissolveHoldBtn.addEventListener('touchend', stopDissolveHold);

loadNotes();
renderCorkboard();
openGuide();