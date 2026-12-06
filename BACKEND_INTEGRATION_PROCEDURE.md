# Backend Integration Procedure

**Project:** Module 6 library application (books, members, loans), MSAI-5523, Lipscomb University
**Written:** December 4, 2026, before the backend repository was received. Revised the same day against the official assignment requirements.
**Deadline:** Wednesday, December 9, 2026, 11:59 PM
**Backend expected:** Saturday, December 5, or Sunday, December 6

This is the working order for the day the backend arrives. It turns the 16-step list in `INTEGRATION_TESTING_CHECKLIST.md` into actions with commands, stop points, and a time budget. The checklist remains the place where each check is ticked.

## What the official requirements fix in advance

These come from the official Canvas instructions as George provided them on December 4. George confirmed the list is complete. They are requirements of the assignment, not guesses about Asha's code.

| Requirement | What it means for this procedure |
|---|---|
| The backend repository is public and named `language-of-computation-week6-assignment-backend` | The clone command in phase 1 uses that name. Only the owner's GitHub username is still a placeholder. |
| The backend is cloned into a **sister folder, never inside the frontend repository** | Phase 1 starts in the folder that *contains* the frontend, and checks the result. |
| **FastAPI** | FastAPI publishes its specification and an interactive documentation page itself. Nothing has to be written by hand to get them. |
| The specification is at **`http://localhost:8000/openapi.json`** | Phase 2 uses that address. The backend therefore answers on port 8000 of this computer. |
| **PostgreSQL in Docker**, started through **`docker-compose.yml`** | Docker Desktop must be installed first. The database runs in a container; nothing is installed for PostgreSQL itself. |
| The backend **README has Windows and Mac startup instructions** | George follows the Windows instructions exactly and reports anything that does not work as written. |
| The books come from the **Goodbooks-10k `books.csv`** dataset | About ten thousand books. That raises questions about paging and search that the sample data never did (phase 3). |
| **Feature branches, then merge into `main`** | Integration is done on its own feature branch and merged when George approves. |

Still unknown until the backend arrives, and not guessed here: every endpoint path, every field name, how lists are paged, how errors are reported, and what rules the backend enforces.

## Rules that do not change

1. **The backend's `openapi.json` is the only source of endpoints, field names, status codes, and rules.** This document names none. Every `<placeholder>` below is filled in from the backend's own README or specification.
2. **No mock backend.** If the backend cannot run, integration waits, and the problem is reported to Asha.
3. **Asha's repository is not edited from the frontend side.** Problems go to Asha with the exact request, the exact response, and the backend commit.
4. **If the interface offers something the backend does not support,** the choice is to remove it from the interface or ask Asha for it. It is never faked.
5. **Work on a branch. Nothing is committed, pushed, or merged before George has reviewed it.** Documentation goes in a separate pull request from code.

---

## Phase 0. Before the repository arrives (December 4 and 5)

**On George's computer**

- [x] **Install Docker Desktop and confirm it runs.** *Done December 6 by George: WSL 3.0.5 (one restart), then Docker Desktop 4.101.0. Verified: Docker 29.10.1, Docker Compose v5.8.1, `hello-world` runs, engine running. One error on the way: `docker` was not recognized in a terminal that was open during the installation. A new terminal fixed it.*
  ```
  docker --version
  docker compose version
  docker run --rm hello-world
  ```
  All three must work before the backend arrives.
- [x] Git and the GitHub command line are installed and signed in. *Checked December 4.*
- [x] Node 24 and the frontend dependencies are installed. *Checked December 4.*
- [x] The frontend baseline is confirmed. *Run December 4: 225 results, 209 passed, 0 failed, 16 observations on the development server (213, 197, 0, 16 on the production build, which leaves out the preview page).*
- [x] The Dashboard redesign is decided. *Approved and committed December 4.*
- [x] The interface checks no longer depend on particular sample records. *Done December 4.*
- [x] Loading, error, and delete-confirmation pieces are built. *Done December 4; see "Reusable pieces already built".*
- [x] Pull request #1 is merged into `main`. *Done December 4 (`7ceed30`), with George's approval, after a final verification.*
- [ ] **Collaborator invitations.** The assignment requires them. *Checked December 4: the frontend repository has no collaborator besides George, and an invitation sent November 23 has expired.* Confirm Asha's GitHub username, send a new invitation, and accept the one for the backend repository when it comes.
- [ ] Check that nothing else on this computer is using port 8000 (the backend) or port 5432 (PostgreSQL's usual port, if the backend's Compose file publishes it):
  ```
  Get-NetTCPConnection -LocalPort 8000,5432 -State Listen -ErrorAction SilentlyContinue
  ```
  No output means both are free. *Checked December 4: both free.*

**Questions Asha can answer before the code is finished** (send these now; none of them assume how the backend is built)

- [ ] What is the GitHub username that owns the backend repository, and which username should be invited to the frontend repository?
- [ ] Which branch should be used?
- [ ] Besides Docker Desktop, does starting it need anything first (an environment file, a set-up step, a download of `books.csv`)?
- [ ] Is `books.csv` loaded into PostgreSQL automatically on first start? About how long does that take?
- [ ] Does the backend allow requests from a browser page served at `http://localhost:5173`? If not, the frontend will use a Vite development proxy, and nothing needs to change in the backend.
- [ ] Are there sample members and loans, or do those start empty? Is there a way to reset the database to a known state?
- [ ] Is the API finished, or will endpoints still change before December 9? If they may change, which parts are stable?
- [ ] Does anything need a login or a key?
- [ ] With about ten thousand books, does the books list come back in pages, and does the backend do the searching?

---

## Phase 1. Receive and run the backend (about 1 hour)

**1. Clone into the sister folder.** Start in the folder that *contains* the frontend folder, not inside the frontend.

```
cd <the folder that contains week6-assignment-frontend>
git clone https://github.com/<backend owner>/language-of-computation-week6-assignment-backend.git week6-assignment-backend
cd week6-assignment-backend
git log -1 --format="%H %ad"        # record this commit
```

The result must look like this, with the two folders side by side:

```
language-of-computation/
├── week6-assignment-frontend/   (this repository)
└── week6-assignment-backend/    (Asha's repository)
```

- [ ] `git -C ../week6-assignment-frontend status` shows nothing new. If the backend folder appears there as an untracked folder, it was cloned in the wrong place: move it out before doing anything else.

**2. Read, then start.**

- [ ] Read the backend README from top to bottom before running anything. Follow its **Windows** instructions.
- [ ] Confirm the repository has a `docker-compose.yml` (the assignment requires one).
- [ ] Docker Desktop is running ("Engine running" in its window).
- [ ] Start the backend exactly as its README says. With a Compose file that is normally `docker compose up`, but the README's command is the one to use.
- [ ] In a second terminal, in the backend folder, `docker compose ps` lists the containers. Expect at least the FastAPI service and the PostgreSQL database, each shown as running. Record their names.
- [ ] The first start may take a while: Docker downloads the PostgreSQL image, builds the backend, and the backend may load the Goodbooks-10k `books.csv` into the database. Wait for the log to settle before judging it.

**3. Confirm each layer answers.**

- [ ] **FastAPI:** `http://localhost:8000/openapi.json` opens in a browser and shows the specification.
- [ ] **FastAPI's documentation page:** by default this is `http://localhost:8000/docs`. If the README gives a different address, use that.
- [ ] **PostgreSQL, through the API:** use the documentation page to call one endpoint that lists books. Records come back, and they look like Goodbooks-10k books. This proves the database is running, is loaded, and is reachable from FastAPI. The frontend never talks to PostgreSQL directly, so no database tool is needed.
- [ ] Stop the backend the way the README says, start it again, and call the same endpoint. The data is still there.

**Things that commonly go wrong on Windows** (to recognize, not to fix in Asha's repository)

| Symptom | Likely cause | What to do |
|---|---|---|
| "docker: command not found", "docker is not recognized", or "cannot connect to the Docker daemon" | The terminal was opened before Docker was installed, or Docker Desktop is not running | Open a new terminal (met December 6). Start Docker Desktop and wait for "Engine running" |
| "port is already allocated" for 8000 or 5432 | Another program is using the port | Find it with the command in phase 0 and close it. Do not edit the Compose file. |
| A script inside a container fails with "\r: command not found" or "no such file or directory" | Git converted line endings to the Windows style when cloning | Report it to Asha with the exact message. It is fixed in the backend repository, not locally. |
| The API starts, then fails to connect to the database | The database was not ready yet | Wait and try again; if it persists, send Asha the log |
| The book list is empty | The dataset was not loaded | Check the README for a loading step; otherwise report it |

**Do not run `docker compose down -v`** unless the README says to. The `-v` deletes the database's stored data.

**Stop point.** If the backend does not start or does not answer, stop here. Send Asha the command used, the full error text, the output of `docker compose ps`, and the commit. Do not work around it, and do not edit the backend.

## Phase 2. Capture the contract (about 30 minutes)

```
cd ../week6-assignment-frontend
mkdir api-contract
curl http://localhost:8000/openapi.json -o api-contract/openapi-<date>-<backend-commit>.json
```

List what the specification contains, without interpreting it:

```
node -e "const s=require('./api-contract/<file>.json');for(const[p,m]of Object.entries(s.paths))for(const k of Object.keys(m))console.log(k.toUpperCase().padEnd(7),p,'-',m[k].summary||'');console.log('\nSchemas:',Object.keys(s.components?.schemas||{}).join(', '))"
```

- [ ] Fill in the endpoint inventory (checklist section 2) from that output. Add nothing that is not in it.
- [ ] For books, members, and loans, write the real field names beside the placeholder names in `src/data/sampleData.js`. List every difference.
- [ ] List what the interface offers that the specification does not, and the reverse.

## Phase 3. Decisions with Asha (about 30 minutes, one conversation)

- [ ] Answer the eleven questions in checklist section 3 from the specification. Ask Asha only about what the specification leaves open.
- [ ] Settle findings B4 (years), B5 (search), B6 (tab counts), and B8 (due dates), which all depend on backend behavior.
- [ ] Confirm how the browser reaches the backend (backend setting or Vite proxy; see "Vite proxy plan") and test it: one request from the running frontend must succeed with no browser security error.
- [ ] Agree the test data both partners will use.
- [ ] **Decide how the interface handles about ten thousand books.** The sample data had eight, so the Books page shows every record at once and searches in the browser. Read from the specification, without assuming:
  - Does the books endpoint return everything, or a page at a time? If pages, how is the next page requested, and is a total given?
  - Does the backend search and sort, or must the browser?
  - Which of the dataset's columns does the backend return? Compare them with what the Books page shows today (title, author, ISBN, year, availability). A column the backend does not return is removed from the page or requested from Asha. It is not filled in.
  - How are missing values returned? Real catalog data has gaps that the sample data did not.
  - Where does "availability" come from? It is not part of a book catalog file, so it can only come from the backend's loans.
  
  If the list is not paged by the backend, showing ten thousand rows at once will be slow. Say so to Asha before building around it.

**Stop point.** Write the answers into the checklist before writing code. Record anything unresolved as an open question, not a guess.

## Phase 4. Connect, reading first (about 4 to 6 hours)

**Branch.** Create `feature/backend-integration` from `main` (George's decision, December 4). `main` holds the approved interface.

```
git checkout main
git pull
git checkout -b feature/backend-integration
```

1. [ ] Save the "before" record: copy `test-results/ui-check-results.json` somewhere safe.
2. [ ] Add `.env.example` with one variable for the backend address (for example `VITE_API_BASE_URL`; this is a frontend name, not a backend one). The real `.env` is already ignored by Git.
3. [ ] Build one API module that holds every request. Paths, methods, and field names are copied from the saved specification.
4. [ ] Make the "Backend not connected" indicator reflect a real request.
5. [ ] **Books list** shows real records, with loading, empty, and error states. Compare three records by eye against the backend's documentation page. With about ten thousand books, the list is loaded a page at a time and searched through the backend, using exactly the paging and search the specification provides (decided in phase 3). The current "show everything, search in the browser" code is replaced, not stretched.
6. [ ] **Stop point: review the Books list with George before going on.** It proves the connection, the field names, and the error handling.
7. [ ] Members list, then Loans list, then Dashboard counts, the same way.
8. [ ] Stop the backend. Every page must show a clear "cannot reach the server" message.

## Phase 5. Turn on changes (about 4 to 6 hours)

The instructions do not name which operations must work. **The goal is to support the appropriate operations that Asha's actual API provides.** The list below is what the interface was designed for; the specification decides which of them exist. An operation the specification does not offer is removed from the interface, and one it offers that is not listed here is added.

One action at a time, in this order. After each: do it in the interface, confirm it in the backend's documentation page, refresh the browser, confirm it is still there.

1. [ ] Add a book. Then edit. Then delete, with a confirmation step.
2. [ ] Add a member. Then edit. Then remove, with a confirmation step.
3. [ ] Check out a book. Then mark a loan returned.
4. [ ] For each form: the backend's validation errors are shown in plain words beside the field, the form keeps what was typed, and a double click cannot save twice.
5. [ ] Give every form field a `name` that matches the specification.

## Phase 6. Clean up and verify (about 3 to 4 hours)

- [ ] Remove the sample data, the preview switch, the sample-data notices, and the "saving is disabled" notes (checklist section 7).
- [ ] Update or remove the Dashboard "Integration progress" card.
- [ ] Rewrite the interface checks that depend on the preview state (the "Backend not connected" label, sample-data notices, switched-off actions). The checks that depended on particular sample records were already rewritten on December 4. Run `npm run test:ui -- --compare <the "before" record>` and explain every change.
- [ ] Add automated tests for the API module.
- [ ] `npm run lint` and `npm run build` pass. `npm run preview` works against the backend, including a refresh on a page other than the Dashboard.
- [ ] Run the iPhone checks and the Windows contrast-theme check (checklist sections 8 and 10).
- [ ] Update `README.md` (how to run both halves together) and `DEVELOPMENT_LOG.md` (including what failed).

## Phase 7. Submit

Work through `SUBMISSION_READINESS.md`.

---

## Time plan

The deadline is Wednesday, December 9, at 11:59 PM. The plan aims to submit earlier that day, so that a last-minute problem is not a missed deadline.

**Priorities.** Priority 1 is a required deliverable (`SUBMISSION_READINESS.md`, Part A). Priority 2 protects quality. Priority 3 is optional.

**Before the backend arrives (Friday, December 4, and Saturday morning)**

| Priority | Task | Who | About |
|---|---|---|---|
| 1 | Install WSL 2 and Docker Desktop; confirm `docker run --rm hello-world` | George | **Done December 6.** Estimated 45 minutes and one restart; one restart confirmed, duration not recorded |
| 1 | Confirm Asha's GitHub username; send the collaborator invitation | George | 5 minutes |
| 2 | Send Asha the questions in phase 0 | George | 5 minutes |
| 1 | Merge pull request #1 into `main` | Done December 4 | — |
| 3 | iPhone checks | George | 20 minutes |

**If the backend arrives Saturday, December 5**

| Day | Priority 1 | Priority 2 |
|---|---|---|
| Sat | Phases 1 to 3: clone into the sister folder, start with Docker Compose, save `openapi.json`, settle open questions. Start phase 4: Books list from real data. | — |
| Sun | Finish phase 4: Members, Loans, Dashboard counts. "Cannot reach the server" message. | Loading and empty states on every page |
| Mon | Phase 5: the operations the instructions require. | Validation messages; confirmation before delete |
| Tue | Phase 6: remove sample data and preview pieces; README for running both halves; merge the integration branch into `main`. Run the finished application with Asha. | Rewrite the remaining checks; fresh-clone test; iPhone and contrast-theme checks |
| Wed | Submit both links in Canvas by midday. | Spare time |

**If the backend arrives Sunday, December 6**

| Day | Priority 1 | Priority 2 |
|---|---|---|
| Sun | Phases 1 to 3. Start phase 4: Books list from real data. | — |
| Mon | Finish phase 4. Start phase 5. | Loading, empty, and error states |
| Tue | Finish phase 5. Start phase 6: remove sample data and preview pieces. | Validation messages |
| Wed | Finish phase 6 by mid-afternoon: README, merge into `main`, run with Asha. **Stop changing code at 6 PM. Submit by 8 PM.** | Whatever fits before 6 PM |

A Sunday arrival leaves no spare day. Priority 2 items are done only after the day's priority 1 items are finished and reviewed.

The estimates total 13 to 18 hours of work. They are estimates: nothing in this project has been measured against a real backend yet. Preparation on December 4 (record-independent checks, and the loading, error, and confirmation pieces) took some of phases 4 to 6 off that total, perhaps bringing it to 9 to 13 hours. That is also an estimate.

**If time runs short,** cut in this order, and say so plainly in the README and the journal:

1. Automated tests for the API module beyond one or two.
2. Second-browser and screen-reader testing.
3. Among the operations the backend provides, the ones least central to a library: editing and deleting before adding, and adding before checking out and returning. The instructions do not name required operations, so this is a judgment, to be made with George and stated in the README.

What is never cut: reading real data on all three pages, honest error messages, and an accurate README.

**If the backend has not arrived by Monday, December 7,** George and Asha should tell the instructor that day, not on the deadline.

---

## Vite proxy plan (prepared, not active)

**Not needed (December 6).** The backend allows requests from `http://localhost:5173` and `http://localhost:4173` directly, confirmed in a real browser in stage 1. `vite.config.js` was never changed. The plan below is kept as a record.

**Status:** a plan only. `vite.config.js` has not been changed. Nothing here is switched on until George and Asha have looked at how the backend is configured.

**The problem it solves.** The frontend is served from `http://localhost:5173`. The backend will be on a different address or port. A browser refuses to let a page read answers from a different address unless that server says it may (a "CORS" setting). If Asha's backend already allows `http://localhost:5173`, no proxy is needed.

**How to tell whether it is needed.** With both halves running, open the frontend, open the browser's developer tools, and make one request to the backend. If the console shows an error mentioning "CORS" or "Access-Control-Allow-Origin", the proxy (or a backend setting) is needed. If the request succeeds, stop: do not add the proxy.

**What the proxy does.** The browser sends requests to the frontend's own address. Vite's development server passes them on to the backend and returns the answers. The browser sees one address, so the restriction does not apply.

**The change, if it is needed** (every `<placeholder>` comes from the backend's README or `openapi.json`; none is known today):

```js
// vite.config.js
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    server: {
      proxy: {
        // Requests that start with this prefix are passed to the backend.
        '<prefix>': {
          target: env.BACKEND_PROXY_TARGET, // for example http://localhost:<backend-port>
          changeOrigin: true,
          // Only if the backend's own paths do NOT start with the prefix:
          // rewrite: (path) => path.replace(/^<prefix>/, ''),
        },
      },
    },
  }
})
```

**Three decisions to make from the real backend, not before:**

1. **The prefix.** If every path in `openapi.json` already starts with one common segment, that segment is the prefix and no rewrite is needed. If the paths have nothing in common, choose a prefix of the frontend's own and switch on the rewrite line so the backend never sees it.
2. **The target.** The official requirements put the specification at `http://localhost:8000/openapi.json`, so the target is expected to be `http://localhost:8000`. Confirm it against the backend's README. It goes in `.env` as `BACKEND_PROXY_TARGET` and is documented in `.env.example`.
3. **Whether to fix it in the backend instead.** If Asha prefers to allow `http://localhost:5173` in the backend, that is equally valid, and then this proxy is not added. That is Asha's choice to make in Asha's repository.

**Limits to know about.**

- The proxy exists only while `npm run dev` is running. A production build has no proxy. `npm run preview` needs the same block under `preview:` to behave the same way.
- If the assignment requires deployment, the deployed frontend needs either the backend's CORS setting or a server that serves both halves from one address. Check the official brief.
- A proxy hides CORS problems; it does not remove them. Say in the README which approach is in use.

**How to check it works.** One request from the running frontend returns real data, the browser console shows no security error, and the network panel shows the request going to `localhost:5173`.

**How to remove it.** Delete the `server.proxy` block and the `.env` line. Nothing else depends on it.

---

## Reusable pieces already built (December 4)

These need no knowledge of the API, so they were built ahead of time. They are not yet used on any page.

| Piece | File | Used in |
|---|---|---|
| Loading indicator | `src/components/LoadingIndicator.jsx` | Phase 4: while each list is fetched |
| Error message with optional "Try again" | `src/components/ErrorMessage.jsx` | Phase 4: a failed request; Phase 5: a failed save |
| Empty state | `src/components/EmptyState.jsx` (already in use) | Phase 4: a list with no records |
| Delete confirmation | `src/components/ConfirmDialog.jsx` | Phase 5: delete a book, remove a member |

All wording is passed in by the page that uses them. None of them contains an endpoint, a field name, an error format, or a rule about what may be deleted.

They can be seen at `http://localhost:5173/preview/components` while `npm run dev` is running. That page is for review only and is left out of the production build. **Delete `src/pages/ComponentPreviewPage.jsx` and its route in `src/App.jsx` once the pieces are in use on real pages** (checklist section 7).

---

## Branch plan (George to decide)

Two things are still open from November 30, and both affect where integration starts.

| Open item | Recommended | Why |
|---|---|---|
| The Dashboard redesign and refinements | **Settled December 4.** George approved it after a visual review. It is committed and in pull request #1. | — |
| Pull request #1: the whole interface, open since November 23 | Merge it into `main` before integration starts. *Done.* | The official requirements say work is developed on feature branches and then merged into `main`. `main` currently holds only the project setup and the documents, so anyone opening the repository sees no application. Integration then gets its own feature branch and its own, smaller pull request. |

**Settled December 4.** The official instructions call for merging into `main`. Pull request #1 was reviewed, verified once more, and merged with George's approval (`7ceed30`). **When the backend arrives, a separate integration feature branch is created from `main`** (George's decision). The `feature/library-ui-layout` branch is kept and not used further.
