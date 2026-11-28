Markdown
<div align="center">

# 👻 3AM Brain Spiral 🕯️
### *A cozy, haunting midnight companion book & persistent sticky-note corkboard for when your mind won't quiet down.*

[![Live Demo](https://img.shields.io/badge/🕯️_Live_App-Open_Midnight_Book-2e6f40?style=for-the-badge)](https://reetikeshari274-dotcom.github.io/3am-brain-spiral/)
[![Demo Video](https://img.shields.io/badge/🎬_Video_Demo-Watch_on_YouTube-b84a39?style=for-the-badge)](https://www.youtube.com/watch?v=KvS15MqbBi4)
[![Built with Kiro](https://img.shields.io/badge/👻_Built_with-Kiro_IDE-5c4b8a?style=for-the-badge)](#how-it-was-built-with-kiro)
[![License: MIT](https://img.shields.io/badge/📜_License-MIT-d4a359?style=for-the-badge)](./LICENSE)

*Submitted to **Kiroween 2026** — Category: **Costume Contest***

</div>

---

> *"You replay the awkward silence. You catastrophize the 'Okay.' text. You draft the email, delete it, draft it again.*  
> *3AM Brain Spiral gives that loop somewhere to go: a bedside notebook, a 3-step reality check, and a hold-to-dissolve button for ghosts you've finally talked down."*

---


## 🌙 Why 3AM Brain Spiral?

At 3 AM, small worries and replayed conversations feel ten times heavier than they do in daylight. Most note-taking or mental-wellness apps feel cold, clinical, and sterile when someone is overwhelmed alone at night.

**3AM Brain Spiral** turns your screen into a warm bedside-lamp desk—complete with drifting Kiro-inspired ghosts, an interactive 3D page-turning journal, and a persistent sticky-note corkboard—designed to feel like sitting beside a close friend until you're ready to sleep.

---

## 🕯️ Open it

👉 **Try it live right now:** **[https://reetikeshari274-dotcom.github.io/3am-brain-spiral/](https://reetikeshari274-dotcom.github.io/3am-brain-spiral/)**

No install. No build step. No `npm install`.

3am-brain-spiral/
├── index.html   ← open this in any browser
├── styles.css
└── app.js


**Double-click `index.html`**, or drag it into a browser tab. Everything runs locally; all thoughts and archive data are stored in your browser's `localStorage` and never leave your machine.

---

## 👻 Features

### 1 — Catch a Spiral *(the thought jar)*

Write the looping thought, pick a category, and dial the noise level.

| Category | The flavour |
| :--- | :--- |
| 💬 Social Replay | Re-running every word of a conversation |
| 🚨 What-If Catastrophe | The fridge noise that is definitely a gas leak |
| ✉️ Tiny Task Dread | One email. 90 seconds. Somehow impossible. |
| 🌌 2AM Existential | The void, but make it personal |

Three relatable example thoughts pre-load on first visit so the screen feels alive immediately. A **Clear examples** button appears as long as any examples remain.

---

### 2 — Talk the Ghost Down *(3-step reality-check drawer)*

Click any thought card and a paper-sheet drawer slides in from the right. Three steps:

1. **Name the scream, then the truth** — side-by-side text fields: what your brain screams will happen vs. what will actually happen.
2. **The 5 / 5 test** — toggle pills for "Will this matter in 5 days?" and "5 months?" Answers are remembered if you navigate back.
3. **One tiny step or dissolve it** — type a 2-minute physical step, or hold the **Hold 2 seconds to dissolve ghost** button. The fill bar sweeps across; release early and the ghost laughs at you. Hold the full 2 seconds and the card fades out of the jar with a smooth blur animation and lands in the Quiet Archive.

---

### 3 — Nightstand Ledger & Bedtime Lamp Mode 🪔

A live scoreboard at the bottom of the page:

- 👻 **Active Ghosts** — thoughts still in the jar
- 🕯️ **Dissolved Spirals** — thoughts you've talked down
- 📊 **Most common spiral** — your personal 3AM category leaderboard

The **Bedtime Lamp Mode** toggle in the header warms and dims the entire interface (`brightness + sepia filter`) for late-night use. State survives a page refresh.

---

## 🎯 How `.kiro` steering was used

The `.kiro/steering/product.md` file acts as a persistent design brief that Kiro reads before writing any code. It enforces:

- **Palette** — deep charcoal-espresso (`#161311`), warm amber (`#e89f54`), muted sage (`#7d9b76`), ruled-paper off-white (`#f4ede2`). No purple neon, no sci-fi gradients.
- **Tone** — wry, grounded, empathetic. Copy written like scribbling in a notebook at 2:47 AM, not a SaaS landing page.
- **Technical constraint** — zero external dependencies; a single folder with `index.html`, `styles.css`, and `app.js` only. `localStorage` for persistence.

Because steering files are always included in Kiro's context, these rules applied automatically to every edit without having to re-state them.

---

## 🪝 How `.kiro` hooks are used

### `human-tone-check` (`PostFileSave`)

File: `.kiro/hooks/human-tone-check.json`

Fires automatically every time `index.html` or `app.js` is saved. It scans both files for a list of AI-marketing-slop phrases (`leverage`, `seamless`, `empower`, `revolutionize`, `synergy`, `cutting-edge`, etc.) and prints the offending lines with file name and line number. If nothing is flagged, it confirms the copy is clean.

This keeps the product steering rule enforced at the file-save level — not just at spec time — so copy drift gets caught the moment it's introduced.

Tone check passed: UI copy stays warm, human, and accessible.

or
UI copy tone check flagged possible AI-slop phrases:
index.html:42: Seamlessly capture your thoughts
Rewrite flagged lines to keep the UI copy warm, human, specific, and screen-reader friendly.


---

## 🗂️ Project structure

3am-brain-spiral/
├── index.html                  main app shell, all three feature panels + drawer
├── styles.css                  palette, ruled-paper textures, lamp mode, animations
├── app.js                      state management, all feature logic, localStorage I/O
├── .kiro/
│   ├── steering/
│   │   └── product.md          permanent design brief (palette, tone, tech rules)
│   └── hooks/
│       └── human-tone-check.json   PostFileSave tone guard for UI copy
├── .gitignore
├── LICENSE
└── README.md


---

## 🌐 Browser support & License

Works in any modern browser that supports `localStorage` and CSS custom properties — Chrome, Firefox, Safari, Edge. No polyfills needed.

Released under the **[MIT License](./LICENSE)** for **Kiroween 2026**. 👻🕯️
