# Pa-Where Link

A peer-to-peer rental marketplace for generators, portable power stations and solar kits in Naga City, Camarines Sur. Renters book backup power from ID-verified local owners; owners keep 90% of every rental; an admin verifies users and listings and settles issues.

Group 4 (TwoTimesTwo), Technopreneurship, December 2026.

- **Live app:** https://claude.ai/artifact/CSdAVd1gScbzELQotLRGp3
- **Platform:** progressive web app (PWA). One codebase gives a phone layout and a desktop layout, runs in any modern browser on Android, iPhone, Windows and Mac, and can be added to the Home Screen.
- **Stack:** HTML5, CSS3 and vanilla JavaScript (ES2020). No frameworks, no third-party code libraries, no npm packages in the app. The only external resource is the Poppins font from Google Fonts.
- **Design:** UI/UX design and every product decision were directed by the team, based on our survey, personas and business rules. We used Claude (Anthropic) as an AI assistant to produce the screens and code, and we reviewed and tested all of it.

## Project structure

```
pawhere-link/
├── src/                          Source code, split by job
│   ├── index.html                Page shell: loads the 4 stylesheets and 21 scripts in order
│   ├── manifest.webmanifest      App name, colors and icons for Add to Home Screen
│   ├── icon-180.png, icon-192.png, icon-512.png    Power Pin app icons
│   ├── css/
│   │   ├── base.css              Brand colors (design tokens), reset, typography
│   │   ├── layout.css            App shell, phone frame, header, tab bar, action bar
│   │   ├── components.css        Cards, buttons, badges, chips, forms, calendar, chat, sheets
│   │   └── screens.css           Landing, home, map, verification, profile, agreements
│   └── js/
│       ├── brand/logo.js         Power Pin logo (inline SVG)
│       ├── config.js             27 Naga barangays, categories, fees, storage key
│       ├── core/
│       │   ├── utils.js          DOM helpers, safe storage, phone/desktop view, icons
│       │   ├── state.js          App state, saving, lookups, money formatting
│       │   ├── rules.js          Chats, availability, notifications, earnings, deposit status
│       │   ├── booking-rules.js  Dates, double-booking check, totals
│       │   └── router.js         Page rendering and navigation
│       ├── data/
│       │   ├── legal.js          Terms of Use, Privacy Notice, agreements, legal basis
│       │   ├── map-and-art.js    Barangay coordinates, map projection, equipment art
│       │   └── seed.js           Demo accounts, listings and bookings
│       ├── ui/
│       │   ├── helpers.js        Toasts, bottom sheets, photo upload and compression
│       │   ├── cards.js          Booking and listing cards
│       │   ├── search-and-map.js Search results and the Naga City map
│       │   └── widgets.js        Agreement viewer, verification steps, small widgets
│       ├── screens/
│       │   ├── home.js           Renter, owner and admin home screens
│       │   └── screens.js        The other screens (22 in all)
│       ├── actions/
│       │   ├── actions.js        Sign-up, verify, book, pay, accept, release, return, review
│       │   └── cancellations-and-issues.js   Refund rules and admin issue decisions
│       ├── security/
│       │   ├── guards.js         Permission checks for every action and screen
│       │   └── sanitize.js       Cleans saved data so tampered values can't run code
│       └── app.js                Event handling, layouts, Back gesture, start-up
├── dist/                         Built single-file version (what is hosted and shared offline)
├── tools/
│   ├── build.py                  Bundles src/ into dist/index.html
│   └── export_legal.py           Exports the legal texts to docs/legal/
├── tests/                        14 automated browser test suites (Python + Playwright)
│   ├── run_all.py                Runs every suite and prints a summary
│   ├── helpers.py                Shared test helpers
│   ├── test_*.py                 Screens, edge cases, lifecycle, navigation, permissions,
│   │                             injection, tampered storage, cancellations, legal, walkthrough
│   └── fixtures/                 Sample photos used by the tests
├── .github/workflows/            deploy-pages.yml: builds and publishes to GitHub Pages
├── docs/legal/                   Terms, privacy notice, both agreements, legal basis (Markdown)
└── requirements.txt              Test dependency (Playwright)
```

## Run it

- **Source, while editing:** open `src/index.html` in Chrome.
- **Built version:** `python3 tools/build.py`, then open `dist/index.html`. This single file works offline.
- **On a phone over Wi-Fi:** `python3 -m http.server 8000` inside `dist/`, then open `http://<laptop-ip>:8000` on the phone.
- **Host it on GitHub Pages:** push this repository to GitHub, then go to Settings → Pages → Source: **GitHub Actions**. The workflow in `.github/workflows/deploy-pages.yml` builds the app and publishes `dist/` on every push to `main`. The site appears at `https://<username>.github.io/<repository>/`.
- **Other static hosts:** upload the contents of `dist/` (Netlify, Vercel, or a second GitHub repository that holds only those files).

Demo accounts are on the login screen. The SMS code is always `123456`. Profile → Reset demo data restores the starting data.

## Test it

```
pip install -r requirements.txt
python3 -m playwright install chromium
python3 tests/run_all.py
```

Every suite runs in headless Chrome against `dist/index.html`. Set `PAWHERE_URL` to test another copy, such as `src/index.html`.

## How the app works

- **State:** one object holds users, listings, bookings, reviews, messages, payouts and issue reports. It's saved in the browser (localStorage) under the key `pw9-data`.
- **Screens:** `router.js` draws the current screen from `screens.js` or `home.js`. Buttons name their action with a `data-a` attribute, and one click handler in `app.js` runs it from `actions.js`.
- **Security:** `guards.js` checks the account and the booking's status before 26 sensitive actions, and checks access before each screen. `sanitize.js` cleans saved data on load and before each screen.
- **Booking life cycle:** requested → confirmed → active (released with photos) → completed (returned with photos). It can also end as declined or cancelled. Issue reports hold the deposit until the admin decides.

## Prototype limits

There is no server yet: data stays in each browser, payments and SMS are simulated, and the demo admin login is open. A production build needs a backend with a database, server-side permission checks, a BSP-registered payment partner (GCash/Maya), real SMS verification, encrypted ID storage and a separate admin login with two-factor sign-in.
