🎵 Rhythm Tap Trainer — WebAudio + React

A lightweight rhythm-training mini-game built with React, TypeScript, Web Audio API, and Framer Motion.

This demo showcases:

Real-time metronome using Web Audio API

Rhythm accuracy detection (tap using SPACE)

Visual feedback: Perfect / Good / Late / Off Beat

Smooth pulse animation synchronized with tempo

Volume control (live WebAudio GainNode)

Combo streak and score system

Clean, modern UI built for music-learning UX

Uses useRef to correctly manage WebAudio timing loops (no React state lag)

🎯 Purpose:
This project was created as a demonstration of WebAudio timing, real-time feedback, interactive UI animations, and smooth music-education UX — ideal for roles involving music-learning interfaces, timing-based games, or audio-responsive UI work.

🚀 Tech Stack

React + TypeScript

Web Audio API (oscillator click synthesis)

Framer Motion (animations)

Tailwind CSS

Vite (dev + build)

🎧 Features
✔ WebAudio Metronome

A precise metronome at 90 BPM using AudioContext → Oscillator → GainNode.

✔ Rhythm Accuracy

Accuracy measured in milliseconds between metronome beat and user tap.

✔ Feedback

Dynamic labels:

Perfect!

Good

Late / Early

Off Beat

✔ Combo Streak + Score

Maintains:

current combo

max combo

score that scales with accuracy

✔ Visual Beat Pulse

Beat-synchronized glowing pulse animation.

✔ Volume Slider

Real-time gain adjustment using WebAudio.

---

## 🚀 How to run (local development)

Prerequisites:

- Node.js v18+ (recommended)
- npm (or yarn/pnpm) installed and available in your PATH

Install dependencies:

```bash
npm install
```

Start the dev server (Vite):

```bash
npm run dev
```

By default Vite serves at http://localhost:5173 — open that in your browser.

Build for production:

```bash
npm run build
```

Preview a production build locally:

```bash
npm run preview
```

### ⚠️ Troubleshooting

- If `npm run dev` exits immediately (exit code 127) or you see "command not found": make sure Node.js and npm are installed and available on your PATH. Check with `node --version` and `npm --version`.
- On Windows with WSL or bash, ensure you're using the correct shell environment where Node is installed.
- If you encounter port conflicts, Vite will usually suggest an alternate port — follow the message or specify a port with `npm run dev -- --port 3000`.

If you'd like, I can also add a short "Run" section into the project's main README with screenshots or a demo link — tell me how you'd like it formatted.