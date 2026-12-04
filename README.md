# Language of Computation — Week 6 Assignment (Frontend)

**Course:** MSAI-5523 — Language of Computation, Lipscomb University
**Module:** 6
**Frontend:** George (`Georgec4444`) — React + Vite (JavaScript)
**Backend:** Asha Abdulkadir (`AshaAbdulkadir`) — Python, FastAPI, PostgreSQL (Docker)

## Project overview

A library application for managing **books**, **members**, and **loans**.
This repository contains the frontend only. The backend lives in a separate
repository maintained by Asha.

## Current status

- [x] React + Vite project scaffolded
- [x] Interface layout: Dashboard, Books, Members, Loans (no API calls yet)
- [ ] Backend cloned into a sister folder
- [ ] API layer built from the backend's real `openapi.json`
- [ ] Books, Members, and Loans pages
- [ ] End-to-end testing against the running backend

## Approach to the backend

The frontend is built against the **real** backend contract. No endpoints
are invented or mocked. Once the backend is available:

1. Clone it into a sister folder next to this one:

   ```
   language-of-computation/
   ├── week6-assignment-frontend/   ← this repo
   └── week6-assignment-backend/    ← Asha's repo
   ```

2. Start it with Docker, following the backend README.
3. Read the generated contract at `http://<backend-host>/openapi.json`
   (interactive docs at `/docs`).
4. Build the frontend API calls to match that specification exactly.

## Requirements

- Node.js 20.19+ or 22.12+ (developed on Node 24)
- npm

## Getting started

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the dev server at http://localhost:5173
```

## Scripts

| Command           | Purpose                                         |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with hot reload       |
| `npm run build`   | Build a production bundle into `dist/`          |
| `npm run preview` | Serve the production build locally              |
| `npm run lint`    | Lint the source with oxlint                     |
| `npm run test:ui` | Run the interactive interface checks (below)    |

## Interface checks

`npm run test:ui` drives a real copy of Microsoft Edge or Google Chrome, with
no visible window, through all four pages. It clicks, types, presses keys,
hovers, and resizes the window to nine widths, then reports what passed and
failed. It checks navigation, search, filters, forms, empty states,
responsive layouts, keyboard behavior, and color contrast.

It tests the interface only. It makes no backend requests.

```bash
npm run dev        # terminal 1: the app must be running
npm run test:ui    # terminal 2: run the checks
```

- Results and screenshots are saved to `test-results/` (not committed).
- To compare with an earlier run, keep a copy of its
  `ui-check-results.json` and run
  `npm run test:ui -- --compare path/to/that-copy.json`.
- The command reports an error exit while any check fails. Known open
  findings are listed in `INTEGRATION_TESTING_CHECKLIST.md`.
- It needs Node 22 or newer and no extra packages. If the browser is not
  found automatically, set `BROWSER_PATH` to its location.
- The checks do not name particular sample records. They read the records
  each page shows, work out what a search, filter, or form should give for
  those records, and compare.
- The results file records the browser's version, so two runs can be told
  apart if a measurement changes and the code has not.
- To check a production build, run `npm run build` and `npm run preview`,
  set `UI_BASE_URL` to `http://localhost:4173`, and run `npm run test:ui`.
  The script then skips the checks for the development-only preview page
  described below, and says so.

## Reusable pieces prepared for backend integration

Three pieces that every list page will need were built ahead of the backend.
They are not used on a page yet.

| Component | Purpose |
| --- | --- |
| `LoadingIndicator` | Shown while data is being fetched. Announced to screen readers as a status. |
| `ErrorMessage` | Shown when something fails, with an optional "Try again" button. Announced as an alert. |
| `ConfirmDialog` | Asks before something is deleted. A modal dialog: focus stays inside, Escape cancels, and focus returns to the button that opened it. Focus starts on Cancel. |
| `EmptyState` | Shown when a list has no records. Already in use on Books, Members, and Loans. |

None of them knows anything about the backend. The wording, and what "Try
again" or "Delete" does, are passed in by the page that uses them. They
contain no endpoints, field names, error formats, or rules about what may be
deleted.

### Development-only preview page

While `npm run dev` is running, the pieces can be seen at
`http://localhost:5173/preview/components`.

- The page is **for development review only**. It is not part of the
  application, is not linked from the menu, and says so on the page.
- It is **left out of the production build**: `npm run build` does not
  include it, and its address shows "Page not found" there.
- Every message on it is placeholder wording, and nothing on it contacts a
  backend or deletes anything.
- It will be deleted once the pieces are in use on real pages.

## Project structure

```
src/
├── main.jsx              # React entry point + router
├── App.jsx               # route definitions
├── config/backend.js     # backend connection flag (false until connected)
├── data/sampleData.js    # STATIC SAMPLE DATA — visual preview only
├── components/           # shared UI (layout, table, forms, badges, loading,
│                         #   error, and confirmation pieces, etc.)
├── pages/                # Dashboard, Books, Members, Loans, Not Found, and a
│                         #   development-only component preview
├── styles/               # tokens, base, layout, component styles
└── utils/format.js       # date, year, and search helpers

tests/
└── ui-check.mjs          # interactive interface checks (npm run test:ui)
```

## Preview data and disabled actions

Until the backend is connected:

- A red **Backend not connected** indicator is shown in the top bar.
- Each list page shows clearly labeled **sample data** and a toggle to
  preview the **empty state**. Sample field names are placeholders, not
  the database schema.
- Add, edit, delete, checkout, and return actions are visibly disabled.
  Forms open for layout review, but their submit buttons do not work.
