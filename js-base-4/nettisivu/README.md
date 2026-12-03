# js-base-4 · The café menu as modules, with Vite and tests

Lecture 8 hands-on. The same Kahvila Kaarna menu as js-base-3, now split
into ES modules, run with Vite, and tested with Vitest and Playwright.

You need Node.js (LTS, version 22 or newer): `node --version` in a terminal.

```
src/
  config.js    settings: API address, customer number, TEST
  api.js       apiUrl, getJSON, getWithRetry   (talks to the server)
  format.js    formatPrice, formatDiets, statusText   (pure functions)
  render.js    makeCard, makeHours   (builds page pieces)
  main.js      wires it all together; the only file index.html loads
tests/         Vitest unit tests        npm test
e2e/           Playwright browser tests  npm run test:e2e
```

## STEP 1 · Modules need a server

Double-click `index.html` to open it **in Chrome**, from disk, and open the
Console (F12). The menu doesn't load: "Access to script at 'file:///…/main.js'
from origin 'null' has been blocked by CORS policy". Classic scripts work
from `file://`; modules are loaded like fetch requests, and a file on disk
has no origin. (Firefox is more lenient and may load it anyway. Don't rely
on that: modules are meant to be served over HTTP.) Close the tab.

## STEP 2 · Install and run

In VS Code: Terminal › New Terminal, in this folder:

```
npm install
npm run dev
```

`npm install` reads `package.json` and downloads Vite, Vitest and Playwright
into `node_modules/` (don't commit that folder: `.gitignore` already says
so). `npm run dev` starts Vite's dev server. Open the address it prints
(http://localhost:5173). The menu loads.

Leave it running. Change the text in `statusText` in `src/format.js` and
save: the page updates without a reload.

## STEP 3 · Module scope

In the Console, type `formatPrice(3.5)`. It's not defined: a module's names
stay inside the module unless it exports them, and only modules that import
them can use them. Find in `src/main.js` where `statusText` comes from.

## STEP 4 · Unit tests with Vitest

Open a second terminal (the + in the terminal panel) and run:

```
npm test
```

Vitest runs `tests/format.test.js` and keeps watching. 4 tests pass.
Now add the three tests marked STEP 4 in that file:

- `formatPrice(0)` should show `€0.00` (something free, like tap water)
- `formatDiets(undefined)` should be `''`
- `statusText({ shown: 0, total: 0, query: 'pizza' })` should say
  `Nothing on the menu matches “pizza”.`

One of them fails. Read what Vitest prints (Expected / Received), find
the bug in `src/format.js` and fix it. The test turns green when you save.

## STEP 5 · Build for publishing

Stop the dev server (Ctrl+C) and run:

```
npm run build
npm run preview
```

`dist/` now holds what you would publish: one `index.html`, one JS file and
one CSS file in `dist/assets/`, with a hash in their names. Open the JS file:
all five modules in one file, minified. `npm run preview` serves `dist/`
so you can check it.

## STEP 6 (optional, ~200 MB download) · A browser test with Playwright

```
npx playwright install chromium
npm run test:e2e
```

Playwright starts the dev server, opens the page in a real browser and
fakes the API's answers, so the test decides what the server says. Two
tests pass. Add the empty-menu test marked STEP 6 in `e2e/menu.spec.js`.
The E4 checker tests your own site in the same way.

The solution files go to Moodle after the lecture.
