# Backend Integration Procedure

**Project:** Module 6 library application (books, members, loans), MSAI-5523, Lipscomb University
**Written:** December 4, 2026, before the backend repository was received
**Deadline:** December 9, 2026
**Backend expected:** Saturday, December 5, or Sunday, December 6

This is the working order for the day the backend arrives. It turns the 16-step list in `INTEGRATION_TESTING_CHECKLIST.md` into actions with commands, stop points, and a time budget. The checklist remains the place where each check is ticked.

## Rules that do not change

1. **The backend's `openapi.json` is the only source of endpoints, field names, status codes, and rules.** This document names none. Every `<placeholder>` below is filled in from the backend's own README or specification.
2. **No mock backend.** If the backend cannot run, integration waits, and the problem is reported to Asha.
3. **Asha's repository is not edited from the frontend side.** Problems go to Asha with the exact request, the exact response, and the backend commit.
4. **If the interface offers something the backend does not support,** the choice is to remove it from the interface or ask Asha for it. It is never faked.
5. **Work on a branch. Nothing is committed, pushed, or merged before George has reviewed it.** Documentation goes in a separate pull request from code.

---

## Phase 0. Before the repository arrives (December 4 and 5)

**On George's computer**

- [ ] **Install Docker Desktop and confirm it runs.** *Checked December 4: the `docker` command is not available on the frontend computer and Docker Desktop is not installed.* The backend runs in Docker, so nothing can start without it. Installing needs administrator rights and usually a restart, so do it before the weekend.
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
- [ ] Decide when pull request #1 is merged (see "Branch plan" below).

**Questions Asha can answer before the code is finished** (send these now; none of them assume how the backend is built)

- [ ] Where will the repository be, and will George have access (public, or an invitation)?
- [ ] Which branch should be used?
- [ ] What is the exact command to start it, and what does it need first (an environment file, a database set-up step, sample data)?
- [ ] Which address and port does it listen on?
- [ ] Does the backend allow requests from a browser page served at `http://localhost:5173`? If not, the frontend will use a Vite development proxy.
- [ ] Is there a way to load a known set of sample data, and to reset it?
- [ ] Is the API finished, or will endpoints still change before December 9? If they may change, which parts are stable?
- [ ] Does anything need a login or a key?

---

## Phase 1. Receive and run the backend (about 1 hour)

```
cd <the folder that contains week6-assignment-frontend>
git clone <backend-repository-url> week6-assignment-backend
cd week6-assignment-backend
git log -1 --format="%H %ad"        # record this commit
```

- [ ] Read the backend README from top to bottom before running anything.
- [ ] Start the backend exactly as its README says.
- [ ] Open the backend's interactive documentation page in a browser.
- [ ] Use that page to call one "list" endpoint by hand. Confirm it answers.

**Stop point.** If the backend does not start or does not answer, stop here. Send Asha the command used, the full error text, and the commit. Do not work around it.

## Phase 2. Capture the contract (about 30 minutes)

```
cd ../week6-assignment-frontend
mkdir api-contract
curl <backend-address>/openapi.json -o api-contract/openapi-<date>-<backend-commit>.json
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

**Stop point.** Write the answers into the checklist before writing code. Record anything unresolved as an open question, not a guess.

## Phase 4. Connect, reading first (about 4 to 6 hours)

**Branch.** Create `feature/backend-integration` from the branch that holds the approved interface (see "Branch plan").

1. [ ] Save the "before" record: copy `test-results/ui-check-results.json` somewhere safe.
2. [ ] Add `.env.example` with one variable for the backend address (for example `VITE_API_BASE_URL`; this is a frontend name, not a backend one). The real `.env` is already ignored by Git.
3. [ ] Build one API module that holds every request. Paths, methods, and field names are copied from the saved specification.
4. [ ] Make the "Backend not connected" indicator reflect a real request.
5. [ ] **Books list** shows real records, with loading, empty, and error states. Compare three records by eye against the backend's documentation page.
6. [ ] **Stop point: review the Books list with George before going on.** It proves the connection, the field names, and the error handling.
7. [ ] Members list, then Loans list, then Dashboard counts, the same way.
8. [ ] Stop the backend. Every page must show a clear "cannot reach the server" message.

## Phase 5. Turn on changes (about 4 to 6 hours)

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

| If the backend arrives | Dec 5 (Sat) | Dec 6 (Sun) | Dec 7 (Mon) | Dec 8 (Tue) | Dec 9 (Wed, deadline) |
|---|---|---|---|---|---|
| Saturday | Phases 1 to 3, start 4 | Finish 4 | Phase 5 | Phase 6 | Phase 7, spare time |
| Sunday | — | Phases 1 to 3, start 4 | Finish 4, start 5 | Finish 5, phase 6 | Phase 7, no spare time |

The estimates total 13 to 18 hours of work. They are estimates: nothing in this project has been measured against a real backend yet. Preparation on December 4 (record-independent checks, and the loading, error, and confirmation pieces) took some of phases 4 to 6 off that total, perhaps bringing it to 9 to 13 hours. That is also an estimate.

**If time runs short,** cut in this order, and say so plainly in the README and the journal:

1. Automated tests for the API module beyond one or two.
2. Second-browser and screen-reader testing.
3. Edit and delete, keeping add. *Check the official assignment brief before cutting anything in phase 5: what is required there has not been confirmed in this repository.*

What is never cut: reading real data on all three pages, honest error messages, and an accurate README.

**If the backend has not arrived by Monday, December 7,** George and Asha should tell the instructor that day, not on the deadline.

---

## Vite proxy plan (prepared, not active)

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
2. **The target.** The backend's address and port, from its README. It goes in `.env` as `BACKEND_PROXY_TARGET` and is documented in `.env.example`.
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
| Pull request #1: the whole interface, open since November 23, not merged | Merge it into `main` before integration starts | `main` currently holds only the project setup and the documents. Anyone opening the repository sees no application. Integration then gets its own, smaller pull request. |

**George's decision, December 4:** pull request #1 is not to be merged until the official assignment instructions have been reviewed and merging is confirmed to be appropriate.
