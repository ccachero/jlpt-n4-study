# Nihongo N4 — 日本語学習

A responsive JLPT N4-level practice website with optional Firebase sync. A curated starter collection with original examples, not an official or exhaustive JLPT word list.

## Start studying
Open `index.html` directly or serve the folder with `python3 -m http.server 8000` and visit http://localhost:8000.

- 100 grammar patterns, 400 vocabulary entries and 150 kanji (including foundational material).
- Twelve reading and ten listening exercises; Japanese audio plays from prerecorded MP3 files served with the website.
- Randomized quizzes and spaced flashcard reviews, with local progress, streak, and JSON backup/restore.
- Responsive layouts, keyboard-accessible controls and dark mode.

## Deploy to GitHub Pages
Merge the feature PR into main. In Settings → Pages, choose Deploy from a branch → main → / (root), and save. Verify the deployment link before sharing.

## Test
Run `node test.cjs` to check curriculum size, unique IDs, quiz options, review scheduling, storage, search and rendering logic. The website has no build step; the optional cloud sync loads the Firebase browser SDK.

Guest study progress is stored in localStorage; no account is required for guest study. The prerecorded audio is synthesized with Open JTalk (not native-speaker recordings). It works without a device Japanese voice; media playback and internet access are still required. Each kanji clip reads its example compound. Listening dialogues use pitch and pace differences to distinguish speakers.

## Regenerating audio

Install Python 3.12, Node.js, ffmpeg, and `python -m pip install pyopenjtalk-plus==0.4.1.post11`, then run `python scripts/generate-audio.py`. The 660 MP3 recordings and manifest are generated in `audio/`. Run `python scripts/pack-audio.py` afterwards to bundle the 408 new recordings in static audio packs; the original 252 standalone MP3s remain unchanged. Packs contain complete recordings, not browser speech synthesis. When pack count changes, update the pack script tags in index.html. New clips are preloaded at page startup (larger first load, cached thereafter). Review pronunciation before changing the curated readings.

## Cloud progress sync

Choose Cloud sync (or Progress), then **Sign in with Google** on each device using the same account. Existing guest data stays separate; use **Import this device’s guest progress** to copy it once, and keep the JSON export as a backup. If you have copied a guest backup to multiple devices, import from only one. Legacy imports merge cards/passages and use the maximum legacy activity counts rather than double-counting duplicate backups; signed-in activity adds normally. Theme is local to each device.

Google Authentication and Firestore use project `jlpt-n4-study-13249` (Spark/free plan, Tokyo region). The browser SDK is pinned to the version shown in Firebase's web setup. Firebase configuration is public; the deployed `firestore.rules` restrict reads and writes to each authenticated UID, allow immutable event creation and identical retries, and deny deletes. The site has no service-account credentials.

Progress changes are stored as unique events, locally queued before upload, and merged deterministically with cloud events. Concurrent quiz counts and daily activity accumulate; the latest card event wins (ordered by device timestamp, then event ID). A browser that is already open can continue studying without a connection and retry later; opening the site offline is not guaranteed. Local cached progress remains on the device, so avoid using a shared browser profile for private studying. Export is available in both modes; JSON replacement is guest-only.

Run `node test.cjs && node sync-test.cjs` for local regression and sync reducer tests. For deployment, ensure `ccachero.github.io` is an authorized Firebase Authentication domain and publish the rules in the Firebase console. Verify sign-in and progress across two devices after the Pages deployment.

## Curriculum maintenance

Append entries to the end of each curriculum array; IDs are permanent and must not be reordered. Existing clips are reused when the source and bytes match; new clips are generated with the same Open JTalk workflow. Before publishing the expanded library, deploy the revised Firestore rules so large legacy imports remain supported.

## Firebase browser key alert

The public Firebase browser configuration uses a Firebase-provisioned API key; see https://firebase.google.com/docs/projects/api-keys. Verify in Google Cloud Credentials that this key is restricted to only the Firebase APIs the project uses, not unrelated APIs such as Generative Language. Firestore data access is enforced by owner-only rules; no service-account key is committed. Google Cloud Credentials access must be checked by the project owner if unavailable. Do not dismiss a scanner alert until restrictions are verified.

## Adaptive study

Daily plans prioritize due weak cards and reserve up to five slots for new items when reviews are due. Quiz and flashcard responses update per-card correct/incorrect counts, review due dates and the mistake notebook. This is a transparent interval scheduler (not FSRS); original card IDs and due dates are retained. Synced answer-count deltas add across devices; conflicting schedules use the latest event. A manual unmark resets that card's study record.

## v1.3 — Timed mock exams

Quick (20-minute) and full-timing (115-minute) practice mocks use original questions. Full-timing section limits are 25/55/35 minutes, consistent with https://www.jlpt.jp/e/guideline/testsections.html, but question counts, question types, listening controls and scoring are not official. Answers remain hidden until the end; section deadlines use wall-clock time (including background tabs), skipped questions count as incorrect, and completed attempts feed existing quiz accuracy and adaptive review. The in-progress mock is held in memory and is lost on reload or account switch. No new database collections or permissions.

## v1.4 — Comprehension lab

Six new longer original reading passages (18 questions), plus three-question practice for all ten existing prerecorded listening dialogues (30 questions, 20 new). Reading covers information searches, communication, inference and everyday narratives. Listening supports 0.8×, 1× and 1.15× playback in practice mode, plus a single-play normal-speed challenge. Transcripts and explanations unlock after submission. Perfect scores mark advanced lessons complete in the existing synchronized passage map (IDs ar0–ar5 and al0–al9). Existing audio is reused, not browser-generated; this release adds comprehension questions rather than new recordings. No Firebase credentials or rule changes.

## v1.5 — Installable web app and offline study

Open the site online first. The app manifest and scoped service worker install the app shell and the 35 existing audio packs. Expand **Install & offline study**, then choose **Download remaining audio** to save the other 252 MP3 files (~1.9 MB). Once the status says all 660 recordings are ready, offline study supports the entire existing curriculum, including mock exams and comprehension. On iPhone, use Safari → Share → Add to Home Screen → Open as Web App; on compatible Android/desktop browsers, use Install app or the browser menu. No Apple Developer account or App Store is needed.

Previously authenticated users with a locally cached account can reopen the installed app offline. The account indicator explicitly says it is cached; events are saved under that account UID and are not uploaded until the Firebase SDK authenticates the same UID online. Guest study remains separate, and signing in for the first time requires a connection. The installed iOS web app may have separate browser storage: open it and sign in online at least once, then verify completion of the offline download. Browser storage may be cleared or evicted; revisit online if that happens. In-progress mock exams remain in memory only.

The service worker caches only the explicitly listed public study assets, never Firebase APIs/account data/credentials. Legacy recordings are immutable and cached in their own scoped cache, including support for partial (Range) audio responses. Versioned app-shell updates activate after other tabs close or when the user chooses Update app (reload); bump the cache and core asset version together in future releases. Note that while offline, the app cannot sign out through Firebase until the SDK is available. On reconnect, authentication and queued sync retry when the app is open; background uploads while closed are not guaranteed.

Test with `node test.cjs && node sync-test.cjs && node adaptive-test.cjs && node exam-test.cjs && node comprehension-test.cjs && node pwa-test.cjs && node offline-sync-test.cjs`. The PWA tests simulate cache and request behavior, offline event capture, and same-UID upload gating. After deployment, verify installation, airplane-mode reopening and playback, and account progress synchronization on real iPhone/Android/desktop.

## v1.5.1 — Global audio speed

Use **Audio speed** beside the study navigation: 0.5×, 0.75× (default), 1× or 1.25×. The preference is saved locally on the device (including the installed PWA), applies to library, flashcards, standard listening and flexible comprehension, and changes currently playing study audio. Comprehension practice speed uses the same preference. Media-element pitch preservation is enabled where supported; timed listening mock exams and one-play comprehension challenges stay at 1×, while result review uses the learning preference. All existing MP3s and audio packs are preserved; the PWA app shell is versioned to 1.5.1 and the downloaded audio cache is retained. Device-specific playback behavior still needs real-device verification.
