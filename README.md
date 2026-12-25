# Nihongo N4 — 日本語学習

A responsive JLPT N4-level practice website with optional Firebase sync. A curated starter collection with original examples, not an official or exhaustive JLPT word list.

## Start studying
Open `index.html` directly or serve the folder with `python3 -m http.server 8000` and visit http://localhost:8000.

- 48 grammar patterns, 120 vocabulary entries and 80 kanji.
- Six reading and four listening exercises; Japanese audio plays from prerecorded MP3 files served with the website.
- Randomized quizzes and spaced flashcard reviews, with local progress, streak, and JSON backup/restore.
- Responsive layouts, keyboard-accessible controls and dark mode.

## Deploy to GitHub Pages
Merge the feature PR into main. In Settings → Pages, choose Deploy from a branch → main → / (root), and save. Verify the deployment link before sharing.

## Test
Run `node test.cjs` to check curriculum size, unique IDs, quiz options, review scheduling, storage, search and rendering logic. The website has no build step; the optional cloud sync loads the Firebase browser SDK.

Guest study progress is stored in localStorage; no account is required for guest study. The prerecorded audio is synthesized with Open JTalk (not native-speaker recordings). It works without a device Japanese voice; media playback and internet access are still required. Each kanji clip reads its example compound. Listening dialogues use pitch and pace differences to distinguish speakers.

## Regenerating audio

Install Python 3.12, Node.js, ffmpeg, and `python -m pip install pyopenjtalk-plus==0.4.1.post11`, then run `python scripts/generate-audio.py`. The 252 MP3 recordings and manifest are generated in `audio/`. Review pronunciation before changing the curated readings.

## Cloud progress sync

Choose Cloud sync (or Progress), then **Sign in with Google** on each device using the same account. Existing guest data stays separate; use **Import this device’s guest progress** to copy it once, and keep the JSON export as a backup. If you have copied a guest backup to multiple devices, import from only one. Legacy imports merge cards/passages and use the maximum legacy activity counts rather than double-counting duplicate backups; signed-in activity adds normally. Theme is local to each device.

Google Authentication and Firestore use project `jlpt-n4-study-13249` (Spark/free plan, Tokyo region). The browser SDK is pinned to the version shown in Firebase's web setup. Firebase configuration is public; the deployed `firestore.rules` restrict reads and writes to each authenticated UID, allow immutable event creation and identical retries, and deny deletes. The site has no service-account credentials.

Progress changes are stored as unique events, locally queued before upload, and merged deterministically with cloud events. Concurrent quiz counts and daily activity accumulate; the latest card event wins (ordered by device timestamp, then event ID). A browser that is already open can continue studying without a connection and retry later; opening the site offline is not guaranteed. Local cached progress remains on the device, so avoid using a shared browser profile for private studying. Export is available in both modes; JSON replacement is guest-only.

Run `node test.cjs && node sync-test.cjs` for local regression and sync reducer tests. For deployment, ensure `ccachero.github.io` is an authorized Firebase Authentication domain and publish the rules in the Firebase console. Verify sign-in and progress across two devices after the Pages deployment.
