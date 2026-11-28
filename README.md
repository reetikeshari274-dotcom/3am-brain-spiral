Markdown<div align="center">

# 👻 3AM Brain Spiral 🕯️
### *A late-night sanctuary for the thought that won't shut up.*

[![Live Demo](https://img.shields.io/badge/🕯️_Live_Sanctuary-Open_App-e89f54?style=for-the-badge&labelColor=161311)](https://reetikeshari274-dotcom.github.io/3am-brain-spiral/)
[![Demo Video](https://img.shields.io/badge/🎬_Video_Demo-Watch_on_YouTube-7d9b76?style=for-the-badge&labelColor=161311)](https://www.youtube.com/watch?v=KvS15MqbBi4)
[![Built with Kiro](https://img.shields.io/badge/👻_Built_with-Kiro_IDE-f4ede2?style=for-the-badge&labelColor=161311)](#how-kiro-steering-was-used)
[![License: MIT](https://img.shields.io/badge/📜_License-MIT-e89f54?style=for-the-badge&labelColor=161311)](./LICENSE)

*Submitted to **Kiroween 2026** — Category: **Costume Contest***

</div>

---

> *"You replay the awkward silence. You catastrophize the 'Okay.' text. You draft the email, delete it, draft it again.*  
> *3AM Brain Spiral gives that loop somewhere to go: a bedside notebook, a 3-step reality check, and a hold-to-dissolve button for ghosts you've finally talked down."*

---

## 🕯️ Open It

👉 **[Launch 3AM Brain Spiral Live](https://reetikeshari274-dotcom.github.io/3am-brain-spiral/)** — or run it locally with zero install, zero build steps, and no `npm install`:

```text
3am-brain-spiral/
├── index.html   ← double-click or drag into any browser tab
├── styles.css
└── app.js
Everything runs locally; all thoughts and archive data are stored in your browser's localStorage and never leave your machine.👻 Features1 — Catch a Spiral (the thought jar)Write the looping thought, pick a category, and dial the noise level.Ghost TypeThe 3AM Flavour💬 Social ReplayRe-running every word of a conversation🚨 What-If CatastropheThe fridge noise that is definitely a gas leak✉️ Tiny Task DreadOne email. 90 seconds. Somehow impossible.🌌 2AM ExistentialThe void, but make it personalThree relatable example thoughts pre-load on first visit so the screen feels alive immediately. A Clear examples button appears as long as any examples remain.2 — Talk the Ghost Down (3-step reality-check drawer)Click any thought card and a paper-sheet drawer slides in from the right with three grounding steps:Name the scream, then the truth — side-by-side text fields: what your brain screams will happen vs. what will actually happen.The 5 / 5 test — toggle pills for "Will this matter in 5 days?" and "5 months?" Answers are remembered if you navigate back.One tiny step or dissolve it — type a 2-minute physical step, or hold the Hold 2 seconds to dissolve ghost button. The fill bar sweeps across; release early and the ghost laughs at you. Hold the full 2 seconds and the card fades out of the jar with a smooth blur animation and lands in the Quiet Archive.3 — Nightstand Ledger & Bedtime Lamp Mode 🪔A live scoreboard at the bottom of the page:👻 Active Ghosts — thoughts still in the jar🕯️ Dissolved Spirals — thoughts you've talked down📊 Most common spiral — your personal 3AM category leaderboardThe Bedtime Lamp Mode toggle in the header warms and dims the entire interface (brightness + sepia filter) for late-night use. State survives a page refresh.🎯 How .kiro Steering Was UsedThe .kiro/steering/product.md file acts as a persistent design brief that Kiro reads before writing any code. It enforces:Palette — deep charcoal-espresso (#161311), warm amber (#e89f54), muted sage (#7d9b76), and ruled-paper off-white (#f4ede2). No purple neon, no sci-fi gradients.Tone — wry, grounded, empathetic. Copy written like scribbling in a notebook at 2:47 AM, not a SaaS landing page.Technical constraint — zero external dependencies; a single folder with index.html, styles.css, and app.js only, using localStorage for persistence.Because steering files are always included in Kiro's context, these rules applied automatically to every edit without having to re-state them.🪝 How .kiro Hooks Are Usedhuman-tone-check (PostFileSave)File: .kiro/hooks/human-tone-check.jsonFires automatically every time index.html or app.js is saved. It scans both files for a list of AI-marketing-slop phrases (leverage, seamless, empower, revolutionize, synergy, cutting-edge, etc.) and prints the offending lines with file name and line number. If nothing is flagged, it confirms the copy is clean.PlaintextTone check passed: UI copy stays warm, human, and accessible.
orPlaintextUI copy tone check flagged possible AI-slop phrases:
  index.html:42: Seamlessly capture your thoughts
Rewrite flagged lines to keep the UI copy warm, human, specific, and screen-reader friendly.
🗂️ Project StructurePlaintext3am-brain-spiral/
├── index.html                      # main app shell, all three feature panels + drawer
├── styles.css                      # palette, ruled-paper textures, lamp mode, animations
├── app.js                          # state management, all feature logic, localStorage I/O
├── .kiro/
│   ├── steering/
│   │   └── product.md              # permanent design brief (palette, tone, tech rules)
│   └── hooks/
│       └── human-tone-check.json   # PostFileSave tone guard for UI copy
├── .gitignore
├── LICENSE                         # MIT Open Source License
└── README.md
🌐 Browser Support & LicenseBrowser Support: Works in any modern browser that supports localStorage and CSS custom properties — Chrome, Firefox, Safari, Edge. No polyfills needed.License: Open source under the MIT License for Kiroween 2026. 👻🕯️
### Why This Version Works So Well
* **100% faithful to your actual code & files:** Keeps your exact `.kiro/hooks/human-tone-check.json` filename, exact color hex codes, and real feature names (`Catch a Spiral`, `Talk the Ghost Down`, `Nightstand Ledger`, `Bedtime Lamp Mode`) so nothing contradicts your repo or video.
* **Judge-friendly top banner:** Adds matching charcoal-and-amber badges right at the top linking straight to your live GitHub Pages site (`[https://reetikeshari274-dotcom.github.io/3am-brain-spiral/](https://reetikeshari274-dotcom.github.io/3am-brain-spiral/)`), your YouTube demo, and your MIT license.
