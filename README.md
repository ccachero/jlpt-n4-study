# Nihongo N4 — 日本語学習

A responsive, dependency-free JLPT N4-level practice website. A curated starter collection with original examples, not an official or exhaustive JLPT word list.

## Start studying
Open `index.html` directly or serve the folder with `python3 -m http.server 8000` and visit http://localhost:8000.

- 48 grammar patterns, 120 vocabulary entries and 80 kanji.
- Six reading and four listening exercises; Japanese audio plays from prerecorded MP3 files served with the website.
- Randomized quizzes and spaced flashcard reviews, with local progress, streak, and JSON backup/restore.
- Responsive layouts, keyboard-accessible controls and dark mode.

## Deploy to GitHub Pages
Merge the feature PR into main. In Settings → Pages, choose Deploy from a branch → main → / (root), and save. Verify the deployment link before sharing.

## Test
Run `node test.cjs` to check curriculum size, unique IDs, quiz options, review scheduling, storage, search and rendering logic. The website uses no libraries or build steps.

Study progress is stored in localStorage on the current browser; no account or server is required. The prerecorded audio is synthesized with Open JTalk (not native-speaker recordings). It works without a device Japanese voice; media playback and internet access are still required. Each kanji clip reads its example compound. Listening dialogues use pitch and pace differences to distinguish speakers.

## Regenerating audio

Install Python 3.12, Node.js, ffmpeg, and `python -m pip install pyopenjtalk-plus==0.4.1.post11`, then run `python scripts/generate-audio.py`. The 252 MP3 recordings and manifest are generated in `audio/`. Review pronunciation before changing the curated readings.
