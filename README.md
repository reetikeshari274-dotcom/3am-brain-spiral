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

## 🌙 Why 3AM Brain Spiral?

At 3 AM, small worries and replayed conversations feel ten times heavier than they do in daylight. Most note-taking or mental-wellness apps feel cold, clinical, and sterile when someone is overwhelmed alone at night.

**3AM Brain Spiral** turns your screen into a warm bedside-lamp desk—complete with drifting Kiro-inspired ghosts, an interactive 3D page-turning journal, and a persistent sticky-note corkboard—designed to feel like sitting beside a close friend until you're ready to sleep.

---

## 🕯️ Features Inside the Midnight Book

| Spread / Section | What You Experience |
| :--- | :--- |
| **✨ 4-Step Walkthrough Modal** | Interactive `Next` / `Skip` onboarding guide so first-time visitors immediately know how to explore the book and corkboard. |
| **📖 Pages 1–2: Best Friend Comfort** | Share what's keeping you awake for warm, non-repetitive empathy, tap **"Feeling like crying / overwhelmed"** for immediate grounding, and get one gentle **"What You Can Do Right Now"** step. |
| **👻 Pages 3–4: Ghost Tap & Breathing** | Pop drifting worry ghosts to quiet racing thoughts and follow a 60-second **4-4-4 breathing orb** (`Inhale 4s · Hold 4s · Exhale 4s`). |
| **🌙 Pages 5–6: Soft Night Truths** | Read calming late-night reminders and complete a relief check-in that dims the bedside lamp when you're ready to rest. |
| **📌 Sticky-Note Corkboard** | Scroll beneath the book to pin recurring thoughts onto color-coded sticky notes (`localStorage`), run a 3-step reality check, and **hold for 2 seconds** to dissolve resolved worries into a Quiet Archive. |

---

## 👻 How It Was Built with Kiro

This project was architected and iterated inside **Kiro IDE** using Kiro's structured agent workflows:

* **🎯 Agent Steering (`.kiro/steering/product.md`):** Enforced a warm bedside-lamp color palette, empathetic human-first copy (zero robotic AI templates), and a zero-dependency vanilla web stack across every iteration.
* **🪝 Agent Hooks (`.kiro/hooks/human-tone-check.kiro.hook`):** Configured an automated file-save hook watching `index.html` and `app.js` to verify warm, accessible language and keyboard usability whenever code is saved.
* **⚡ Iterative Generation in Kiro IDE:** Built and refined the CSS 3D paper-curl page flips, floating ghost animations, and `localStorage` corkboard persistence directly with Kiro.

---

## 🗂️ Project Structure

```text
3am-brain-spiral/
├── .kiro/
│   ├── steering/
│   │   └── product.md                 # Warm tone, palette & zero-dependency steering rules
│   └── hooks/
│       └── human-tone-check.kiro.hook # Automated save hook for human-centric copy & a11y
├── index.html                         # Walkthrough modal, 3-spread book & corkboard markup
├── styles.css                         # Bedside lamp theme, 3D page-turn curls & floating ghosts
├── app.js                             # Companion comfort engine, breathing orb & localStorage board
├── LICENSE                            # MIT Open Source License
└── README.md                          # You are here 👻
🚀 Try It Live or Run Locally
Option 1: Open Instantly in Your Browser
👉 Launch 3AM Brain Spiral Live

Option 2: Run Locally (Zero Dependencies)
Clone the repository:

Bash
git clone [https://github.com/reetikeshari274-dotcom/3am-brain-spiral.git](https://github.com/reetikeshari274-dotcom/3am-brain-spiral.git)
cd 3am-brain-spiral
Open index.html directly in Chrome, Edge, or Firefox—no npm install, servers, or API keys required.

📜 License
Released under the MIT License. Built with care, warm lamp light, and friendly ghosts for Kiroween 2026. 🕯️👻


---

### How to Update Your `README.md` on GitHub in 30 Seconds

1. Open `[https://github.com/reetikeshari274-dotcom/3am-brain-spiral](https://github.com/reetikeshari274-dotcom/3am-brain-spiral)` and click **`README.md`** in the file list.
2. Click the **pencil icon (`✏️` Edit this file)** in the top-right corner of the file viewer.
3. Select all old text (`Ctrl + A`), delete it, and paste the new Markdown above (`Ctrl + V`).
4. Click the green **`Commit changes...`** button → **`Commit changes`**.

*(Note: Updating `README.md` only updates your documentation page—it won't affect your YouTube video or break your live GitHub Pages app!)*
