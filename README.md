# Language of Computation — Week 6 Assignment (Frontend)

**Course:** MSAI-5523 — Language of Computation, Lipscomb University
**Module:** 6
**Frontend:** George (`Georgec4444`) — React + Vite (JavaScript), this repository
**Backend:** Asha Abdulkadir (`AshaAbdulkadir`) — Python, FastAPI, PostgreSQL in Docker, in [`language-of-computation-week6-assignment-backend`](https://github.com/AshaAbdulkadir/language-of-computation-week6-assignment-backend)
**Due:** Wednesday, December 9, 2026, 11:59 PM. Presented in Module 8.

## What it is

A library application for managing **books**, **members**, and **loans**, on the Goodbooks-10k dataset (10,000 books). This repository is the frontend. It runs against Asha's backend, and every request it sends comes from the backend's own specification (`docs/openapi-473c12f.json`, saved from `http://localhost:8000/openapi.json`). There is no sample data and no mock backend.

| Page | What it does |
|---|---|
| **Dashboard** | The library's numbers from the backend: books, members (active and suspended), loans out, overdue loans. |
| **Books** | The 10,000-book catalog, 25 at a time, searched by the backend (title, author, year, or ISBN). Add a book; edit or delete books added through the library. The 10,000 imported books are read-only. |
| **Members** | The member directory. Add, edit, suspend, reactivate, and remove members. A member who has ever borrowed cannot be removed; the page offers "Suspend instead". |
| **Loans** | Every loan, with tabs for checked out, overdue, and returned; the counts follow the search. Check out a book (search for the book and the member), and mark loans returned. |

A connection indicator in the top bar shows whether the backend is answering, and how many books it holds.

## Start it

You need **Docker Desktop**, **Git**, and **Node.js 20.19+ or 22.12+** (developed on Node 24).

**1. Start the backend.** Clone it into a sister folder beside this one, never inside it, and start it by following [its README](https://github.com/AshaAbdulkadir/language-of-computation-week6-assignment-backend#start-the-backend):

```
language-of-computation/
├── week6-assignment-frontend/   ← this repository
└── week6-assignment-backend/    ← Asha's repository
```

```
git clone https://github.com/AshaAbdulkadir/language-of-computation-week6-assignment-backend.git week6-assignment-backend
cd week6-assignment-backend
docker compose up --build
```

When `http://localhost:8000/api/health` shows `"status":"ok"` and `"books":10000`, the backend is ready.

*On Windows:* use PowerShell, as the backend's README says. If `docker` is "not recognized" right after installing Docker Desktop, open a new terminal.

**2. Start the frontend**, in this folder:

```bash
npm install      # first time only
npm run dev      # http://localhost:5173
```

No `.env` file is needed: the frontend uses `http://localhost:8000`. To point it somewhere else, copy `.env.example` to `.env` and change `VITE_API_BASE_URL`. The backend accepts requests only from `http://localhost:5173` and `http://localhost:4173` (and the same ports on `127.0.0.1`), so no development proxy is needed.

*Port 5173 must be free.* If it is taken, Vite starts on another port such as 5174, the backend refuses that origin, and the indicator shows "Backend unavailable". Close whatever holds 5173, or run `npm run dev -- --strictPort` to stop instead of moving.

## Assignment requirements

From the official Module 6 instructions. Evidence for each is in `SUBMISSION_READINESS.md`.

| Requirement | State |
| --- | --- |
| Public frontend repository named `language-of-computation-week6-assignment-frontend` | Met |
| React and Vite frontend | Met |
| Public backend repository named `language-of-computation-week6-assignment-backend` | Met (Asha) |
| Python FastAPI backend with PostgreSQL running in Docker through `docker-compose.yml` | Met (Asha); verified on Windows and Mac |
| Backend README with startup instructions for Windows and Mac | Met (Asha); the Windows steps were followed exactly and worked |
| Library application with books, members, and loans, using the Goodbooks-10k `books.csv` dataset | Met |
| GitHub collaborator invitations | Met: accepted both ways on December 6 |
| Backend cloned into a sister folder, never inside the frontend repository | Met |
| Frontend integration based on the actual backend specification at `http://localhost:8000/openapi.json` | Met |
| Development on separate feature branches, followed by merging into `main` | Met |
| Both repository links submitted in Canvas, one per line | At submission |

## How the frontend uses the backend

All 17 of the backend's operations are used except one (the detail of a single loan, which the pages do not need).

| Operation | Used for |
|---|---|
| `GET /api/health` | The connection indicator |
| `GET /api/dashboard` | The Dashboard |
| `GET /api/books`, `GET /api/books/{id}` | The catalog, paging, search; what may be edited or deleted |
| `POST`, `PATCH`, `DELETE /api/books/...` | Add, edit, delete books added through the library |
| `GET /api/members`, `GET /api/members/{id}` | The directory; whether a member can be removed |
| `POST`, `PATCH`, `DELETE /api/members/...` | Add, edit, suspend, reactivate, remove members |
| `GET /api/loans` | The loans list and its tab counts |
| `POST /api/loans`, `POST /api/loans/{id}/return` | Check out and return |
| `GET /api/ingestion/runs` | Not used (optional) |

The backend decides every rule; the frontend shows its answers:

- Loan status, availability, and due dates come from the backend. A checkout sends only the book and the member; the server sets the dates.
- The interface offers only what the backend allows. A lent book's title is locked, for example, and a member with a loan history cannot be removed.
- Every refusal is shown in the backend's own words, beside the field it concerns.

All requests go through `src/api/client.js`, which turns every failure into the backend's error shape. A server that cannot be reached becomes "Cannot reach the library server", with "Try again".

## Testing

### Interface checks: `npm run test:ui`

Drives a real copy of Microsoft Edge or Google Chrome, with no visible window, through every page: clicking, typing, pressing keys, hovering, and resizing to widths from 320 to 1920 pixels. It needs the backend and the frontend running, Node 22 or newer, and no extra packages.

```bash
npm run dev        # terminal 1
npm run test:ui    # terminal 2
```

- **Expected answers come from the backend.** For every list, search, and count, the script asks the backend the same question the page asks, and compares the two answers.
- **The ordinary run changes no data.** Any save the interface tries to make is answered inside the test browser. Loading states, refusals, and an unreachable server are simulated there too, and the backend's totals are compared before and after.
- **Database integrity checks** confirm that the backend's totals agree with each other and with its lists.
- **Results:** they are saved to `test-results/` (not committed). Compare two runs with `npm run test:ui -- --compare path/to/earlier-results.json`.
- **Production build:** run `npm run build` and `npm run preview`, then `UI_BASE_URL=http://localhost:4173 npm run test:ui`.

### Real changes: `--write`, only against a separate test database

Real checkouts, returns, and member and book changes are tested only against a **second copy of the backend** on port 8001, with its own data. The script refuses to write to the backend on port 8000, so the data used for demonstrations is never touched.

```powershell
# in the backend folder (PowerShell)
$env:API_PORT = '8001'; docker compose -p week6-library-test up --build -d; Remove-Item Env:API_PORT
```

```bash
# in the backend folder (macOS or Linux)
API_PORT=8001 docker compose -p week6-library-test up --build -d
```

```bash
# in this folder
VITE_API_BASE_URL=http://localhost:8001 npx vite --port 4173 --strictPort
UI_BASE_URL=http://localhost:4173 UI_API_URL=http://localhost:8001 npm run test:ui -- --write
```

- Test records are named "UI Check …". A loan can never be deleted, so each run leaves returned loans in the test database's history. The run prints every record it creates.
- Always include `-p week6-library-test` when stopping the test copy. Without it, the command acts on the main backend. `presentation-evidence/isolated-test-database.md` has the details.

### Results on December 6, 2026 (Windows 11, Microsoft Edge, at `007b9c0`)

| Run | Results | Passed | Failed | Observations |
|---|---|---|---|---|
| Ordinary run (development server) | 266 | 260 | 0 | 6 |
| Ordinary run (production build) | 266 | 260 | 0 | 6 |
| Write run (separate test database) | 320 | 314 | 0 | 6 |
| The backend's own tests, on Windows and on Mac | 223 | 223 | 0 | — |

The 6 observations are measurements a script cannot judge: five need a real device, one needs a person's decision. They are listed in `INTEGRATION_TESTING_CHECKLIST.md`. (Stage 4, before the two iPhone fixes: 265 / 258 / 0 / 7 and 319 / 312 / 0 / 7.)

**Verified again from a fresh clone of `main` on December 7, after the merge:** the same numbers (266 / 260 / 0 / 6, and 320 / 314 / 0 / 6 with writes), plus 266 / 260 / 0 / 6 against the separate demonstration database. Details in `SUBMISSION_READINESS.md`.

**These results are from Windows and Edge.** Asha ran the suite on a Mac in Chrome (December 6, at `007b9c0`): 257 checks passed read-only and 311 with `--write`. On the Mac, two checks fail at 320 pixels, because the page controls do not wrap with macOS fonts (known finding B14, non-blocking), and one landscape check is under its 10 % margin with nothing cut off.

## Scripts

| Command           | Purpose                                         |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with hot reload       |
| `npm run build`   | Build a production bundle into `dist/`          |
| `npm run preview` | Serve the production build locally              |
| `npm run lint`    | Lint the source with oxlint                     |
| `npm run test:ui` | Run the interface checks (see "Testing")        |

## Project structure

```
src/
├── main.jsx              # React entry point + router
├── App.jsx               # the four pages and "Page not found"
├── api/
│   ├── client.js         # the one place requests are sent; one error shape
│   ├── health.js         # GET /api/health
│   └── library.js        # every other operation, as the specification describes it
├── hooks/                # loading data, search with paging, the health check
├── components/           # layout, table, pagination, forms, record picker,
│                         #   confirmation, loading, error, and empty states
├── pages/                # Dashboard, Books, Members, Loans, Not Found
├── styles/               # Lipscomb purple-and-gold design tokens and styles
└── utils/format.js       # dates, years (BCE, Unknown), numbers, list ranges

docs/openapi-473c12f.json # the backend specification this frontend was built from
tests/ui-check.mjs        # the interface checks (npm run test:ui)
```

## Known limitations

- **Real phone:** visual checks done on an iPhone 17 Pro (December 6), and the two layout findings it revealed (B7, B12) fixed and verified on the device. Interaction tests on the phone (forms, checkout, return, search) are still to do; see `INTEGRATION_TESTING_CHECKLIST.md`, section 11.
- **Browsers:** the full test suite runs in Microsoft Edge on Windows; Asha also ran it in Chrome on a Mac. On the iPhone, Safari was checked by eye only.
- **Known, non-blocking findings, kept for future improvement** (from Asha's review; `INTEGRATION_TESTING_CHECKLIST.md`, section 8):
  - **B13:** on an iPhone, the year field opens a number keypad with no minus key, so a BCE year cannot be typed there.
  - **B14:** at 320 pixels with macOS fonts, the page controls do not wrap and Books scrolls sideways by 9 pixels.
- **Search is accent-sensitive**, as the backend's search is: "Bronte" does not find "Brontë".
- **Demonstration data changes with the date:** the backend dates its sample loans from the day the database was first created, so "due soon" becomes "overdue" as days pass.

## Project records

| File | What it holds |
|---|---|
| `DEVELOPMENT_LOG.md` | The development journal, from November 23, 2026: decisions, test results, mistakes, and lessons |
| `INTEGRATION_PLAN.md` | The integration plan, built from the backend's specification, stage by stage |
| `INTEGRATION_TESTING_CHECKLIST.md` | Every check, and the findings with their state |
| `BACKEND_INTEGRATION_PROCEDURE.md` | How the backend was brought up on Windows |
| `SUBMISSION_READINESS.md` | The assignment requirements and the evidence for each |
| `MODULE8_PRESENTATION_PLAN.md` | The Module 8 presentation plan: slide changes, demonstration script, speaking split, backup recording, decisions |
| `MODULE8_PRESENTATION_NOTES.md`, `presentation-evidence/` | Material for the Module 8 presentation: screenshots, before and after, test evidence |

## Data

The book data is **goodbooks-10k** by Zygmunt Zając, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), as credited in the backend's README. The sidebar credits it too.
