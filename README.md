# Gbe Body: The Nigerian Survival & Security Guide

Welcome to the workspace folder of **Gbe Body** (derived from the popular Nigerian slang meaning *"move your body"* or *"be alert/stay active"*). This project is a comprehensive guide and interactive toolkit designed to equip Nigerians with practical, tactical knowledge to survive the complex, multi-layered threat landscape in contemporary Nigeria.

---

## 📁 Workspace Architecture

This folder is designed in strict compliance with the **hybrid-dev** skill, keeping active, secure, and clean assets separated:

```text
Gbe-Body/
├── .gitignore              # Shields local logs/configs from accidental commits
├── index.html              # Main application frame (Immersive UI & Layout)
├── css/
│   └── styles.css          # Premium glassmorphic styling sheet
├── js/
│   └── app.js              # State engine, databases, simulation scripts
├── chapters/               # Raw written chapters of the Gbe Body book (Markdown)
│   ├── chapter_1_threat_landscape.md
│   ├── chapter_2_awareness.md
│   ├── chapter_3_ambush_tactics.md
│   ├── chapter_4_legal_tightrope.md
│   ├── chapter_5_tactical_arsenal.md
│   ├── chapter_6_information_warfare.md
│   ├── chapter_7_home_fortification.md
│   └── chapter_8_emergency_directory.md
└── README.md               # You are here (Workspace documentation)
```

---

## 📖 Book Chapters (Raw Markdown)

If you prefer reading the book in raw markdown or plan to export it as an EPUB/PDF, you can find the complete written manuscripts inside the `/chapters` directory:

1.  **[Chapter 1: The Modern Threat Landscape](file:///data/data/com.termux/files/home/Projects/Gbe-Body/chapters/chapter_1_threat_landscape.md)** - Regional analysis (North, South, East, West), threat typologies (KFR, One-Chance, banditry, cultism), and criminal psychology.
2.  **[Chapter 2: The Art of Multi-Dimensional Awareness](file:///data/data/com.termux/files/home/Projects/Gbe-Body/chapters/chapter_2_awareness.md)** - Adapting Cooper's Color Code of Awareness to Nigeria, situational alertness (go-slow, parks, ATMs), and digital hygiene (SIM PINs, biometrics, social media).
3.  **[Chapter 3: Anatomy of the Ambush: Staged Scenarios & Formats](file:///data/data/com.termux/files/home/Projects/Gbe-Body/chapters/chapter_3_ambush_tactics.md)** - Expressway ambush breakdowns (cow herds, road spikes, windshield egg splats, fake checkpoints), One-Chance bus mechanisms, and social engineering setups.
4.  **[Chapter 4: The Legal Tightrope of Self-Defense](file:///data/data/com.termux/files/home/Projects/Gbe-Body/chapters/chapter_4_legal_tightrope.md)** - Proportional force boundaries (Criminal Code Sections 286-287), Section 403B "Offensive Weapon" definitions, specific legal ratings for weapons, and a de-escalation verbal blueprint for police checkpoints.
5.  **[Chapter 5: Tactical Defensive Arsenal (The Practical Guide)](file:///data/data/com.termux/files/home/Projects/Gbe-Body/chapters/chapter_5_tactical_arsenal.md)** - Tactical analysis of dedicated weapons (pepper spray, stun guns, bats, cutlasses), the power of improvised weapons (tactical pens, tactical flashlights, deodorants), and targeting soft biological weak points (eyes, throat, groin, shins) to buy escape time.
6.  **[Chapter 6: Information Warfare: Handling Old & New Security Data](file:///data/data/com.termux/files/home/Projects/Gbe-Body/chapters/chapter_6_information_warfare.md)** - The S.I.F.T. verification protocol for WhatsApp panic messages, family duress "safe words", live location protocols, and communication hygiene in transit.
7.  **[Chapter 7: Home & Neighborhood Fortification](file:///data/data/com.termux/files/home/Projects/Gbe-Body/chapters/chapter_7_home_fortification.md)** - Low-cost layered defense-in-depth (gravel traps, motion solar lighting, thorny gardening, reinforced door frames/screws), vigilante coordination, and emergency home invasion drills.
8.  **[Chapter 8: The "Gbe Body" Emergency Directory & Checklist](file:///data/data/com.termux/files/home/Projects/Gbe-Body/chapters/chapter_8_emergency_directory.md)** - Pre-travel road travel checks, public transit boarding indicators, compound nightly locks sweeps, and national police command hotlines.

---

## 💻 Web App Features

The root directory contains a **High-Fidelity Single Page Web App** which translates this knowledge into a highly interactive, beautifully styled, and responsive experience. It includes:

1.  **📊 Dashboard Center:** Introduces the "Gbe Body" philosophy, highlighting core statistics and providing quick-access shortcuts to the interactive modules.
2.  **📖 Digital Reader Viewport:** Allows you to read all 8 chapters on any device with a fluid navigation sidebar, clean tables, alerts, and responsive formatting.
3.  **🎮 Interactive Threat Simulator:** Allows you to test your safety reactions on typical Nigerian threats (e.g. One-Chance buses, spiked roads, fake military checkpoints, midnight intruders). Choices provide immediate success/failure tactical feedback.
4.  **🏏 Weapon Analyzer:** Displays detailed specifications of 8 dedicated/improvised self-defense weapons. Includes legal rating in Nigeria, tactical score, pros/cons, deployment guides, and exact verbal phrases to use when questioned by the police.
5.  **📋 Interactive Progress Checklists:** Keeps you accountable by letting you tick off daily/travel security checklists with real-time percentage completion indicators.
6.  **📡 Search-driven Emergency Directory:** Searchable list of police control rooms and security agencies across major Nigerian states, with one-tap dialing and clipboard copy integration.

---

## 🚀 How to Run the App Locally on Android/Termux

Since the web application is lightweight, self-contained, and built using Vanilla HTML, CSS, and JS, it can be loaded instantly with zero external dependencies.

To host it locally in Termux and access it via your phone's browser, choose any of the methods below:

### Option A: Using Python (Simplest)
If you have Python installed in Termux, run:
```bash
cd ~/Projects/Gbe-Body
python -m http.server 8080
```
Then open your phone browser and go to: `http://localhost:8080`

### Option B: Using Node (http-server)
If you have Node.js/npm installed in Termux, run:
```bash
npm install -g http-server
cd ~/Projects/Gbe-Body
http-server -p 8080
```
Then open your phone browser and go to: `http://localhost:8080`

---

> *"Your safety is a contract between you and your environment. Choose preparedness over panic, awareness over distraction, and decisive movement over hesitation."* — **Gbe Body Protocol**
