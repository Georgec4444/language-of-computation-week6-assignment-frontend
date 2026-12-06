# Language of Computation — Week 6 Assignment (Frontend)

**Course:** MSAI-5523 — Language of Computation, Lipscomb University
**Module:** 6
**Frontend:** George (`Georgec4444`) — React + Vite (JavaScript)
**Backend:** Asha Abdulkadir — Python, FastAPI, PostgreSQL (Docker)
**Due:** Wednesday, December 9, 2026, 11:59 PM. Presented in Module 8.

## Project overview

A library application for managing **books**, **members**, and **loans**.
This repository contains the frontend only. The backend lives in a separate
repository maintained by Asha.

**The frontend is not yet connected to the backend.** It currently shows
clearly labeled sample data, and every action that would change data is
switched off. See "Current status".

## Assignment requirements

From the official Module 6 instructions.

| Requirement | State |
| --- | --- |
| Public frontend repository named `language-of-computation-week6-assignment-frontend` | Met |
| React and Vite frontend | Met |
| Public backend repository named `language-of-computation-week6-assignment-backend` | Asha's repository; received December 6. Verified public and named as required |
| Python FastAPI backend with PostgreSQL running in Docker through `docker-compose.yml` | Asha's repository; verified running on the frontend's Windows computer December 6 |
| Backend README with startup instructions for Windows and Mac | Asha's repository; Windows instructions followed and working December 6 |
| Library application with books, members, and loans, using the Goodbooks-10k `books.csv` dataset | Interface built; real data pending integration |
| GitHub collaborator invitations | Sent both ways December 6; acceptance pending |
| Backend cloned into a sister folder, never inside the frontend repository | Done December 6 |
| Frontend integration based on the actual backend specification at `http://localhost:8000/openapi.json` | Pending the backend |
| Development on separate feature branches, followed by merging into `main` | Followed |
| Both repository links submitted in Canvas, one per line | Pending |

The instructions do not name which individual operations (list, add, edit,
delete, check out, return) must work. The goal is to support the operations
that Asha's actual API provides.

## Current status

- [x] React + Vite project set up
- [x] Interface for Dashboard, Books, Members, and Loans, on labeled sample
      data
- [x] Interface checks (`npm run test:ui`), accessibility fixes, and
      responsive layouts
- [x] Loading, error, empty, and delete-confirmation pieces prepared for
      integration
- [x] Docker installed on the frontend development computer (December 6)
- [x] Backend cloned into a sister folder and running (December 6; all 223 backend tests pass on Windows)
- [ ] API layer built from the backend's real `openapi.json`
- [ ] Books, Members, and Loans showing real data
- [ ] The operations the backend provides, switched on
- [ ] Sample data and preview pieces removed
- [ ] Checked end to end against the running backend

## Integration with the backend

The frontend is built against the **real** backend contract. No endpoints
are invented, and there is no mock or substitute backend.

### Confirmed (from the assignment instructions)

- The backend is a FastAPI application with a PostgreSQL database, both
  started with Docker through the backend's `docker-compose.yml`.
- The backend's specification is served at
  `http://localhost:8000/openapi.json`.
- The backend is cloned into a **sister folder**, never inside this
  repository:

  ```
  language-of-computation/
  ├── week6-assignment-frontend/   ← this repository
  └── week6-assignment-backend/    ← Asha's repository
  ```

- The books are the Goodbooks-10k dataset: about ten thousand records.

### Pending (known only when the backend arrives)

Nothing below is assumed. Each is read from the backend's README or its
`openapi.json`.

- Every endpoint path, method, and field name.
- Which operations the API provides for books, members, and loans.
- Whether lists come back in pages, and whether the backend does the
  searching.
- How errors and validation messages are reported.
- Whether the backend allows requests from `http://localhost:5173`, or the
  frontend needs a development proxy.
- The exact command that starts the backend. The backend README decides.

### Ten thousand books

The Books page was built on eight sample records: it shows every record at
once and searches in the browser. That will not work well for ten thousand.
The page will be changed to load books a page at a time and to search
through the backend, **in whatever way the backend's specification
provides**. Nothing has been built for this yet, because how paging and
search work is the backend's to define.

### Steps, once the backend is available

1. Install Docker Desktop and confirm it runs. On Windows, open a new terminal after installing, or the `docker` command is not found.
2. From the folder that contains this repository, clone the backend into
   the sister folder shown above.
3. Start the backend by following its README (the Windows or Mac
   instructions).
4. Open `http://localhost:8000/openapi.json` and confirm the specification
   loads. FastAPI also serves an interactive documentation page, by default
   at `http://localhost:8000/docs`.
5. Save a copy of the specification and build the frontend's requests to
   match it exactly.
6. In this folder, run `npm install` and `npm run dev`, then open
   `http://localhost:5173`.

The detailed procedure, with stop points and a schedule, is in
`BACKEND_INTEGRATION_PROCEDURE.md`. The checks to run are in
`INTEGRATION_TESTING_CHECKLIST.md`.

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
