# Autonomous Networks Atlas

A visual walk through Autonomous Networks, from first principles to Level 4. It is a web app for phones, tablets, laptops and large screens. It can be installed and works offline.

- **Zoom:** wheel, trackpad, pinch, double click, the + and − buttons, or the keys + − 0. Come closer and small labels name the parts. Drag to turn. Move with two fingers, the right mouse button, or Shift and drag.
- **Explain:** reads the step aloud, tells how to read the picture, and lights up each part while it is named. **Listen** does the same on every page. It uses the voice of the device. Without a voice it shows captions.

**Open it:** https://amilawjsr.github.io/autonomous-networks-atlas/

## Install on iPhone

1. Open the link in **Safari**.
2. Tap **Share**, then **Add to Home Screen**, then **Add**.
3. Start learning from the new icon. The installed app keeps its own progress, separate from Safari.

## What is inside

- **A 3D world you can tap.** 15 short chapters go from "what is a network" to the full architecture. Tap a part to open its card. A two-minute flight shows everything.
- **A card for every word.** What it is, what it is not, which document it comes from, what other standards groups call it, and what it is connected to.
- **A map of the specifications.** How they relate, what each one covers and does not cover, when they came, and which are planned, across TM Forum, 3GPP, ETSI, IETF, ITU-T, O-RAN and others.
- **Where we are now.** Levels reached, roadmap, contributors, business case and open problems, with a link to each source. Real message formats are explained line by line.
- **16 places, 229 ideas.** Each idea has one plain sentence, a short animated story, three examples (at home, out in the world, in a network), a diagram with the exact meaning, a myth to bust, a memory picture and a line to say out loud. Deeper facts and links to related ideas follow.
- **Step-by-step walk** with quick checks, expanding look-backs (one stop ago, three stops ago, an earlier place) and a gate test (80%) after each place. Nothing is locked.
- **11,136 question cards**, generated on the device from the hand-written knowledge base. New cards always come first.
- **Exploration map** and scores per place, spaced reviews (10 minutes to 4 days), flash cards, mixed exams, and recall from memory.
- **Documents, start anywhere, everyday examples.** Ten document guides with chapter pages, a start page by question, job or document, and three before-and-after examples per place.
- Progress stays on the device. Backups can be saved and loaded. Signing in is optional and keeps several devices the same.

## Build

```bash
npm install
npm test
npm run build
```

Plain JavaScript, no framework. `src/content/` holds the knowledge, `src/content/explain/*.txt` holds the stories and examples (checked and compiled by `tools/explain.mjs`), `src/movie.js` plays the stories, `src/bank.js` makes the questions, `src/diagram.js` draws the diagrams. The built files are committed, so GitHub Pages can serve the folder as it is.

## Sign-in and syncing

`src/account.js` is the page, `src/sync.js` and `src/merge.js` join the progress of several devices, `src/cloud.js` is the only file that talks to Firebase, and `firestore.rules` lets each person reach only their own record. The public project identifiers go in `src/cloud-config.js`; while they are empty, no sign-in buttons are shown. Safari needs the Firebase sign-in helper on the same domain as the app, so its files are served from `https://amilawjsr.github.io/__/auth/`.

## Sources and credits

An unofficial study guide written in original words, based on TM Forum IG1218, IG1230, IG1251, IG1252, IG1253, IG1253A, IG1253D, IG1260, TR290B and TR292. It is not affiliated with or endorsed by TM Forum, and the documents themselves are not included. Memory pictures and comparisons are inventions to help you remember.

Icons: [Phosphor](https://phosphoricons.com) (MIT). Fonts: Bricolage Grotesque and Figtree (SIL Open Font License).
