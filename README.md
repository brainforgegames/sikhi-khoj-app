# Sikhi Khoj website

A static GitHub Pages website at [Sikhi Khoj](https://brainforgegames.github.io/sikhi-khoj-app/). GitHub Pages serves the root of `main`. Keep that URL stable for printed material.

## Local preview

Run `python3 -m http.server 8080` from the repository root and open `http://localhost:8080/`. Run `node tests/smoke.mjs` for the asset, store link, analytics and bilingual quiz checks.

## Content and assets

- `index.html` contains Punjabi and English website copy and links to the App Store and Google Play. Both links work without JavaScript.
- `app.js` handles language selection, the local quiz, and store-click analytics. The quiz draws on the app’s learner content, including `lsn_ceremonies_01_overview`, `lsn_global_01_singapore_gurdwaras` and `lsn_bgnl_03_vaaran_and_kabitt`. The website defaults to Punjabi and remembers a visitor's explicit language choice.
- The WebP screens under `assets/images/screenshots/` come from the public iPhone 1.0.4 App Store listing. They are resized from its Learn, Gurbani, Lesson and Quiz screenshots. The Punjabi Learn screen comes from the app repository’s iPhone 1.0.4 (8) release checkpoint. Store release details and availability can vary by country.
- `config.js` holds the Google Analytics measurement ID. `analytics.js` disables ad personalization and Google Signals. Custom `web_` events report language, quiz progress and store clicks without contact details or individual quiz answers.
- The prelaunch interest form retired when both stores became available. Historical signup records and backend handling are outside this website.

Version the CSS and script URLs in `index.html` when changing those files. Verify the published URL after a release because a local preview does not confirm GitHub Pages deployment.

The homepage’s Bhai Kanhaiya Ji preview is adapted from `sakhi_bhai_kanhaiya_water` in the app’s `Content/source/daily-cards.json`. The expandable story uses native HTML and works without JavaScript.
