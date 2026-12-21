# Bloom 🌸
A private, offline-first wellness PWA built with HTML, CSS, vanilla JavaScript and locally bundled Chart.js.

## Run locally
- Unzip the folder. Open `index.html` directly for the basic app.
- For a working service worker and installability, run a local server:
  ```sh
  cd Bloom
  python3 -m http.server 8080
  ```
  Open http://localhost:8080. No build step or package installation is needed.

## Deploy
- **GitHub Pages:** Commit the contents of this folder to a repository; enable Pages from the root of the branch. Relative paths work in a repository subdirectory.
- **Netlify:** Drag the Bloom folder into a new Netlify static deployment.
- On iPhone, open the HTTPS site in Safari, tap Share, then Add to Home Screen. Android and desktop browsers offer install or add-to-home-screen from their menus when supported.

## Features
Daily habits, water, mood, date navigation, streaks, calendar, photo timeline and comparison, daily/weekly/monthly journal, achievements, virtual garden, 5 themes and dark mode. All entries auto-save to localStorage. The app shell, icons and charts are fully local; after the first successful online visit the service worker enables offline use.

## Data and privacy
Bloom records the user's own entries; it does not advise on medication, nutrition, or medical treatment. Nothing is sent to a backend. Data is tied to the browser origin/profile and can be cleared by the browser or OS. Export JSON backups regularly; import replaces current data after confirmation. Photos are resized and compressed before storing; localStorage space is limited, so export backups and remove photos if the device quota is reached. Backups may contain private information and are not encrypted.

## Streaks and completion
Daily completion counts every listed habit plus the hydration goal. Required streak habits (all enabled by default) are configurable; water can also be optional for streaks. A streak includes yesterday until today's required habits are met and breaks after a missed completed day. A day's goal and streak requirements are snapshotted when recorded; current-day settings changes are reflected immediately. Weekly/monthly statistics show the trailing 7/30 calendar days, including zeroes for days without records; mood is not imputed.

## Notifications
Reminder times are saved and checked while Bloom is open. Supported browsers may display local notifications after permission; no reliable reminders when the app is closed, since a backend/native scheduling service is not present.

## Accessibility
Semantic landmarks, keyboard focus, accessible labels and chart descriptions, reduced-motion support, mobile bottom navigation. Shortcuts: Alt+1–7.

## Files
- index.html — app shell
- style.css — responsive design, themes and animations
- app.js — data, renderers and event handling
- manifest.json / service-worker.js — PWA metadata and offline shell
- icons/ — app icons and four original garden illustrations
- vendor/chart.umd.js — Chart.js 4.4.9, MIT license (see vendor/LICENSE.md)

For future releases, bump the cache version in service-worker.js when changing the app shell.

## Validation
Tested with headless Chromium at desktop and mobile viewport sizes: onboarding, habit toggles and full-day completion, hydration, mood, journal persistence, seven charts, photo upload, theme and dark mode, export/import, reset, service worker control and offline reload. No page errors were recorded during the smoke test. The iOS/Android installation flow and background behavior should be verified on physical devices before a public launch.
