# Development Log — Library Application Frontend

**Course:** MSAI-5523, Language of Computation, Lipscomb University
**Project:** Module 6 library application (books, members, loans)
**Frontend:** George (`Georgec4444`), React + Vite, this repository
**Backend:** Asha Abdulkadir (`AshaAbdulkadir`), Python, FastAPI, PostgreSQL in Docker, separate repository
**Log started:** November 30, 2026, covering work from November 23, 2026

## About this log

This is the permanent development journal for the frontend. It supports the Module 6 assignment, the Module 8 final presentation, and the future Studio course.

Four rules govern what goes in it:

1. **Only verifiable entries.** Every entry is drawn from the Git history, GitHub pull requests, or the recorded AI-assisted development sessions. Where something could not be verified, the log says so.
2. **Negative results are recorded as carefully as positive ones.** Errors, wrong guesses, mistakes made by AI tools, and unverified work are listed alongside what went well.
3. **It is updated at the end of every development session.** A template for new entries is at the bottom.
4. **People are referred to by name or team role, not by pronoun.** *(Rule added November 30.)*

Conversations between George and Asha that happened outside the recorded sessions (in class, by message, by phone) are not captured automatically. George adds those by hand under "Collaboration" in the relevant entry.

---

## Stopping point: frontend checkpoint (November 30, 2026)

Frontend work is paused here on purpose. Everything that can be built and verified without the backend is done. Work resumes when Asha's backend repository and its OpenAPI specification (`openapi.json`) are available.

> **Update, December 4, 2026.** The stopping point was checked and is intact. The backend is expected December 5 or 6, and the deadline is December 9. By the end of the day the baseline was 225 results: 209 passed, 0 failed, 16 observations (213, 197, 0, 16 on the production build). Two findings were added (A11, B11), making 10 open; the Loans tab part of A11 was fixed the same day. The official requirements arrived, and **pull request #1 was merged: `main` now holds the application.** The required collaborator invitation has expired and must be re-sent. **Docker is not installed on the frontend computer and must be before integration can start.** Reduced motion, high-contrast mode, keyboard reach, and the production build now have results, by emulation or script; a second browser, a real phone, and a screen reader still do not. The step-by-step procedure is in `BACKEND_INTEGRATION_PROCEDURE.md`. See the December 4 entry.

**Where things are**

| | State at the checkpoint |
|---|---|
| Interface | Dashboard, Books, Members, and Loans pages, complete on sample data |
| Findings from the November 30 test | 12 of 20 fixed. The 8 open ones each wait on the backend, a real device, or a decision. |
| Test baseline | **205 results: 189 passed, 0 failed, 16 observations** (committed code) |
| Observations still to verify | 9 need the backend, 6 need a real device, 1 needs human judgment |
| Lint and build | Both pass |
| Backend connection | None. No API code, no endpoints, no mock backend. |
| Code | Pull request #1, open, not merged. Last code commit `ad08969`. *(Merged into `main` on December 4.)* |
| Documentation | On `main` through pull requests #2, #3, #4, and #5 |
| Uncommitted or unpushed work | None at the checkpoint. The Dashboard redesign was made afterward, approved by George on December 4, and committed to pull request #1. |

**What "0 failed" means here.** Everything a script can judge passes. It does not mean no known issues remain. The 8 open findings are recorded in the 16 observations, which a script cannot judge.

**What has not been tested at all:** any browser other than Microsoft Edge, a real phone, a screen reader, the reduced-motion setting, and Windows high-contrast mode.

**Resuming: what to do, in order**

The full detail is in `INTEGRATION_TESTING_CHECKLIST.md`, which opens with the same list.

*Priority 1. Before changing any code*
1. Decide whether to merge pull requests #1 and #5, so `main` holds the interface and this record.
2. Get the backend repository link from Asha. Clone it into a sister folder and start it with Docker, following its own README.
3. Save a copy of its `openapi.json`, with the date and the backend commit it came from.
4. Run `npm install`, `npm run dev`, and `npm run test:ui` on the frontend. Confirm the baseline is still 205 results, 189 passed, 0 failed, 16 observations. Save the results file as the "before integration" record.

*Priority 2. Understand the real API before writing to it*
5. Fill in the endpoint inventory from `openapi.json`. Add nothing that is not in the specification.
6. Compare the real field names with the placeholder names in `src/data/sampleData.js` and list every difference.
7. Answer the open questions about paging, search, dates, loan status, availability, error format, and validation rules.
8. Settle the 9 "needs the backend" observations with Asha (findings B4, B5, B6, B8, and form field names).
9. Agree how the browser reaches the backend in development, and keep the backend address in an environment variable.

*Priority 3. Connect, reading first*
10. Build the API layer to match the specification exactly. Make the "Backend not connected" indicator reflect the real connection.
11. Show real data on Books, then Members, then Loans, then the Dashboard counts, each with loading, empty, and error states.

*Priority 4. Turn on changes*
12. Add, edit, and delete books. Add, edit, and remove members. Check out and return loans. Show the backend's validation errors in plain words.

*Priority 5. Clean up and verify*
13. Remove the sample data, the preview switch, the sample-data notices, and the switched-off states.
14. Rewrite the checks that depend on sample records to use agreed test data. Run `npm run test:ui -- --compare` against the "before integration" record. Add automated tests for the API layer.
15. Judge the 6 "needs a real device" observations on a phone and decide the 1 "needs human judgment" observation. Test in a second browser, with a screen reader, with reduced motion, and in high-contrast mode.
16. Update `README.md` and this log, including what failed.

**Rules that still apply when work resumes**

- Use only Asha's actual backend API. No invented endpoints and no mock backend.
- Work on a branch, not on `main`. Nothing is committed, pushed, or merged before George has reviewed it.
- Documentation changes go in a separate pull request from code changes.
- Refer to people by name or team role, not by pronoun.
- Record failures and AI mistakes as carefully as successes.

---

## Current status (as of December 4, 2026)

**Blockers:** (1) The frontend is waiting on Asha's backend repository, now expected December 5 or 6, with the assignment due Wednesday, December 9, at 11:59 PM. (2) Docker is not installed on the frontend computer. (3) The required collaborator invitation has expired and must be re-sent. Until the backend exists and runs, the frontend cannot be connected to real data, because the team's rule is to build only against the backend's real API specification (`openapi.json`).

**Where the work stands:**

| Item | State |
|---|---|
| React + Vite project setup | Done, merged on `main` |
| Interface for Dashboard, Books, Members, Loans | Done, with twelve fixes. **On `main`** since December 4 (pull request #1, `7ceed30`). |
| Development log (this file) | On `main` through pull requests #2, #3, #4, #5, and #6. |
| Dashboard redesign | Made November 30, refined after George's first review, approved by George on December 4, and committed to pull request #1 (`62f4041`, `fad71d6`). |
| Backend repository | Not yet received |
| Connection to the real API | Not started (blocked) |
| Automated tests | None written |
| Interactive interface test | In pull request #1 as `npm run test:ui`. Latest run, November 30: 205 results, 189 passed, 0 failed, 16 observations. Of 20 findings, 12 are fixed and 8 are open. |
| Integration testing checklist | On `main` (`INTEGRATION_TESTING_CHECKLIST.md`). It includes the resume order. Updated December 4 with wider-check results, findings A11 and B11, and iPhone checks, in pull request #6. |
| Integration procedure, submission checklist, presentation evidence | Written December 4: `BACKEND_INTEGRATION_PROCEDURE.md`, `SUBMISSION_READINESS.md`, `presentation-evidence/`. In pull request #6. |
| Latest test run, December 4 | 225 results, 209 passed, 0 failed, 16 observations on the development server; 213, 197, 0, 16 on the production build. All of it is on `main` since pull request #1 was merged. |
| Reusable loading, error, and delete-confirmation pieces | Built December 4, with a development-only preview page. Approved by George, committed (`8a6a6b7`), and on `main` since pull request #1 was merged. Not yet used on a page. |

The interface files named in this log (everything under `src/components/`, `src/pages/`, `src/styles/`, `src/config/`, and `src/data/`) have been on `main` since pull request #1 was merged on December 4.

**Outstanding tasks:**

- [ ] Receive the backend repository link from Asha. *(blocker)*
- [ ] Install Docker Desktop on the frontend computer and confirm it runs. *(blocker, found December 4)*
- [x] Read the official Module 6 brief and correct `SUBMISSION_READINESS.md`. *Done December 4 from George's summary of the Canvas instructions. Eleven points are still listed there as not stated.*
- [ ] Send Asha the eight questions in `BACKEND_INTEGRATION_PROCEDURE.md`. *(added December 4)*
- [ ] Run the sixteen iPhone checks in `INTEGRATION_TESTING_CHECKLIST.md`, section 11. *(added December 4)*
- [ ] Confirm finding B11 (iPhone zoom on form fields) on George's iPhone, then decide whether to fix it. Look at the Loans tabs under a real Windows contrast theme: that part of finding A11 was fixed on December 4 and has only been seen in emulation. *(added December 4)*
- [ ] Decide whether the test script should use phone-style emulation at phone widths. *(added December 4. The browser version is now recorded: George chose to keep it.)*
- [x] Review and merge pull request #1 (interface). *Merged December 4 with George's approval.*
- [x] Review and merge pull request #2 (this log). *Merged November 30.*
- [x] Push the local merge commit `0248d15` on `feature/library-ui-layout`. *Pushed November 30 with George's approval.*
- [x] Commit the log updates written after pull request #2 was merged. *Committed November 30 in pull request #3.*
- [x] Review and merge pull request #3 (log updates and integration checklist). *Corrected after review and merged November 30.*
- [x] Review and merge pull request #4 (second-round log entry and checklist updates). *Merged November 30 after a clean review.*
- [x] Review the third round (A6, A7, A8, B9) and the converted test script, then commit them to pull request #1. *Approved by George, committed, and pushed November 30.*
- [x] Commit the seventh part of the November 30 log entry and the checklist updates in a separate documentation pull request. *Done November 30: pull request #5.*
- [x] Review and merge pull request #5 (checkpoint record, stopping-point summary, and resume order). *Merged November 30 with George's approval.*
- [x] Review the Dashboard redesign in a browser. *Approved by George and committed to pull request #1 on December 4.*
- [x] Review the reusable pieces at `/preview/components` and the rewritten test script, then decide whether to commit them to pull request #1. *Approved by George and committed December 4.*
- [x] Approve merging pull request #1. *Approved by George and merged December 4 (`7ceed30`).*
- [ ] When the backend arrives, create the integration feature branch from `main`. *(George's decision, December 4)*
- [ ] Rework the Books page to page and search ten thousand books through the backend, as its specification provides. *(added December 4; cannot start before the backend arrives)*
- [ ] Confirm Asha's GitHub username and send a new collaborator invitation. The one from November 23 expired. *(required by the assignment; found December 4)*
- [x] Find out which operations must work. *Settled December 4: the instructions name none. The goal is to support the appropriate operations that Asha's actual API provides.*
- [ ] Clone the backend into a sister folder and start it with Docker.
- [ ] Read the backend's `openapi.json` and compare its real field names with the placeholder names used in the sample data.
- [ ] Settle how the browser reaches the backend during development (backend CORS setting or a Vite dev proxy). This can only be decided once the backend runs.
- [ ] Build the API layer, replace the sample data with real calls, and turn on add, edit, delete, checkout, and return.
- [ ] Write automated tests. None exist yet.
- [x] Check the interface states that were never looked at directly. *Done November 30 by interactive test: forms, empty states, mouse hover, and phone widths.*
- [x] Fix the first four findings from the November 30 interface test (B1, A1, A2, B2). *Done November 30, in pull request #1.*
- [x] Add the interface test script to the project. *Done November 30 as `npm run test:ui`, in pull request #1.*
- [x] Commit the fixes and test script (code) separately from the log and checklist (documentation). *Done November 30: pull requests #1 and #3.*
- [x] Fix the second four findings (B3, A3, A4, A5). *Done November 30, in pull request #1.*
- [x] Fix the third four findings (A6, A7, A8, B9). *Done November 30, in pull request #1.*
- [x] Turn every observation a script can judge into a pass/fail check. *Done November 30: 14 observations became 30 checks. The other 16 are tagged by what they need. In pull request #1.*
- [ ] Settle the nine "needs the backend" observations with Asha once the API is available (findings B4, B5, B6, B8, and form field names).
- [ ] Judge the six "needs a real device" observations on a phone (findings B7, B10, A10).
- [ ] Decide finding A9 (extra Tab stops on member email tooltips). It needs a person's judgment.
- [ ] Switch on reduced motion and Windows high-contrast mode and confirm the interface behaves as intended. Neither has been tested directly.
- [ ] Look at the card layout between 901px and 1093px wide and decide whether the trade-off is acceptable.
- [ ] Test the table layout in a browser released before 2023, or decide that such browsers are out of scope.
- [ ] Automated tests for the API layer are still needed. The interface check does not replace them.
- [ ] Work through `INTEGRATION_TESTING_CHECKLIST.md` once the backend is connected.
- [ ] Test in a second browser, on a real phone, and with a screen reader. None of these has been done.
- [ ] Confirm the official Lipscomb purple and gold color values. The current ones are approximations.
- [ ] Review which email address Git attaches to commits. Commit author details are visible to anyone in a public repository.
- [ ] Update the progress checklist in `README.md` as the steps above are completed.

---

## Git and GitHub record

**Repository:** https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend (public, created November 23, 2026)

### Commits

| Commit | Date and time (Central) | Branch | Summary | Size |
|---|---|---|---|---|
| `645ce7c` | Nov 23, 2026, 4:44 PM | `main` | Set up React + Vite frontend for Week 6 library application | 12 files, 1,646 lines added |
| `8925969` | Nov 23, 2026, 5:52 PM | `feature/library-ui-layout` | Add library UI layout: dashboard, books, members, and loans pages | 30 files, 2,479 lines added, 78 removed |
| `a4b63f3` | Nov 30, 2026 | `docs/development-log` | Add development log covering November 23-30, 2026 | 1 file, 318 lines added |
| `68214f4` | Nov 30, 2026 | `main` | Merge pull request #2 (development log) | Merge commit |
| `0248d15` | Nov 30, 2026 | `feature/library-ui-layout` | Merge main into feature/library-ui-layout | Merge commit. Held locally at first, then pushed later the same day with George's approval. |
| `b5dc36a` | Nov 30, 2026 | `feature/library-ui-layout` | Fix form visibility, scroll reset, and keyboard access (B1, B2, A1, A2) | 4 files, 93 lines added, 7 removed |
| `0b53007` | Nov 30, 2026 | `feature/library-ui-layout` | Add repeatable interface checks (npm run test:ui) | 4 files, 692 lines added, 1 removed |
| `3127432` | Nov 30, 2026 | `docs/testing-checklist-and-log` | Add integration testing checklist and update development log | 2 files, 621 lines added, 13 removed |
| `a70d678` | Nov 30, 2026 | `docs/testing-checklist-and-log` | Correct development log after review: names for pronouns, two counts | 1 file, 12 lines changed |
| `48327ef` | Nov 30, 2026 | `main` | Merge pull request #3 (checklist and log updates) | Merge commit |
| `bb6fe43` | Nov 30, 2026 | `feature/library-ui-layout` | Fix table overflow, button names, contrast, and disabled reasons (B3, A3, A4, A5) | 7 files, 141 lines added, 50 removed |
| `90957cd` | Nov 30, 2026 | `feature/library-ui-layout` | Add interface checks for the B3, A3, A4, and A5 fixes | 1 file, 19 lines added |
| `8441717` | Nov 30, 2026 | `feature/library-ui-layout` | Merge main into feature/library-ui-layout | Merge commit. Documentation only. |
| `de9586a` | Nov 30, 2026 | `docs/round-two-fixes-log` | Record second round of fixes in development log and checklist | 2 files, 220 lines added, 27 removed |
| `0201737` | Nov 30, 2026 | `main` | Merge pull request #4 (second-round log entry and checklist) | Merge commit |
| `1a3c37d` | Nov 30, 2026 | `feature/library-ui-layout` | Merge main into feature/library-ui-layout | Merge commit. Documentation only. Held locally at first, then pushed with the third round. |
| `13bd019` | Nov 30, 2026 | `feature/library-ui-layout` | Fix checklist status text, headings, focus, skip link, and page titles (A6, A7, A8, B9) | 11 files, 96 lines added, 8 removed |
| `ad08969` | Nov 30, 2026 | `feature/library-ui-layout` | Convert measurable observations to pass/fail checks and tag the rest | 1 file, 91 lines added, 34 removed |
| `8c23552` | Nov 30, 2026 | `docs/frontend-checkpoint` | Record frontend checkpoint: third round, baseline, and resume plan | 2 files, 443 lines added, 44 removed |
| `23a2ef1` | Nov 30, 2026 | `main` | Merge pull request #5 (frontend checkpoint record) | Merge commit |
| `58230e0` | Nov 30, 2026 | `feature/library-ui-layout` | Merge main into feature/library-ui-layout | Merge commit. Documentation only. |
| `62f4041` | Dec 4, 2026 | `feature/library-ui-layout` | Redesign the Dashboard: larger cards, wide layout, progress bar | 3 files, 369 lines added, 24 removed |
| `fad71d6` | Dec 4, 2026 | `feature/library-ui-layout` | Add interface checks for the Dashboard layout | 1 file, 43 lines added |
| `8a6a6b7` | Dec 4, 2026 | `feature/library-ui-layout` | Add loading, error, and delete-confirmation pieces; fix Loans tab in contrast themes | 6 files, 386 lines added |
| `fec3b50` | Dec 4, 2026 | `feature/library-ui-layout` | Make interface checks independent of the sample records; add 13 checks | 1 file, 221 lines added, 46 removed |
| `951b6e4` | Dec 4, 2026 | `feature/library-ui-layout` | Document the reusable pieces and the development-only preview page | 1 file, 43 lines added, 2 removed |
| `481c734` | Dec 4, 2026 | `docs/pre-integration-readiness` | Record pre-integration readiness: procedure, submission checklist, evidence, and log | 28 files, 2,057 lines added, 35 removed |
| `09db449` | Dec 4, 2026 | `docs/pre-integration-readiness` | Correct documentation after review; record code approval and commits | 5 files, 108 lines added, 30 removed |
| `cb64c53` | Dec 4, 2026 | `main` | Merge pull request #6 (pre-integration readiness documents) | Merge commit |
| `beb06f6` | Dec 4, 2026 | `feature/library-ui-layout` | Merge main into feature/library-ui-layout | Merge commit. Documentation only. |
| `b2cb4aa` | Dec 4, 2026 | `feature/library-ui-layout` | Update README with the official requirements, status, and integration steps | 1 file. Documentation only. |
| `7ceed30` | Dec 4, 2026 | `main` | Merge pull request #1 (the whole interface) | Merge commit. `main` holds the application from here on. |
| `a1da83d` | Dec 4, 2026 | `docs/official-requirements` | Record the official requirements, the merge of the interface, and the schedule | 5 files, 517 lines added, 127 removed |
| `251bdb1` | Dec 4, 2026 | `docs/official-requirements` | Correct three stale statements found in review | 2 files, 3 lines changed |
| `bbf1b7c` | Dec 4, 2026 | `main` | Merge pull request #7 (official requirements and schedule) | Merge commit |
| `2ea02cf` | Dec 4, 2026 | `docs/module8-presentation-notes` | Add Module 8 presentation notes; record the closing items of December 4 | 2 files. Documentation only. |
| `80d0a19` | Dec 5, 2026 | `docs/module8-presentation-notes` | Correct the presentation notes after review; record December 5 | 2 files. Documentation only. |
| `19b088d` | Dec 5, 2026 | `main` | Merge pull request #8 (Module 8 presentation notes) | Merge commit |
| `9d7fa85` | Dec 6, 2026 | `docs/backend-received` | Record the arrival of the backend on December 6 | 2 files. Documentation only. |
| `b7dc3ea` | Dec 6, 2026 | `docs/backend-received` | Record the Docker installation on Windows; bring all documents up to date | 6 files. Documentation only. |
| `8548baf` | Dec 6, 2026 | `docs/backend-received` | Mark requirement R3 as met | 1 file. Documentation only. |
| `e570bdd` | Dec 6, 2026 | `main` | Merge pull request #9 (arrival of the backend, Docker installation) | Merge commit |
| `c7f8618` | Dec 6, 2026 | `docs/backend-verified-on-windows` | Record the backend verified on Windows: 223 of 223 tests pass | 5 files. Documentation only. |
| `2d3ac3d` | Dec 6, 2026 | `main` | Merge pull request #10 (backend verified on Windows) | Merge commit |
| `64fbe9b` | Dec 6, 2026 | `docs/integration-plan` | Add the integration plan, built from the backend's actual specification | 4 files. Documentation only. |
| `412a530` | Dec 6, 2026 | `main` | Merge pull request #11 (integration plan, approved by George) | Merge commit |
| `95c0765` | Dec 6, 2026 | `docs/integration-stage-1` | Record integration stages 0 and 1; preserve the Mac and Windows test evidence | 10 files. Documentation and evidence only. |
| `73a1ba9` | Dec 6, 2026 | `feature/backend-integration` | Connect to the backend: stages 0 and 1 of the integration plan | 13 files. **The first code commit of the integration.** Reviewed and approved by George before commit. |
| `07a3a24` | Dec 6, 2026 | `main` | Merge pull request #12 (stages 0 and 1 recorded) | Merge commit |
| `ec352fd` | Dec 6, 2026 | `docs/integration-stage-2` | Record integration stage 2: real data on every page; before-and-after evidence | 25 files. Documentation and evidence only. |
| `5a614be` | Dec 6, 2026 | `feature/backend-integration` | Show the backend's real data on every page: stage 2 of the integration plan | 13 files. **Milestone A, "submittable".** Reviewed and approved by George before commit. |
| `490aef5` | Dec 6, 2026 | `main` | Merge pull request #13 (stage 2 recorded) | Merge commit |
| `1a64988` | Dec 6, 2026 | `docs/integration-stage-3a` | Record integration stage 3A: the first real checkouts and returns | 12 files. Documentation and evidence only. |
| `e3ad4f5` | Dec 6, 2026 | `feature/backend-integration` | Check out and return books through the backend: stage 3A | 7 files. Reviewed and approved by George before commit. |
| `14b77b5` | Dec 6, 2026 | `main` | Merge pull request #14 (stage 3A recorded) | Merge commit |
| `c54d69e` | Dec 6, 2026 | `docs/integration-stage-3b` | Record integration stage 3B: member management and an isolated test database | 13 files. Documentation and evidence only. |
| `a4dde60` | Dec 6, 2026 | `feature/backend-integration` | Manage members through the backend: stage 3B | 5 files. Reviewed and approved by George before commit. |
| `c7115fd` | Dec 6, 2026 | `main` | Merge pull request #15 (stage 3B recorded) | Merge commit |
| `32c095b` | Dec 6, 2026 | `docs/integration-stage-3c` | Record integration stage 3C: book management | 12 files. Documentation and evidence only. |
| `601f95b` | Dec 6, 2026 | `feature/backend-integration` | Manage library books through the backend: stage 3C | 5 files. Reviewed and approved by George before commit. |
| `5db6b06` | Dec 6, 2026 | `main` | Merge pull request #16 (stage 3C recorded) | Merge commit |
| `c319f11` | Dec 6, 2026 | `feature/backend-integration` | Final clean-up and regression: stage 4 of the integration plan | 12 files, 5 of them deleted. Committed with George's approval ("Create a detailed commit"). |
| `007b9c0` | Dec 6, 2026 | `feature/backend-integration` | Fix two layout findings from the first iPhone 17 Pro test | 3 files. Findings B7 and B12; approved by George before it was made. |

The Dashboard redesign was approved by George and committed on December 4. The documentation written on November 30 (ninth and tenth parts) and on December 4 is in a separate documentation pull request.

Of the 1,646 lines in the first commit, 1,411 are `package-lock.json`, which npm generates.

### Branches

| Branch | Points to | Notes |
|---|---|---|
| `main` | `bbf1b7c` | The application (merged from pull request #1 on December 4) and the documents. |
| `feature/library-ui-layout` | `b2cb4aa` | **Merged into `main` on December 4** through pull request #1. Kept, and not to be used for new work: integration gets a new feature branch created from `main`. |
| `docs/official-requirements` | `251bdb1` | Merged into `main` on December 4 (pull request #7). Kept. |
| `docs/module8-presentation-notes` | `80d0a19` | Merged into `main` on December 5 (pull request #8, `19b088d`). Kept. |
| `docs/backend-received` | `8548baf` | Merged into `main` on December 6 (pull request #9, `e570bdd`). Kept. |
| `docs/backend-verified-on-windows` | `c7f8618` | Merged into `main` on December 6 (pull request #10, `2d3ac3d`). Kept. |
| `docs/integration-plan` | `64fbe9b` | Merged into `main` on December 6 (pull request #11, `412a530`). Kept. |
| `feature/backend-integration` | `007b9c0` | Created December 6 from `main` for the integration. Seven code commits: stages 0 to 4, each reviewed by George, and the two iPhone layout fixes. **Not merged into `main`:** waiting for Asha's review and George's final approval. |
| `docs/integration-stage-1` | `95c0765` | Merged into `main` on December 6 (pull request #12, `07a3a24`). Kept. |
| `docs/integration-stage-2` | `ec352fd` | Merged into `main` on December 6 (pull request #13, `490aef5`). Kept. |
| `docs/integration-stage-3a` | `1a64988` | Merged into `main` on December 6 (pull request #14, `14b77b5`). Kept. |
| `docs/integration-stage-3b` | `c54d69e` | Merged into `main` on December 6 (pull request #15, `c7115fd`). Kept. |
| `docs/integration-stage-3c` | `32c095b` | Merged into `main` on December 6 (pull request #16, `5db6b06`). Kept. |
| `docs/integration-stage-4` | see pull request #17 | Created December 6 from `main`. Documentation only. **Kept open until the integrated code is merged into `main`** (George, December 6), then merged right after it. |
| `docs/development-log` | `a4b63f3` | Merged into `main`. The branch still exists on GitHub. |
| `docs/testing-checklist-and-log` | `a70d678` | Merged into `main`. The branch still exists on GitHub. |
| `docs/round-two-fixes-log` | `de9586a` | Merged into `main`. The branch still exists on GitHub. |
| `docs/frontend-checkpoint` | `8c23552` | Merged into `main`. The branch still exists on GitHub. |
| `docs/pre-integration-readiness` | see pull request #6 | Created December 4 from `main`. Documentation only. Reviewed, corrected, and approved for merging on December 4. The branch is kept. |

### Pull requests

| PR | Title | Opened | State |
|---|---|---|---|
| [#1](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/1) | Add library UI layout: Dashboard, Books, Members, and Loans pages | Nov 23, 2026 | Open. Not merged. No reviews or comments. Updated three times on Nov 30 with twelve fixes and the test script, and on Dec 4 with the Dashboard redesign: and with the reusable pieces, the Loans tab fix, and the rewritten checks: 18 commits and 38 files. **Merged** into `main` on Dec 4, 2026 (`7ceed30`), with George's approval, after a final verification on the development server and the production build. The branch is kept. |
| [#2](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/2) | Add development log (November 23-30, 2026) | Nov 30, 2026 | **Merged** into `main` on Nov 30, 2026, with George's approval. Added only `DEVELOPMENT_LOG.md`. |
| [#3](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/3) | Add integration testing checklist and update development log | Nov 30, 2026 | **Merged** into `main` on Nov 30, 2026, with George's approval, after one correction commit. Documentation only. |
| [#4](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/4) | Record second round of fixes in development log and checklist | Nov 30, 2026 | **Merged** into `main` on Nov 30, 2026, with George's approval, after a clean review. Documentation only. |
| [#5](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/5) | Record frontend checkpoint: third round, baseline, and resume plan | Nov 30, 2026 | **Merged** into `main` on Nov 30, 2026, with George's approval. Documentation only. |
| [#6](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/6) | Record pre-integration readiness: procedure, submission checklist, evidence, and log | Dec 4, 2026 | **Merged** into `main` on Dec 4, 2026 (`cb64c53`), with George's approval, after a review and one correction commit. Documentation only. |
| [#7](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/7) | Record the official requirements, the merge of the interface, and the schedule | Dec 4, 2026 | **Merged** into `main` on Dec 4, 2026 (`bbf1b7c`), with George's approval, after a review and one correction commit (`251bdb1`). Documentation only. |
| [#8](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/8) | Add Module 8 presentation notes | Dec 4, 2026 | **Merged** into `main` on Dec 5, 2026 (`19b088d`), with George's approval, after a review and one correction commit (`80d0a19`). Documentation only. |
| [#9](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/9) | Record the arrival of the backend and the Docker installation | Dec 6, 2026 | **Merged** into `main` on Dec 6, 2026 (`e570bdd`), with George's approval. Three commits. Documentation only. |
| [#10](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/10) | Record the backend verified on Windows | Dec 6, 2026 | **Merged** into `main` on Dec 6, 2026 (`2d3ac3d`), with George's approval. Documentation only. |
| [#11](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/11) | Add the integration plan | Dec 6, 2026 | **Merged** into `main` on Dec 6, 2026 (`412a530`), with George's approval. Merging it was George's approval of the plan. Documentation only. |
| [#12](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/12) | Record integration stages 0 and 1 | Dec 6, 2026 | **Merged** into `main` on Dec 6, 2026 (`07a3a24`), with George's approval, after verification. Documentation and evidence only. |
| [#13](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/13) | Record integration stage 2 | Dec 6, 2026 | **Merged** into `main` on Dec 6, 2026 (`490aef5`), with George's approval, after verification. Documentation and evidence only. |
| [#14](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/14) | Record integration stage 3A | Dec 6, 2026 | **Merged** into `main` on Dec 6, 2026 (`14b77b5`), with George's approval, after verification. Documentation and evidence only. |
| [#15](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/15) | Record integration stage 3B | Dec 6, 2026 | **Merged** into `main` on Dec 6, 2026 (`c7115fd`), with George's approval, after verification. Documentation and evidence only. |
| [#16](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/16) | Record integration stage 3C | Dec 6, 2026 | **Merged** into `main` on Dec 6, 2026 (`5db6b06`), with George's approval, after verification. Documentation and evidence only. |
| [#17](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/17) | Record integration stage 4 and the final readiness report | Dec 6, 2026 | Open. Documentation only. Kept open until pull request #18 is merged, then merged right after it. |
| [#18](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/18) | Integrate the frontend with the library backend (stages 0 to 4) | Dec 6, 2026 | Open. **The code pull request:** seven commits (the seventh, `007b9c0`, added after the first iPhone test), 29 files, mergeable. Waiting for Asha's review and George's final approval. |

---

## Session entries

### November 23, 2026 — Planning, project setup, interface design, pull request

**Who:** George, working with Claude Code (an AI coding assistant) inside VS Code.
**Outcome:** Two commits, one feature branch, one open pull request.

#### Activities, in order

1. **Repository check and planning.** Confirmed the local folder was the correct GitHub repository. It was empty apart from Git's own data. Reviewed the earlier weeks' folders for the library rules written in Weeks 2 to 4. Drafted a step-by-step plan. No code was written at this stage, by George's instruction.
2. **Project setup.** Created the React + Vite project in JavaScript. Replaced Vite's demo page with a plain placeholder. Added `.gitignore` rules and a README. Committed to `main` and pushed after George reviewed it (`645ce7c`).
3. **Interface design.** Created the `feature/library-ui-layout` branch. Built the Dashboard, Books, Members, and Loans pages, a shared set of components, and the purple-and-gold visual design.
4. **Review and polish.** George reviewed all four pages in the browser and asked for three improvements: better title wrapping in the Books table, full member email addresses on hover, and removal of stray scroll arrows on the Loans filter tabs. All three were made.
5. **Commit and pull request.** After George approved the design, the work was committed (`8925969`), pushed, and opened as pull request #1. It was deliberately left unmerged.

#### Wins and trophies

- 🏆 **First pull request of the project opened**, with a full written description of every page, the responsive behavior, the sample-data limits, and the test results.
- 🏆 **A complete four-page interface built and approved in one session.**
- **Lint and build passed on every run.** Neither check failed at any point in the session.
- **The layout works from a 1440px desktop down to a 375px phone.** Tables turn into stacked cards on phones and the sidebar becomes a slide-out menu.
- **The interface is honest about what it cannot do.** A red "Backend not connected" label is always visible, sample data is labeled on every page, and every action that would need a backend is visibly disabled.
- **The review-first workflow held.** Nothing was committed, pushed, or merged before George had reviewed it.

#### Challenges, errors, and how they were resolved

| # | What went wrong | Cause | Resolution |
|---|---|---|---|
| 1 | The first plan guessed at the assignment. It assumed a books-only application with invented endpoints such as `GET /books`, and suggested mock data as an option. | The Module 6 assignment brief was not in the workspace, so the plan was built on assumptions from earlier weeks. | George read the official brief and corrected the scope to books, members, and loans. George also set the rule: no invented endpoints, no mock backend. |
| 2 | The Vite project files were created in a `library-frontend/` subfolder inside the repository instead of a temporary folder. | The temporary folder the AI intended to use did not exist, so the command ran in the repository instead. | The files were moved up to the repository root and the empty subfolder was deleted. Nothing was lost. |
| 3 | Risk of corrupted `package.json`. | Windows PowerShell 5.1 adds a hidden byte-order mark when saving files as UTF-8, which can break JSON parsing. | Caught before it caused a failure. The mark was stripped from the three affected files before running `npm install`. |
| 4 | The mobile menu button appeared on the desktop layout. | Two CSS rules with equal priority. The one loaded later won and overrode the rule that hides the button. | Found in the first round of screenshots. Fixed by making the hiding rule more specific. |
| 5 | Phone screenshots looked cut off on the right. | A false alarm. The headless browser would not shrink its window to 390px, so the screenshot cropped a wider page. | Re-tested using true 375px-wide frames. Every page fit. Time was spent on a problem that was not real. |
| 6 | The first attempt to measure overflow by script failed. | Browsers block a local file from reading a page served by `localhost`. | First fell back to judging by eye. Later, a temporary test page was placed inside the app so it shared the same origin, which allowed real measurements. The test page was deleted afterward. |
| 7 | Unwanted up/down scroll arrows on the Loans filter tabs. **Found by George, not by the AI's checks.** | The tab row was allowed to scroll sideways, and the active tab's underline stuck out 1px below the row. That 1px made the row vertically scrollable. | The divider line was redrawn inside the row and vertical scrolling was turned off. Measured afterward: no vertical overflow. |
| 8 | The table-wrapping fix would have broken the phone layout. | The new column-width rules had higher priority than the phone rules and would have squeezed cells to 1% width. | Caught on re-reading the CSS before testing. A phone-size override was added. |
| 9 | An error message when stopping the test server. | George's own development server was already using port 5173, so the AI's second server exited immediately. | Harmless. The screenshots were taken from George's running server, which served the same files. |
| 10 | The Books table would still have scrolled sideways at about 1440px with the form open beside it. | The side-by-side layout left the table too little width. | The form now stacks above the table on screens up to 1520px. **This was based on a width estimate. The 1440px case with the form open was not measured.** |
| 11 | **The commit failed, and the push ran anyway.** | PowerShell split the commit message at the quotation marks around "Backend not connected". The push was chained after the commit without checking that the commit had succeeded. | The push only created the branch on GitHub at the existing `main` commit, so no unreviewed work went up. The commit was redone from a message file. Pushes are now only run after a successful commit. |
| 12 | A GitHub command-line query failed. | The same PowerShell quoting problem. | Used plain JSON output instead. |

#### Approaches that worked

- **Planning before coding.** The plan surfaced the missing assignment brief and the missing API specification before any code depended on them.
- **Screenshot review with a headless browser.** It caught the desktop menu-button bug (item 4) before George saw it.
- **A temporary same-origin test page.** It turned visual guesses into measurements for the final three fixes.
- **One setting for backend status.** A single `BACKEND_CONNECTED` value in `src/config/backend.js` controls the status label, the disabled buttons, and the dashboard placeholders.
- **Human review in the real browser.** George's screenshot found the scroll-arrow bug that the AI's own checks had missed.
- **Feature branch and pull request.** The design work stayed off `main` until it could be reviewed.

#### Approaches that did not work

- **Guessing the assignment scope and API** (item 1). Replaced by waiting for the official brief and the real `openapi.json`.
- **Trusting small headless-browser window sizes** (item 5). They do not produce a true phone-width page.
- **Measuring a `localhost` page from a local file** (item 6).
- **Passing multi-line messages with quotation marks directly on the PowerShell command line** (items 11 and 12).
- **Chaining a push after a commit without a success check** (item 11).
- **Closing the mobile menu with a React effect.** Written first, then replaced before testing with a simpler click handler on each link.

#### Technical decisions and reasoning

| Decision | Reasoning |
|---|---|
| JavaScript, not TypeScript | George's choice for the assignment. |
| Vite's standard React template | The official starting point. It also supplied the `oxlint` linter used for the lint checks. |
| React Router for navigation | Each page gets its own address, so pages can be linked, refreshed, and reviewed individually. |
| No API code, no backend address, no mock server | Team rule. The frontend must match Asha's real contract, and guessed endpoints would have to be rewritten. |
| All sample data in one labeled file (`src/data/sampleData.js`) | It is easy to find and delete when the real API is connected. Its field names are placeholders, not a proposed database design. |
| Dashboard shows "—" instead of numbers | Counts invented for display would look like real data. |
| Disabled actions stay visible | Reviewers can see the intended layout, and the interface does not pretend the actions work. |
| Plain CSS with shared design values in `src/styles/tokens.css`; no component library | Keeps dependencies minimal. Colors, spacing, and type sizes can each be changed in one place. |
| White, light-only design | Matches the design request for a clean white interface with purple and gold accents. |
| Shared components (`DataTable`, `FormPanel`, `EmptyState`, and others) | The three list pages stay consistent, and each page has one obvious place to swap sample data for API calls. |
| Form stacks above the table below 1520px | Prevents sideways scrolling in the Books table (item 10). |

#### Testing and verification

**Passed:**

- `npm install`: completed with 0 reported vulnerabilities.
- `npm run lint`: no warnings or errors, on every run.
- `npm run build`: succeeded on every run. The final build processed 45 modules.
- Development server: confirmed serving the application at `http://localhost:5173`.
- Visual check at 1440px: Dashboard, Books, Members, and Loans.
- Visual check at 375px: Dashboard, Books, and Loans, with no sideways page scrolling.
- Measured: Books table at 1280px with the Add book form open fits with no sideways scroll.
- Measured: Loans tabs at 375px have no vertical overflow.
- Measured: the member email tooltip appears on keyboard focus.

**Not verified (honest gaps):**

- No automated tests exist. Every check above was lint, build, or manual.
- The Members page was not checked at phone width.
- The Edit forms, the Add member form, and the New checkout form were not looked at while open. Only the Add book form was.
- The "Empty state" view on each page was not looked at.
- The email tooltip was tested with keyboard focus, not with an actual mouse hover.
- The Books table at 1440px with the form open was not measured (item 10).
- Only Microsoft Edge was used. No other browser was tested.
- The purple and gold are approximations of the Lipscomb colors, not official values.

#### How AI tools were used

- **Tool:** Claude Code, Anthropic's AI coding assistant, running inside VS Code. The model for this session was Claude Opus 5.5.
- **What the AI did:** checked the repository, drafted the plan, wrote the code and styles, ran lint and build, took and inspected screenshots, wrote the commit messages and the pull request description, and created the commits and pull request when asked.
- **What George did:** set the scope from the official assignment, set the rules (no invented endpoints, no mock backend, labeled sample data only, nothing committed without review), reviewed every stage in the browser, found the scroll-arrow bug, requested the three improvements, and approved each commit and push.
- **Disclosure:** both commits carry a `Co-Authored-By: Claude` line, and the pull request description states that it was generated with Claude Code.
- **Where the AI fell short:** items 1, 2, 5, and 11 in the table above were the AI's own mistakes or wrong assumptions. Item 7 was missed by the AI's checks and found by George.

#### Collaboration between George and Asha

- **Division of work:** George owns the frontend in this repository. Asha owns the backend in a separate repository.
- **Agreed approach:** the backend's own `openapi.json` is the contract. Once Asha shares the backend repository, it will be cloned into a sister folder next to this one.
- **Status on this date:** the backend repository had not yet been shared, and pull request #1 had no reviews or comments.
- **Not recorded:** any discussion between George and Asha outside the development sessions. *(George: add notes here.)*

---

### November 24 to 29, 2026 — No recorded activity

No commits, pushes, or pull request activity took place in this repository during these six days. The period included Thanksgiving break (Thanksgiving Day was November 26). Pull request #1 stayed open and unreviewed, and the backend repository had not been shared.

---

### November 30, 2026 — Development log created

**Who:** George, working with Claude Code inside VS Code. The model for this session was Claude Fable 5.2.

#### Activities

- Reviewed the Git history, branches, and pull request record on GitHub. Confirmed nothing had changed since November 23.
- Created this file, `DEVELOPMENT_LOG.md`, covering November 23 through November 30.
- Set a standing practice: the log is updated at the end of every development session. Every entry covers accomplishments, failures, challenges, technical decisions, testing results, collaboration, AI mistakes, and lessons learned.
- George reviewed the first draft and approved a separate documentation branch.
- Reviewed the draft for accuracy and for private information, because the repository is public (results below).
- Created the `docs/development-log` branch from `main`, committed the log, pushed it, and opened pull request #2. Neither pull request was merged.

#### Technical decisions and reasoning

| Decision | Reasoning |
|---|---|
| The log goes on its own branch and pull request, not into pull request #1 | Pull request #1 is the design work George already approved. Adding to it would change something that is waiting for review. |
| The branch starts from `main` | The log does not depend on the interface code, so either pull request can be merged first. |

#### Testing and verification

**Passed:**

- Commit IDs, dates, times, sizes, branch positions, and pull request state were checked against Git and GitHub.
- Privacy scan of this file: no email addresses, no file paths from a personal computer, no account credentials. The only personal details are George's and Asha's names and GitHub usernames, which were already public in `README.md`.
- Pull request #1 and the `feature/library-ui-layout` branch were confirmed unchanged after this work.

**Not verified:**

- `npm run lint` and `npm run build` were not re-run today. No application code changed, and this branch adds only a Markdown file.
- The interface gaps listed in the November 23 entry are all still open.

#### AI mistakes and corrections

The accuracy review found three problems in the AI's first draft of this log. All were corrected before the commit.

| # | Problem in the first draft | Correction |
|---|---|---|
| 1 | It said the frontend "has been blocked since November 23". That overstated it. The interface work on November 23 did not need the backend. Only the connection step is waiting. | Reworded in "Lessons learned". |
| 2 | Two sentences could be read as criticism of Asha: one said Asha "had not reviewed" pull request #1, and one called a teammate dependency "a schedule risk". The record supports neither reading. The backend was always expected after the break, and no review had been requested from Asha on GitHub. | Both sentences were rewritten to state only the facts. |
| 3 | It described the lockfile as "most of" the first commit without the number. | Replaced with the exact count (1,411 of 1,646 lines). |

#### Later the same day: merge, branch update, and re-verification

*Everything above this heading was written before pull request #2 was merged, and is kept as it was. This part records what happened afterward.*

**Activities**

1. George approved pull request #2. It was merged into `main` (`68214f4`). Pull request #1 was left open.
2. Switched back to `feature/library-ui-layout` and merged `main` into it (`0248d15`), so this log sits alongside the interface code. The merge had no conflicts and added only this file.
3. Restarted the development server. The old one had been running since 11:18 AM, through four branch switches.
4. Re-verified the Dashboard, Books, Members, and Loans pages, and re-ran lint and build.

**Wins**

- 🏆 **First pull request merged into `main`.**
- The merge of `main` into the feature branch was clean. Compared with the version on GitHub, the only difference is this log.
- All four pages load correctly on the merged branch.
- Pull request #1 is exactly as it was on November 23.

**Challenges and how they were resolved**

| # | What went wrong | Cause | Resolution |
|---|---|---|---|
| 1 | Two of George's instructions pulled against each other: keep pull request #1 unchanged, and bring `main` into its branch. | On GitHub, a pull request shows every commit pushed to its branch. Pushing the merge would add a commit to pull request #1. | The merge was made locally and **not pushed**. The log is available next to the interface on George's computer, and pull request #1 is untouched. Pushing waits for George's decision. |
| 2 | The first page check reported **FAIL for all four pages**. This was a false alarm. | An AI testing mistake. Microsoft Edge is a windowed program and does not send its output to the PowerShell pipeline, so the check received empty text and compared it against the expected content. | The check was rewritten to save Edge's output to files. All four pages then passed. The application was never broken. |
| 3 | The screenshots from that first attempt were also not created. | The same cause as item 2. | Retaken using the corrected method. |
| 4 | The running development server was stale. | It was started before the branch switches made earlier in the day. | Stopped and restarted on port 5173, as George asked. |

**Technical decisions and reasoning**

| Decision | Reasoning |
|---|---|
| Merge commit for pull request #2 (not squash) | Keeps the original commit `a4b63f3` in the history, so the IDs recorded in this log stay valid. |
| Merge `main` into the feature branch (not rebase) | A rebase would rewrite commit `8925969`, which is already on GitHub and in pull request #1. |
| Do not push the merge | Keeps pull request #1 unchanged, as George instructed. |
| Check each page's rendered content, not only the server's response | Every address in this application returns the same starting file, so a successful response does not prove a page drew correctly. The check loads each page in a browser and looks for content only that page has. |

**Testing and verification**

*Passed (on `feature/library-ui-layout` at `0248d15`):*

- Development server responds at `http://localhost:5173`.
- **Dashboard:** heading present, with the "Integration progress" panel, the "Awaiting backend" placeholders, and the "Backend not connected" label.
- **Books:** heading present, with sample rows (title and ISBN), the sample-data notice, and the "Backend not connected" label.
- **Members:** heading present, with sample member cards (name and email), the sample-data notice, and the "Backend not connected" label.
- **Loans:** heading present, with status labels, the disabled "Mark returned" action, the sample-data notice, and the "Backend not connected" label.
- Screenshots of all four pages at 1280px wide were inspected and looked correct.
- `npm run lint`: no warnings or errors.
- `npm run build`: succeeded, 45 modules.

*Not verified:*

- The interface gaps listed in the November 23 entry are still open. Today's checks loaded each page but did not click anything.
- Only Microsoft Edge was used.

**AI mistakes and corrections**

- The false FAIL results (item 2 above). The AI's first verification method was wrong for this Windows setup and had to be replaced.
- The AI had already used Edge's screenshot feature successfully on November 23, but assumed a different Edge feature (printing the page content) would behave the same way from PowerShell. It did not.

**Collaboration between George and Asha**

- No change. The backend repository has not yet been shared. Pull request #1 has no reviews or comments.
- *(George: add any contact with Asha today here.)*

**Lessons from this part of the session** (also added to the running list)

- When a test fails, check the test before suspecting the application. An empty result is a sign the check itself did not run.
- A pull request is a live view of a branch. Anything pushed to that branch changes the pull request.
- Restart long-running tools after switching branches.

#### Third part of the session: second server restart and a full interface test

**Activities**

1. George asked for the development server to be restarted so George could view the application. It was restarted on port 5173, and George confirmed the purple-and-gold application displayed correctly in George's browser.
2. Ran a full interactive test of all four pages: navigation, search, filters, form panels, empty states, responsive layouts, and accessibility.
3. Created `INTEGRATION_TESTING_CHECKLIST.md`, a checklist for testing the frontend once it is connected to the real backend. It names no endpoints or field names. Those are to be filled in from `openapi.json`.
4. Reported the findings to George. **No application code was changed.** Fixes wait for George's approval.

**The server restart issue**

Restarting the server meant stopping the one the AI had started earlier. A moment later the tool reported that a background task had "failed with exit code 255". That report was about the old server being stopped on purpose. The new server was already running and serving the application. It looked like a failure and was not one.

**How the test was done**

A script drove a real copy of Microsoft Edge, with no visible window, through its developer-tools connection. It loaded pages, clicked buttons, typed into fields, pressed keys, moved the mouse, resized the window to nine widths, and measured the result. The script was kept outside the repository, so the test changed nothing in the project.

This fixed the weakness of the checks on November 23 and earlier today, which only loaded pages and looked at them.

**Results**

| | Count |
|---|---|
| Checks run | 166 |
| Passed | 123 |
| Failed | 9 |
| Observations recorded for review | 34 |
| Browser console errors or warnings | 0 |

The test was run twice. The second run added a sweep of table widths. Every result from the first run repeated exactly in the second.

*What passed:*

- **Navigation:** all four pages load directly from their addresses; sidebar links, Dashboard cards, and the browser Back and Forward buttons work; an unknown address shows "Page not found".
- **Dashboard:** placeholders are shown in place of numbers; the three section cards and the progress checklist are correct.
- **Books:** search by title, author, full ISBN, and partial ISBN; search ignores upper and lower case and extra spaces; a clear message when nothing matches; the empty state; Add and Edit forms open and pre-fill correctly; Cancel and X close them; Delete does nothing; pressing Enter in the form saves nothing.
- **Members:** search by name and email; the empty state; Add and Edit forms; Remove does nothing; the email tooltip appears on a real mouse hover.
- **Loans:** all four filter tabs and their counts; search by book and member; search and filter combined; Mark returned does nothing; the overdue date is highlighted; the checkout form lists only available books and active members.
- **Responsive:** no page scrolls sideways at 1920, 1440, 1280, 1024, 900, 768, 414, 375, or 320px; the "Backend not connected" label is fully visible at every width; the phone menu opens, closes, and navigates; tables become labelled cards on phones.
- **Color contrast:** 38 of 40 text colors measured meet the 4.5:1 guideline.

*Bugs and usability issues found:*

| ID | Severity | Finding | Evidence |
|---|---|---|---|
| B1 | High | The add/edit form opens out of view. On screens 1520px wide or narrower, the form is placed above the list. If the page is scrolled down, clicking Edit appears to do nothing. | At 1280x700, scrolled to the last row: the form was entirely off-screen. Confirmed by screenshot. |
| B2 | Medium | Moving to another page keeps the old scroll position. | Navigating from a scrolled Books page landed 281px down the Members page. |
| B3 | Medium | The Books table scrolls sideways inside its frame at some widths. The page itself does not scroll. | Books: 721 to 768px and 901 to 1024px, with up to 177px hidden. Loans: 901 to 960px, with up to 73px hidden. |
| B4 | Low | A book's year displays differently in two places. | The Odyssey: "700 BC" in the table, "-700" in the edit form. |
| B5 | Low | Search limits. | An ISBN typed with hyphens finds nothing. Words from two fields ("jane austen pride") find nothing. Years and dates are not searchable. |
| B6 | Low | The Loans tab counts ignore the search text. | With a search matching 1 loan, the tabs still showed 7, 5, 1, 2. |
| B7 | Low | On small phones the "Returned" tab is off-screen with no hint that the tabs can be swiped. | At 375px, 127px of the tab row is hidden. |
| B8 | Low | The checkout form allows a due date in the past. In the empty state its dropdowns are empty, with no explanation. | No earliest date is set on the field. |
| B9 | Low | The browser tab title is the same on every page. | "Library Application" on all four. |
| B10 | Unverified | Three of six member emails are cut off at 1280px and at 375px. The tooltip covers mouse and keyboard, but a touch screen was not tested. | |

*Accessibility concerns found:*

| ID | Severity | Finding | Evidence |
|---|---|---|---|
| A1 | High | On small screens, the Tab key reaches the menu links while the menu is closed and invisible. | At 375px, the first four Tab presses landed on off-screen links. |
| A2 | Medium | Opening a form does not move keyboard focus into it, and closing it loses focus. Escape closes neither the form nor the phone menu. | Focus stayed on "Add book" after opening, and fell to the page body after closing. |
| A3 | Medium | Row buttons share one name, so a screen reader cannot tell which row each belongs to. | "Edit" x8, "Delete" x8, "Remove" x6, "Mark returned" x5. |
| A4 | Medium | Two text colors are below the contrast guideline. | "Awaiting backend": 3.51:1. Disabled row actions: 2.25:1. The guideline is 4.5:1. |
| A5 | Medium | The reason an action is disabled is shown only in a hover tooltip, which touch, keyboard, and screen-reader users do not get. | |
| A6 | Low | The Dashboard checklist shows done and not-done by icon and color only. | 0 of 5 items carry text for a screen reader. |
| A7 | Low | Heading levels are irregular. | The Members page skips from level 1 to level 3. "Page not found" has no main heading. |
| A8 | Low | The keyboard focus ring is a faint shadow with no outline, so it would disappear in Windows high-contrast mode. There is no "skip to content" link and no reduced-motion setting. | |
| A9 | Low | The member email tooltips add six extra Tab stops with no described role. | |
| A10 | Low | Some touch targets are 30 to 32px tall. | Above the 24px minimum, below the 44px often recommended. |

**Not verified**

- Only one browser engine was used (Microsoft Edge). No other browser was tested.
- No screen reader was used. The accessibility findings come from measurements and code inspection, not from listening to the pages.
- No real phone or touch screen was used. Phone layouts were tested by resizing a desktop browser.
- Most clicks were sent by script. Only the hover test and the key presses used real input events.
- No fixes were made, so none of the findings above has been re-tested.
- The test script is not part of the repository and is not an automated test suite. It would need to be added to the project, with approval, to be re-run later.

**AI mistakes and corrections**

Today's test showed that several things in the AI's November 23 work, and in its earlier reports, were wrong or weaker than stated.

| # | Mistake | Correction |
|---|---|---|
| 1 | **A fix caused a new bug.** On November 23 the AI moved the form above the table on screens up to 1520px to stop the table scrolling sideways. It did not test clicking Edit while scrolled down. That change is the cause of B1. | Recorded as B1. A fix is recommended, not yet made. |
| 2 | **A claim was broader than the test behind it.** The November 23 report said the Books table no longer scrolled sideways on desktop. That was only measured at 1280px. The sweep today found it still scrolls inside its frame from 901 to 1024px (B3). | The November 23 entry is left as written. This entry records the correction. |
| 3 | **Defects in AI-written code passed the AI's own checks.** A1, A2, A3, and B2 have been in the code since November 23. The screenshot-based checks could not detect them. | Found today by interactive testing. |
| 4 | **The first version of today's test had the same blind spot as item 2.** It checked whether the page scrolled sideways, but not whether the table scrolled inside its frame. B3 surfaced only because a different check happened to measure the table. | A dedicated width sweep was added and the whole test was re-run. |
| 5 | **One measurement was wrong and was thrown out.** A check reported an element sticking 264px out of the Books table at 320px. It had measured the table's header row, which is hidden on purpose at that width. | Discarded. The correct measurement for that case was 2px. |
| 6 | **A count in this log was wrong in its first draft.** The AI wrote that 43 of 45 text colors passed the contrast check. It had not counted. | Counted from the saved results: 38 of 40. Corrected before George's review. |
| 7 | **An accessibility figure needs a caveat.** The 2.25:1 contrast result (A4) is for disabled buttons, which the contrast guideline formally exempts. It is still reported, because those buttons carry information the user needs to read. | Stated here so the number is not over-read. |

**Technical decisions and reasoning**

| Decision | Reasoning |
|---|---|
| Test by driving a real browser, not by reading the code | The earlier checks proved that pages loaded. They could not prove that anything worked when clicked. |
| Keep the test script outside the repository for now | George asked for findings before any changes. Adding test tooling to the project is a change that needs George's approval. |
| Report findings without fixing them | George's instruction. It also keeps today's results as a clean baseline to compare against after fixes. |
| The integration checklist names no endpoints or fields | The team's rule is to build only against the real `openapi.json`. The checklist leaves blanks to fill in from it. |

**Recommendations made to George** (none acted on yet)

1. **Fix first, before the backend arrives:** B1, A1, A2, and B2. They are small, they need no backend, and B1 and A1 would be noticed in a demonstration.
2. **Fix next:** B3, A3, A4, A5, A6, A7, A8, and B9.
3. **Decide during integration:** B4, B5, B6, and B8. Each depends on how the backend handles years, search, and loan rules.
4. **Add the test script to the project** as a repeatable check, so the same 166 checks can be re-run after every change.

**Lessons from this part of the session** (also added to the running list)

- Loading a page is not the same as testing it. Interactive testing found two High findings that screenshots and builds had missed for a week.
- Every fix needs its own test of the thing it might break. The fix for sideways scrolling created the hidden-form bug.
- A claim of "verified" should say what was measured. "No sideways scrolling on desktop" was true at 1280px and false at 1024px.
- A tool reporting a failure is not always a failure. Stopping a server on purpose produced a "failed" notice.
- Accessibility has to be tested on purpose. None of the accessibility findings were visible in a screenshot.

#### Fourth part of the session: four approved fixes and a repeatable test

*The sections above record the state before any fixes. This part records the first application code changes since November 23.*

**Activities**

1. George reviewed the findings and approved fixing B1, A1, A2, and B2 first. George also approved adding the test script to the repository.
2. Saved the test results from before the fixes as a baseline for comparison.
3. Made the four fixes.
4. Moved the test script into the project as `tests/ui-check.mjs`, with an `npm run test:ui` command, and added checks for the new behavior.
5. Re-ran every check, plus lint and build, and compared the results with the baseline.
6. Updated `README.md`, this log, and `INTEGRATION_TESTING_CHECKLIST.md`.

**What was changed**

| Finding | Fix | Files |
|---|---|---|
| B1: form opens out of view | When a form opens, it scrolls itself into view below the top bar if its top is not visible. | `src/components/FormPanel.jsx`, `src/styles/components.css` |
| B2: page keeps old scroll position | A newly opened page starts at the top. Browser Back and Forward are left alone so the browser can restore the earlier position. | `src/components/Layout.jsx` |
| A1: Tab reaches the closed phone menu | The closed menu is now fully hidden, not only moved off-screen, so the keyboard and screen readers skip it. The slide animation is kept. | `src/styles/layout.css` |
| A2: keyboard focus and Escape | Opening a form or the phone menu moves keyboard focus into it. Closing returns focus to the button that opened it. Escape closes both. | `src/components/FormPanel.jsx`, `src/components/Layout.jsx` |

The three page files (`BooksPage.jsx`, `MembersPage.jsx`, `LoansPage.jsx`) did not need to change, because all three share the one form component. No colors, spacing, or layout rules were changed.

Supporting changes: `tests/ui-check.mjs` (new), `package.json` (one new command), `.gitignore` (ignores the test output folder), and `README.md` (how to run the checks).

**Before-and-after results**

| | Before fixes | After fixes |
|---|---|---|
| **The original 166 checks** | | |
| Passed | 123 | 125 |
| Failed | 9 | 7 |
| Observations | 34 | 34 |
| **New checks added for the fixes** | not applicable | 14, all passed |
| **Total checks** | 166 | 180 |
| Total passed | 123 | 139 |
| Total failed | 9 | 7 |
| Checks that passed before and fail now | not applicable | **0** |
| Browser console errors or warnings | 0 | 0 |
| `npm run lint` | passed | passed |
| `npm run build` | passed | passed (45 modules) |

*The two checks that went from failing to passing:*

- B1: clicking Edit on the last row while scrolled down at 1280x700. The form is now visible.
- A1: at 375px with the menu closed, the Tab key no longer lands on hidden links.

*The five observations whose recorded value changed, all as intended:*

| Observation | Before | After |
|---|---|---|
| Scroll position after moving to another page | 281px down | 0 (top) |
| Keyboard focus after opening a form | Stayed on the "Add book" button | Inside the form |
| Form still open after pressing Escape | Yes | No |
| Keyboard focus after closing a form | Lost (page body) | Back on the "Add book" button |
| Phone menu still open after pressing Escape | Yes | No |

*The 14 new checks:* a new page starts at the top; focus moves into the form; Escape closes the form; focus returns after Escape and after Cancel; the form's top is visible and focused when opened while scrolled down, on Books, Members, and Loans at 1280px and on Books and Members at 375px; the desktop sidebar is still reachable at 1024px; focus moves into the phone menu; Escape closes the menu and returns focus; the closed menu is hidden.

*The 7 checks still failing* are findings that were not part of this round: B3 (table scrolls sideways inside its frame, five checks) and A4 (two color contrast results). Their measurements are identical to the baseline.

**Did the fixes introduce new problems?**

None were found. Every check that passed before still passes. The 1024px check confirms the desktop sidebar was not hidden by the phone-menu fix. Screenshots of the form at 1280px and 375px and of the open phone menu at 375px show the purple-and-gold design unchanged.

One visible difference is intended: when the phone menu opens, the current page's link now shows the keyboard focus ring, because focus moves there.

**Challenges and how they were resolved**

| # | What went wrong | Cause | Resolution |
|---|---|---|---|
| 1 | One of the new checks failed on the first run: after Escape closed the phone menu, keyboard focus was lost and did not return to the menu button. | **The development server was serving an out-of-date copy of one file.** Three edits were made to `Layout.jsx` in quick succession, and the server did not pick up the last one, which connected the code to the menu button. The code on disk was correct. | Found by tracing focus events step by step. Once the server re-read the file, the check passed. The server was then restarted and the whole suite re-run from a clean start. |
| 2 | Four extra test runs were spent on item 1: three diagnostic runs and one repeat of the full suite. | The AI first suspected its own code, then React's timing, then the test harness, before checking whether the browser was running the same code that was on disk. | See "AI mistakes" below. |
| 3 | A second "failed with exit code 255" notice appeared. | The same harmless cause as earlier today: the old server being stopped on purpose for the restart. | Ignored after confirming the new server was running. |
| 4 | The test command now ends with an error status. | By design. It reports an error while any check fails, and 7 known findings still fail. | Explained in `README.md`. It will report success once B3 and A4 are fixed. |

**AI mistakes and corrections**

| # | Mistake | Correction |
|---|---|---|
| 1 | **Edited a file three times in a row without confirming the running application had picked up each change**, then ran the full test against a stale copy. | Server restarted, suite re-run. Going forward: restart the server, or confirm the served file, before a test run that follows code edits. |
| 2 | **Looked in the wrong place first.** A failing check after a code change was assumed to mean the new code was wrong. The AI was about to rewrite working code. | The step-by-step trace showed the code was correct before anything was rewritten. |
| 3 | **Put a temporary debugging line into application code** to find the cause. | Removed afterward, and confirmed by search that none remains. Lint and build were run after its removal. |
| 4 | **Added a comment switching off a lint rule that is not enabled in this project.** It was a guess, not based on a real warning. | Removed before the first test run. |
| 5 | **"166 checks" is no longer the exact number.** George asked for the same 166 checks to be repeatable. Two had to be adjusted, because Escape now closes things the old steps expected to stay open, and 14 were added. | The original 166 keep their exact names, so they still compare one-to-one with the baseline. The total is now 180, and this log reports both numbers. |
| 6 | **Three of the new checks are filed under the wrong heading.** The Members and Loans form-visibility checks are labelled "books" in the test output. | Not fixed. It does not affect results. Noted so the labels can be tidied when the script is next edited. |

**Technical decisions and reasoning**

| Decision | Reasoning |
|---|---|
| Focus moves to the form panel itself, not to its first text field | Focusing a text field on a phone opens the on-screen keyboard immediately, which would cover the form the user just asked to see. |
| The form only scrolls when its top is not visible | On wide screens the form sits beside the table and is already in view. Scrolling then would move the page for no reason. |
| The closed menu is hidden with a delayed visibility change | Hiding it at once would cut off the slide-out animation. The delay waits for the slide to finish. |
| Escape is handled by the form and the menu themselves, not by one page-wide rule | A page-wide rule would close things the user did not mean to close. |
| Back and Forward do not reset the scroll position | Returning to where you were is what people expect from the Back button. |
| The test script uses only what Node already includes | No new packages to install or keep up to date. It finds Edge or Chrome on its own. |
| Test results and screenshots are not committed | They change on every run and would clutter the history. |
| The test reports an error status while any check fails | A passing status with known failures would hide them. |
| Only the four approved findings were fixed | The other sixteen were left exactly as they were, as agreed, so this round stays small and reviewable. |

**Not verified**

- **A real phone or touch screen.** The phone-menu and form fixes were tested in a resized desktop browser only.
- **A screen reader.** The focus changes should improve what is announced, but nothing was listened to.
- **Other browsers.** Only Microsoft Edge was used. Safari does not give a button keyboard focus when it is clicked, so "focus returns to the button that opened the form" may not work there.
- **Back and Forward scroll position.** It was left to the browser on purpose and was not tested.
- **Escape inside an open dropdown or date picker.** It should close only that control, not the whole form. This was not tested.
- **The stale-file explanation in challenge 1** is a conclusion from evidence, not something observed directly: the check failed, the code on disk was correct, and the check passed once the file was re-read, with no change to the logic.
- **The test script on another computer.** It has only been run on George's Windows machine. The Mac and Linux browser locations in it are untested.

**Wins**

- 🏆 **The project has its first repeatable automated check.** 180 checks run with one command.
- Both High findings (B1 and A1) are fixed and verified.
- Zero regressions across the 123 checks that were already passing.
- A before-and-after comparison is now built into the test command, for use after every future change.
- The fixes needed changes to only four application files, because the three pages share one form component.

**Lessons from this part of the session** (also added to the running list)

- Before trusting a test result, make sure the browser is running the code you just wrote. A stale development server produced a failure in correct code.
- When a new test fails, there are three suspects: the code, the test, and the environment. Check all three before changing any of them.
- Shared components pay off. One fix to the form component fixed three pages.
- Keep a baseline. The before-and-after comparison is what makes "nothing else broke" a measured statement, not a hope.
- Remove debugging code the moment it has done its job, and check that it is gone.

**How these changes should be split into pull requests** (George's instruction: keep documentation separate from code)

| Group | Files |
|---|---|
| Code: fixes and test script | `src/components/FormPanel.jsx`, `src/components/Layout.jsx`, `src/styles/components.css`, `src/styles/layout.css`, `tests/ui-check.mjs`, `package.json`, `.gitignore`, and the "Interface checks" section of `README.md` |
| Documentation | `DEVELOPMENT_LOG.md`, `INTEGRATION_TESTING_CHECKLIST.md` |

`README.md` is grouped with the code because it documents the new command. Nothing has been committed. George decides the branches.

#### Fifth part of the session: commits and two pull requests

**Activities**

1. George reviewed the fixes and results and approved the branch plan: code to `feature/library-ui-layout` (pull request #1), documentation to a new branch from `main`.
2. Re-ran lint and build, then committed the code in two commits: the four fixes (`b5dc36a`) and the test script with its command and README section (`0b53007`). Files were staged by name, so the two documentation files stayed out of both commits.
3. Pushed `feature/library-ui-layout`. This also pushed the merge of `main` made earlier in the day (`0248d15`), which had been held back until George approved updating pull request #1.
4. Rewrote the description of pull request #1 to cover the fixes, the test script, the before-and-after results, the 7 known failing checks, and what was not tested.
5. Created the `docs/testing-checklist-and-log` branch from `main`, committed this log and `INTEGRATION_TESTING_CHECKLIST.md`, pushed it, and opened pull request #3.
6. Checked both pull requests, then returned to `feature/library-ui-layout`.

Neither pull request was merged, and no branch was deleted. No further fixes were started.

**Verification**

- Pull request #1 lists 32 changed files and 4 commits. None of the 32 is a documentation-only file: `DEVELOPMENT_LOG.md` does not appear, because the copy the merge brought in is identical to the one already on `main`.
- Before any branch work, copies of both documentation files were saved outside the repository and their checksums recorded, so the files on the new branch could be compared with the originals.
- `npm run lint` and `npm run build` passed immediately before the code was committed.

**Testing limitations of this step**

- The 180-check interface test was **not** re-run after the commits. It was last run on the same application code before committing. The only files edited between that run and the commits were `README.md` and the two documentation files, none of which the application loads.
- Pull request #1 was checked by its file list, commit list, and state. Its description was not proofread on the GitHub website.
- Nobody other than George and the AI has reviewed either pull request.

**AI mistakes and corrections**

| # | Mistake | Correction |
|---|---|---|
| 1 | **The original description of pull request #1 contained a claim that today's testing disproved.** Written on November 23, it said the Books table does not scroll sideways on desktop. | The rewritten description removes the claim and lists the finding (B3) under "Known failures". |
| 2 | **Pushing the branch published more than the two new commits.** The earlier merge commit went with them. This was expected and approved, but the AI's summary before the push described "two commits". | The pull request description lists all four commits and explains that the merge adds nothing to the changes. |

**Challenges**

No command failed in this step. The commit messages and pull request descriptions were written to files first, which avoided the quotation-mark failure of November 23.

**Technical decisions and reasoning**

| Decision | Reasoning |
|---|---|
| Two code commits, not one | The fixes change how the application behaves. The test script is tooling. Separate commits let either be reviewed or reverted alone. |
| Stage files by name, never "add everything" | The working folder held code and documentation changes together. Naming files was the only way to keep them in separate pull requests. |
| Documentation branch starts from `main`, not from the feature branch | It can be merged whether or not pull request #1 has been merged, as with pull request #2. |
| `README.md` goes with the code | It documents the `npm run test:ui` command, which only exists once that code is merged. |

**Lessons from this part of the session** (also added to the running list)

- Pushing a branch publishes every commit on it that has not been pushed, not only the newest ones. Check the list first.
- When code and documentation changes share a working folder, stage files by name.
- Update a pull request's description when its contents change. A description that was accurate a week ago can be wrong today.

#### Sixth part of the session: review of pull request #3, and the second round of fixes

**Activities**

1. George asked for pull request #3 to be reviewed for accuracy and privacy before merging, and for the next four findings to be fixed: B3, A3, A4, and A5.
2. Reviewed pull request #3. The privacy scan was clean. The accuracy check found four problems (listed under "AI mistakes" below).
3. Implemented the four fixes and ran the full test. The results were reported to George before anything was committed.
4. George set a documentation rule: **use names or team roles in project documentation, not pronouns.**
5. George approved merging pull request #3 on the condition that the review was clean. It was not yet clean, so the problems were corrected on that pull request's branch first (commit `a70d678`), the review was repeated, and only then was it merged (`48327ef`).
6. Preserved the eight modified files three ways before any branch change: two local commits, a patch file, and file copies outside the repository.
7. Merged `main` into `feature/library-ui-layout` (`8441717`) so the journal and the checklist sit alongside the interface code. The merge changed only the two documentation files. All eight fix files matched their backups afterward.
8. Restarted the development server, re-ran the full test, lint, and build on the exact commit to be pushed, then pushed and rewrote the description of pull request #1.
9. Wrote this entry and updated `INTEGRATION_TESTING_CHECKLIST.md` on a new branch from `main`, in a separate pull request (#4).

Pull request #1 was not merged. No branch was deleted. The next round of fixes was not started.

**What was changed**

| Finding | Fix | Files |
|---|---|---|
| B3: tables scrolled sideways inside their frame | The switch from table to stacked cards now depends on the width of the table's own frame, not the window. The window-based rule ignored the sidebar and an open form, which both take width from the table. Card cells also wrap, which removed a 2px overflow at 320px. | `DataTable.jsx`, `components.css` |
| A3: row buttons shared one name | Each row button is named for its row, such as "Edit: Pride and Prejudice" or "Remove: Jordan Ellis". The visible text is unchanged. | `DisabledAction.jsx`, `BooksPage.jsx`, `MembersPage.jsx`, `LoansPage.jsx` |
| A4: two text colors below the contrast guideline | "Awaiting backend" uses a new, darker gold. Switched-off row actions are no longer faded; they use a solid gray. | `tokens.css`, `components.css` |
| A5: the reason an action is switched off was only in a hover tooltip | One visible sentence under each list, such as "Delete is turned off until the backend is connected." Every switched-off action is linked to it for screen readers. The tooltip is kept. | `DisabledAction.jsx`, the three page files, `components.css` |

Seven application files changed, plus `tests/ui-check.mjs`. No API endpoints and no mock backend were added.

**Before-and-after results**

| | First run | After round 1 | After round 2 |
|---|---|---|---|
| Total results | 166 | 180 | 193 |
| Passed | 123 | 139 | 159 |
| Failed | 9 | 7 | **0** |
| Observations | 34 | 34 | 34 |
| Passed before, failing now | not applicable | 0 | 0 |
| Browser console errors or warnings | 0 | 0 | 0 |
| `npm run lint` and `npm run build` | passed | passed | passed |

Round 2 in detail, compared with the 180-result baseline:

- **7 checks went from failing to passing.** Five were B3 and two were A4.
- **0 checks went from passing to failing.**
- **13 checks were added**, all passing: the Books table is shown as a table at 1280px and 850px and as cards at 1024px and 760px; no button name is repeated on the three list pages; every switched-off action points to a visible explanation; the explanation fits the screen at 375px.
- **Measured values:** "Awaiting backend" went from 3.51:1 to 5.06:1. Switched-off row actions went from 2.25:1 to 5.46:1. No table scrolled sideways at any of 13 window widths from 721px to 1366px.
- The test command ended with a success status for the first time.
- The test was run twice with the same result: once before committing, and once on commit `8441717`, the one that was pushed.

**What the 34 observations are**

George asked for this to be made clear, because "193 results, 159 passed, 0 failed" leaves 34 unexplained.

An observation is a measurement the script records **without a pass or fail verdict**. It is not a skipped test and it is not a failure. It writes down what the interface did, for a person to judge.

| Group | Count | Meaning |
|---|---|---|
| Records of open findings | 21 | Evidence for the 12 findings still open. For example: an ISBN typed with hyphens finds 0 rows (B5); the browser tab title is the same on all four pages (B9); 3 of 6 member emails are cut off at 375px (B10). |
| Records of fixed findings | 5 | The measured value is now correct, such as "scroll position after moving to another page: 0". Each is also covered by a pass/fail check. |
| Neutral information | 7 | Nothing is wrong. For example, the heading structure of the Dashboard. |
| Known bad measurement | 1 | It measures a table header row that is hidden on purpose. It was identified as wrong earlier today and should be removed. |

**The important consequence: "0 failed" does not mean no known issues remain.** The 12 open findings are recorded as observations, and an observation cannot fail. The pass and fail counts only cover what the script has been told to judge.

**Design trade-offs**

These are visible changes that George had not seen when the fixes were first reported. The purple-and-gold design is otherwise unchanged.

| Change | What was gained | What it cost |
|---|---|---|
| Cards at mid-size windows | No table scrolls sideways at any tested width. | With the sidebar visible, windows between about 901px and 1093px wide now show Books and Loans as cards. A card list is longer and harder to scan than a table. |
| Switched-off actions are solid gray, not faded | Their labels meet the contrast guideline. | They look less "disabled". The difference from an active button is now color, the cursor, and the note under the list. |
| A note under each list | The reason is visible to everyone, with no hovering. | One more line of text on each page. |
| Darker gold for "Awaiting backend" | Meets the contrast guideline. | Slightly less bright than the accent gold, which is kept for icons. |
| Longer button names for screen readers | Rows can be told apart. | Each name is longer to listen to. |

**Challenges and how they were resolved**

| # | What went wrong | Cause | Resolution |
|---|---|---|---|
| 1 | Pull request #3 could not be merged as first reviewed. | The review found assumed pronouns and two wrong counts. George's approval required a clean review. | Corrected on the pull request's own branch, reviewed again, then merged. |
| 2 | The first pronoun correction missed four places. | The first pass fixed only the lines found by the earlier review. A wider search found more. | A second pass, followed by a search that returned zero. |
| 3 | A review command failed to run. | A syntax error in the AI's own checking script. | No file had been changed. The script was fixed and re-run. |
| 4 | Switching branches was unsafe with eight modified files. | The documentation branch does not contain those files, so Git would refuse the switch or put the changes at risk. | The fixes were committed locally first, with a patch file and file copies as extra backups. |
| 5 | Two more "failed with exit code 255" notices appeared. | The same harmless cause as before: an old server stopped on purpose for a restart. | Ignored after confirming the new server was running the new code. |

No stale-server problem occurred this time. The server was restarted, and the served file checked, before each test run.

**AI mistakes and corrections**

| # | Mistake | Correction |
|---|---|---|
| 1 | **Assumed pronouns for George and Asha.** The AI wrote "he", "his", "she", and "her" in nine places in this log. Nobody had stated them. Two of those lines had already been published on `main` in pull request #2. | All nine replaced with names. The team rule is now names or team roles in documentation. |
| 2 | **A wrong count.** The log said the server had run through "three branch switches". Git's own record shows four. | Corrected in both places. |
| 3 | **An imprecise count.** The log said "about five test runs" were spent on the stale-server problem. It was four extra runs: three diagnostic and one repeat of the full suite. | Corrected. |
| 4 | **Two table rows were numbered out of order.** | Renumbered. |
| 5 | **"0 failed" was reported without explaining the 34 observations.** The first report of round 2 gave the totals and moved on. George had to ask. Twenty-one of those observations record open problems, so the headline number looked better than the real state. | Explained above, in pull request #1, and in the commit message. Turning those observations into pass/fail checks is recommended below. |
| 6 | **The AI's first reading of the merge instruction was too loose.** Its first recommendation was to merge pull request #3 with the known problems and correct them later. George's condition was a clean review. | The problems were corrected before the merge. |
| 7 | **Three new checks are filed under the wrong heading again.** The checks for the "turned off" explanation at 375px are labelled "tablewidth" in the test output. The same kind of mislabel happened in round 1. | Not fixed. It does not affect results. Both sets of labels should be tidied together. |
| 8 | **The fixes passed on the first run, which the AI treated with suspicion only after the fact.** A clean first run can mean the checks are too weak. | Checked by reading the measured values behind each newly passing check and by looking at five screenshots. |

**Technical decisions and reasoning**

| Decision | Reasoning |
|---|---|
| Measure the table's own frame, not the window | The window width does not say how much room the table has. The sidebar takes 248px and an open form takes more. This is the same root cause as B3 and as the hidden-form bug B1. |
| Switch to cards below 740px of frame width | The widest table needs about 725px to show every column. |
| Button names start with the visible word | A person using voice control says what is on the screen ("Edit"). The longer name still begins with it. |
| A visible note, with each button linked to it | A tooltip needs a mouse. A visible sentence works for touch, keyboard, and screen-reader users alike. |
| A new gold for small text, keeping the old one for icons | Small text needs 4.5:1. Icons need only 3:1, so the brighter gold can stay where it is. |
| Correct pull request #3 before merging, not after | George's approval was conditional. It also keeps wording that should not be public from being published a second time. |
| Commit the fixes locally before changing branches | A commit is the safest way to preserve work in Git. Nothing was pushed until the tests had passed again. |
| Re-run the full test on the commit being pushed | In round 1 the test was not re-run after committing, and that was recorded as a limitation. This time it was. |

**Testing limitations**

- **One browser.** Only Microsoft Edge was used.
- **Older browsers.** The table fix uses container queries, which browsers released before about 2023 do not support. In such a browser the table would stay a table and could overflow. This was not tested.
- **No screen reader.** The button names and the link between each button and the explanation were verified by inspecting the page, not by listening to it.
- **No real phone or touch screen.**
- **The 34 observations are not judged**, as explained above.
- **The script has only run on George's Windows computer.**
- **A clean run is a statement about the checks that exist.** It does not show the interface is free of defects.
- **Nobody other than George and the AI has reviewed the code or the documentation.**

**Wins**

- 🏆 **The test suite passed with zero failures for the first time.** 193 results, 159 passed.
- 🏆 **Every one of the original 166 checks that could pass now passes.** The first run had 9 failures.
- Eight of the 20 findings are fixed, including both rated High.
- Two rounds of fixes with zero regressions.
- Two documentation pull requests (#2 and #3) have been merged with no conflicts and no lost work.
- The review of pull request #3 caught wording about real people before it was published a second time.

**Collaboration between George and Asha**

- No change. The backend repository has not yet been shared. Pull request #1 has no reviews or comments.
- George restated the team rule: when the backend arrives, the frontend uses only Asha's actual API.
- *(George: add any contact with Asha today here.)*

**Recommendations made to George** (none acted on)

1. **Turn the 21 observations that record open findings into pass/fail checks**, so the failure count shows the 12 open findings.
2. **Next fixes that need no backend:** A6, A7, A8, and B9.
3. **Decide at integration:** B4, B5, B6, and B8.
4. **Needs a real phone:** B7, B10, A9, and A10.
5. **Look at the mid-size card layout** in a browser between 901px and 1093px wide and decide whether the trade-off is acceptable.

**Lessons from this part of the session** (also added to the running list)

- Do not assume a person's pronouns. In documentation, use names or roles.
- Report every category in a result, not only the good-looking totals. "0 failed" hid 21 records of open problems.
- An approval with a condition is not an approval until the condition is met.
- Fix the cause, not each symptom. B1 and B3 were the same mistake: sizing by the window when the space that mattered was smaller.
- Commit before changing branches. It is the safest backup Git offers.
- When a fix passes on the first try, check that the test could have failed.

#### Seventh part of the session: honest test counts, and the third round of fixes

**Activities**

1. George approved merging pull request #4 after a final accuracy and privacy review. The review was clean, and it was merged (`0201737`).
2. Merged `main` into `feature/library-ui-layout` locally (`1a3c37d`) so the latest journal and checklist sit alongside the interface code. The merge changed only the two documentation files. It was not pushed, because pushing would add to pull request #1 before George's review.
3. Converted every observation that a script can judge into a pass/fail check, and tagged the rest by what they need: the backend, a real device, or a person's judgment.
4. Ran the converted test against the code **before** this round's fixes, to confirm the new checks fail when they should.
5. Fixed four findings: A6, A7, A8, and B9.
6. Ran the complete test, lint, and build again and compared the results.
7. Updated this log and `INTEGRATION_TESTING_CHECKLIST.md`.

Nothing from this round was committed or pushed. Pull request #1 was not merged, and no branch was deleted.

**Accounting for all 193 earlier results**

George asked that every one of the 193 results be accounted for.

| What happened to it | Count |
|---|---|
| Pass/fail checks, kept as they were | 159 |
| Observations converted into pass/fail checks | 14 |
| Observations removed because a pass/fail check already measured the same thing | 5 |
| Observation removed because its measurement was wrong | 1 |
| Observations kept, each now tagged with what it needs | 14 |
| **Total** | **193** |

One of the 159 kept checks was adjusted. "Unknown address shows Page not found" used to look for a level-2 heading specifically. It now looks for the message whatever its heading level, because the heading level was about to change (A7).

*The 14 converted observations became 30 checks:*

| Was observed | Now checked | Checks |
|---|---|---|
| Browser tab title on each page | Each page has its own title that names the page | 1 |
| Whether the Dashboard checklist tells a screen reader what is done | Every checklist item says in text whether it is done | 1 |
| Message shown for an empty list with a typed search | It still says "No books to show" | 1 |
| Touch target heights on two pages | Every touch target is at least 24px tall, the published minimum | 2 |
| Page structure on five pages | On each page: exactly one main heading; heading levels do not skip; every control, field, and table header is named; the main and navigation regions and the page language are present | 20 |
| Whether a skip link exists (part of page structure) | The first Tab stop is a visible "skip to main content" link that moves focus to the main content | 1 |
| Search placeholder text color | It meets the 4.5:1 contrast guideline | 1 |
| Focus indicator, and whether it survives high-contrast mode | It is a solid outline at least 2px wide; the outline has at least 3:1 contrast | 2 |
| Whether the styles respect "reduce motion" | Animations are turned down when the system asks | 1 |

*The 14 kept observations, plus 2 new ones, are tagged:*

| Tag | Count | What they record | Open finding |
|---|---|---|---|
| Needs the backend | 9 | Search behavior for hyphenated ISBNs, years, dates, and words from two fields (4); a year shown two ways (1); tab counts during a search (1); checkout form rules (2); form fields that have no name attribute yet (1, new) | B4, B5, B6, B8 |
| Needs a real device | 6 | Member emails cut off at four window widths (4); the "Returned" tab off-screen at 375px (1); touch targets shorter than 44px (1, new) | B7, B10, A10 |
| Needs human judgment | 1 | Extra Tab stops on the member email tooltips | A9 |

The two new observations hold what was left over from converted ones: field names were part of the page-structure observations, and the 44px question was part of the touch-target observations.

**New total: 159 + 30 + 16 = 205 results.** The test script now refuses to record an observation unless it carries one of the three tags.

**Before-and-after results**

| Run | Total | Passed | Failed | Observations |
|---|---|---|---|---|
| First run | 166 | 123 | 9 | 34 |
| After round 1 (B1, B2, A1, A2) | 180 | 139 | 7 | 34 |
| After round 2 (B3, A3, A4, A5) | 193 | 159 | 0 | 34 |
| After converting observations, **before** round 3 fixes | 205 | 180 | **9** | 16 |
| After round 3 (A6, A7, A8, B9) | 205 | 189 | **0** | 16 |

- **The conversion alone moved the failure count from 0 to 9**, with no change to the application. Those nine failures were the four findings in this round. Until then they had been recorded as observations and did not count.
- **After the fixes: 9 checks went from failing to passing, and 0 went from passing to failing.**
- One observation changed value: Tab stops on the Members page went from 28 to 29. The extra one is the new skip link.
- Browser console errors or warnings: 0 in every run.
- `npm run lint`: passed. `npm run build`: passed, 46 modules (one more than before, for the new page-title file).
- The development server was restarted, and the served files checked, before each test run.

**What was changed**

| Finding | Fix | Files |
|---|---|---|
| A6: Dashboard checklist showed status by icon and color only | Each item now carries hidden text for screen readers: "Done:" or "Not done yet:". Nothing changes visually. | `DashboardPage.jsx` |
| A7: irregular heading levels | Member names are level-2 headings, directly under the page heading. "Page not found" is now that page's main heading. Both look the same as before. | `MembersPage.jsx`, `NotFoundPage.jsx`, `EmptyState.jsx` |
| A8: faint focus ring, no skip link, no reduced-motion setting | The keyboard focus indicator is a solid 2px purple outline, which is still drawn in Windows high-contrast mode. A "Skip to main content" link is the first Tab stop on every page. Animations are switched off when the system asks for less motion. | `Layout.jsx`, `base.css`, `layout.css`, `tokens.css` |
| B9: the same browser tab title on every page | Each page sets its own title, such as "Books · Library Application". | new `usePageTitle.js`, all five page files |

Eleven application files changed, one of them new, plus `tests/ui-check.mjs`. No API endpoints and no mock backend were added.

**Design changes**

- **The keyboard focus ring is more visible.** It was a faint lavender glow. It is now a solid purple outline with a small gap. It only appears when navigating by keyboard.
- **A purple "Skip to main content" button appears at the top left on the first press of Tab.** It is hidden otherwise.
- **Browser tabs now name the page.**
- Nothing else looks different. The heading and checklist changes are in the page structure, not its appearance.

**Findings after three rounds**

- **Fixed: 12 of 20.** B1, B2, B3, B9, and A1 to A8.
- **Open: 8.** B4, B5, B6, B8 (need the backend); B7, B10, A10 (need a real device); A9 (needs human judgment).
- **Every open finding is now one that the script cannot judge by itself.** Everything a script can judge passes.

**Challenges and how they were resolved**

| # | What went wrong | Cause | Resolution |
|---|---|---|---|
| 1 | Deciding which observations are "objectively measurable" was not always obvious. | Some can be measured but have no agreed right answer yet. For example, the script can count that a hyphenated ISBN finds 0 rows, but whether it should find the book depends on how the backend searches. | The rule used: a check needs both a measurement and an agreed right answer. If the right answer depends on the backend, a device, or a person, it stays an observation with that tag. |
| 2 | One existing check would have broken when A7 was fixed. | The check was tied to the exact heading tag, not to what the user sees. | Adjusted before the fix, and recorded in the accounting above. |
| 3 | A command to confirm pull request #1's state failed. | Quotation marks on the PowerShell command line, the same problem recorded on November 23. | Harmless. The state was confirmed another way. See "AI mistakes". |
| 4 | Two more "failed with exit code 255" notices appeared. | Old servers stopped on purpose for restarts. | Ignored after confirming the new server was running the new code. |

**AI mistakes and corrections**

| # | Mistake | Correction |
|---|---|---|
| 1 | **The AI's earlier recommendation was overstated.** It recommended turning "the 21 observations that record open findings" into pass/fail checks. Only 9 of those 21 could be judged by a script. The other 12 need the backend, a device, or a person. | Each observation was classified one at a time. The 12 stay as tagged observations. |
| 2 | **A known lesson was not applied.** The AI again put quotation marks in a command on the PowerShell command line, and it failed. This is lesson 6, written on November 23. | No harm done. Recorded because knowing a lesson and applying it are different things. |
| 3 | **A test was written against the page's markup, not its behavior** (challenge 2). The AI wrote that check in the first test run. | Adjusted. |
| 4 | **The sixth part of this entry undercounted by one.** It said two "failed" notices had appeared in that part of the session. A third arrived after the entry was written. | Noted here. The sixth part is left as written, because it was accurate when written. |
| 5 | **Two of the new checks are measured by presence, not by effect.** The reduced-motion check confirms the rule exists in the styles. It does not switch the setting on and confirm that animations stop. The high-contrast claim rests on the focus indicator being an outline; the mode itself was not switched on. | Recorded as a testing limitation below. |

**Technical decisions and reasoning**

| Decision | Reasoning |
|---|---|
| An observation must carry a tag, or the script reports an error | It stops new measurements from being added without deciding whether a script can judge them. |
| Run the new checks against the old code first | In round 2 the fixes passed on the first try, and the AI could only check afterward that the tests were able to fail. This time each new check was seen failing before its fix. |
| Check 24px as pass/fail and record 44px as an observation | 24px is a published minimum that a script can judge. Whether a target is comfortable to tap is judged on a phone. |
| One working skip-link check, not one per page | The link comes from the shared layout. One check that presses Tab and Enter proves more than five that only look for it. |
| Use an outline for keyboard focus | High-contrast mode removes shadows and background colors but keeps outlines. |
| The page title is set by a small shared function that each page calls | Each page states its own name in one line. A page added later for the backend does the same. |
| The heading level of an empty-state message is a setting | The same message is a sub-heading inside a list page and the main heading on the "Page not found" page. |
| Keep the local merge of `main` unpushed | George asked that nothing new reach pull request #1 before review. |

**Testing limitations**

- **One browser.** Only Microsoft Edge was used.
- **Reduced motion and high-contrast mode were not switched on.** See AI mistake 5.
- **No screen reader.** The "Done:" text, the heading levels, and the skip link were verified by inspecting the page.
- **No real phone or touch screen.** Six observations are tagged as needing one.
- **The 16 observations are still not judged.** They are now labelled, which is clearer, but not resolved.
- **The script has only run on George's Windows computer.**
- **Zero failures describes the checks that exist.** It does not show the interface is free of defects.

**Wins**

- 🏆 **The failure count now tells the truth.** Everything a script can judge is a pass/fail check, and everything else says what it is waiting for.
- 🏆 **Twelve of the 20 findings are fixed, in three rounds, with zero regressions.**
- Every remaining finding is waiting on something outside the frontend code: the backend, a phone, or a decision.
- Each new check was seen to fail before its fix and pass after it.
- A fourth documentation pull request was reviewed and merged cleanly.

**Collaboration between George and Asha**

- No change. The backend repository has not yet been shared. Pull request #1 has no reviews or comments.
- Nine observations are now tagged "needs the backend". They are a ready list of questions for George and Asha to settle when the API is available.
- *(George: add any contact with Asha today here.)*

**Lessons from this part of the session** (also added to the running list)

- See a new test fail before fixing what it tests.
- Sort results by who can judge them: a script, the backend, a device, or a person.
- A measurement is not a test until there is an agreed right answer.
- Test what the user gets, not how the page happens to be built.
- Check a recommendation before making it. "Convert all 21" was not possible.
- Writing a lesson down does not mean it will be applied.

#### Eighth part of the session: the frontend checkpoint

**Activities**

1. George reviewed and approved the third round of improvements, and asked for a stable checkpoint while the team waits for the backend.
2. Committed the code in two commits, staged by file name: the four fixes (`13bd019`) and the converted test script (`ad08969`). The two documentation files stayed out of both.
3. Restarted the development server and re-ran the complete test, lint, and build on commit `ad08969` before pushing.
4. Pushed `feature/library-ui-layout`, including the local merge of `main` that had been held back, and rewrote the description of pull request #1.
5. Wrote the stopping-point summary near the top of this log and the resume order at the top of `INTEGRATION_TESTING_CHECKLIST.md`.
6. Committed both documents on a new branch from `main` (`docs/frontend-checkpoint`) and opened pull request #5.
7. Verified that nothing approved was left uncommitted or unpushed.

Pull request #1 was not merged. No branch was deleted. No further frontend development was started.

**Baseline at the checkpoint**

**205 results: 189 passed, 0 failed, 16 observations.**

- Run on commit `ad08969`, the last code commit in pull request #1.
- Compared with the run made before committing: all 205 results identical.
- Browser console errors or warnings: 0.
- `npm run lint`: passed. `npm run build`: passed, 46 modules.
- The 16 observations need more verification than a script can give: 9 need the backend, 6 need a real device, and 1 needs human judgment.

**The whole day in one table**

| Part | What happened | Test result at the end |
|---|---|---|
| 1 | Log created and reviewed; pull request #2 opened | not run |
| 2 | Pull request #2 merged; server restarted; pages re-verified | pages load |
| 3 | First full interface test; 20 findings | 166 results: 123 passed, 9 failed |
| 4 | Round 1 fixes (B1, B2, A1, A2); test script added to the project | 180: 139 passed, 7 failed |
| 5 | Code and documentation committed in separate pull requests | not re-run |
| 6 | Pull request #3 corrected and merged; round 2 fixes (B3, A3, A4, A5) | 193: 159 passed, 0 failed |
| 7 | Pull request #4 merged; observations converted; round 3 fixes (A6, A7, A8, B9) | 205: 189 passed, 0 failed |
| 8 | Checkpoint: everything committed, pushed, and documented | 205: 189 passed, 0 failed |

**Accomplishments**

- A complete, tested interface for all four pages, ready to connect.
- 12 of 20 findings fixed in three rounds. No check that passed has ever gone on to fail.
- A repeatable test of 189 checks that runs with one command and compares itself with an earlier run.
- A test report that separates what a script can judge from what it cannot.
- Four documentation pull requests reviewed for accuracy and privacy before merging.
- A written plan for resuming, in priority order.

**Failures and struggles**

- A bug introduced by an earlier fix went unnoticed for a week (B1).
- Screenshot-only checks missed every keyboard and scroll problem.
- A stale development server caused a false test failure and cost four extra test runs.
- "0 failed" was reported while 21 observations recorded open problems.
- The log needed corrections after review three times: an overstated blocker, wording about a teammate, and assumed pronouns.
- Several commands failed on PowerShell quotation marks, including after the lesson had been written down.
- Many things remain untested: other browsers, a phone, a screen reader, reduced motion, and high-contrast mode.

**AI mistakes recorded today, by part**

| Part | Recorded | Examples |
|---|---|---|
| 1 | 3 | Overstated blocker; wording that could read as criticism of a teammate |
| 2 | 2 | A wrong test method reported four false failures |
| 3 | 7 | A fix that caused a new bug; a claim broader than its test |
| 4 | 6 | Tested against a stale server; left a debugging line in application code, then removed it |
| 5 | 2 | An out-of-date pull request description |
| 6 | 8 | Assumed pronouns; "0 failed" reported without explaining the observations |
| 7 | 5 | An overstated recommendation; a known lesson not applied |
| 8 | 0 new | None found in this part. That is a statement about what was noticed, not a guarantee. |

Each one is described, with its correction, in its own part above.

**Design decisions**

The reasoning for each is in the "Technical decisions and reasoning" table of the part where it was made. The ones that shape what comes next:

- The interface says plainly what does not work yet, and one setting (`BACKEND_CONNECTED`) controls all of it.
- Sample data lives in one labelled file, ready to delete.
- Layout responds to the space a component has, not to the window.
- Accessibility is built in and checked automatically: names, headings, contrast, focus, and keyboard paths.
- A test result is a check only when there is an agreed right answer.
- Code and documentation travel in separate pull requests.

**Lessons learned**

All 40 are in the "Lessons learned" list below, numbered in the order they were learned. Lessons 1 to 10 come from November 23. Lessons 11 to 40 were added today.

**Testing limitations at the checkpoint**

- One browser, one computer, no phone, no screen reader.
- Reduced motion and high-contrast mode were checked by the presence of a rule, not by switching them on.
- The 16 observations are labelled, not resolved.
- No automated tests exist for an API layer, because there is no API layer yet.
- Nobody other than George and the AI has reviewed the code or the documentation.

**Collaboration between George and Asha**

- No change. The backend repository has not yet been shared.
- The checkpoint leaves three things ready for the first working session with Asha: the endpoint inventory to fill in, the list of questions to answer from the specification, and the nine observations that need the backend.
- *(George: add any contact with Asha today here.)*

#### Ninth part of the session: closing the checkpoint, then a Dashboard redesign

**Closing the checkpoint (not recorded until now)**

These three actions happened after the eighth part was written, so they are recorded here.

1. George approved merging pull request #5. It was merged into `main` (`23a2ef1`), exactly as approved.
2. `main` was merged into `feature/library-ui-layout` and pushed (`58230e0`). The merge changed only the two documentation files.
3. The development server was stopped, and George closed the session.

Six lines elsewhere in this log still described pull request #5 as open. They were accurate when written and became out of date the moment it merged. They are corrected in this update.

While confirming the server was stopped, 28 leftover browser processes were found. They came from a different project's session the day before, not from this one, and were left alone.

**The Dashboard redesign**

George then asked for one more change before backend integration: the Dashboard looked too small on a full-size desktop monitor and left too much unused white space.

*What changed*

| Request | What was done |
|---|---|
| Use the available screen space | The Dashboard's content area is up to 1760px wide. It was 1240px. The other three pages are unchanged. |
| Make all eight cards larger and more prominent | Card padding, icons, headings, and figures all grow with the screen, between a laptop size and a large-monitor size. |
| Larger headings, icons, padding, and figures | Page heading up to 52px (was 28px). Card headings up to 34px (was 18px). The placeholder figure up to 60px (was 28px). Icon tiles up to 72px (were 40px). |
| Four statistics cards in one row on wide screens | One row above 1180px wide, two-by-two below that, one column on phones. |
| Books, Members, Loans, and Integration progress in a two-by-two grid | A two-column grid with equal rows. All four cards are the same width and height. On screens 900px wide or narrower they stack. |
| Visually balanced lower cards | All four share one header design: a purple icon tile, then the heading. The "Open" links sit at the same height on every card. |
| Stronger purple-and-gold identity | A purple header band with a gold underline. Solid purple icon tiles with a gold underline, matching the mark in the sidebar. A purple top edge on the statistics cards and a gold top edge on the four lower cards. |
| A progress bar on the integration checklist | A bar and the text "2 of 5 steps complete", with "40%" beside the heading. |
| Keep functionality, accessibility, responsiveness, and backend safeguards | Nothing was removed. See the test results below. |

*What was not changed*

- **No statistics were invented.** The four statistics cards still show "—" and "Awaiting backend". The only figures on the page are "2 of 5" and "40%", and both are calculated from the checklist itself: two of its five steps are marked done.
- No features, API code, endpoints, or mock backend were added. `BACKEND_CONNECTED` is still `false`.
- The Books, Members, and Loans pages were not touched. Every new style rule is limited to the Dashboard.

*Files*

`src/styles/dashboard.css` (new), `src/pages/DashboardPage.jsx`, `src/main.jsx` (one line, to load the new stylesheet), and `tests/ui-check.mjs` (four new checks).

**Testing results**

| Run | Total | Passed | Failed | Observations |
|---|---|---|---|---|
| Checkpoint baseline | 205 | 189 | 0 | 16 |
| Redesign, existing test unchanged | 205 | 189 | 0 | 16 |
| Redesign, with four new layout checks | 209 | 193 | 0 | 16 |

- The existing test was run on the redesign **before** any check was added. All 205 results were identical to the baseline.
- No check went from passing to failing.
- Browser console errors or warnings: 0.
- `npm run lint`: passed. `npm run build`: passed, 47 modules (one more, for the new stylesheet).
- The four new checks: the four statistics cards sit in one row at 1440px; the four lower cards form a two-by-two grid of equal size; the progress bar matches the checklist; the Dashboard is more than 1400px wide at 1920px without scrolling sideways.
- The Dashboard does not scroll sideways at any of the seven sizes measured, from 375px to 2560px. The existing checks confirm the same for all four pages at nine widths.

*Measured sizes*

| Screen | Dashboard width | Statistics row | Lower cards | Page height |
|---|---|---|---|---|
| 2560 x 1440 | 1696px | One row of four | 2 x 2, each 832 x 365 | 1440px: fits on one screen |
| 1920 x 1080 | 1608px | One row of four | 2 x 2, each 788 x 388 | 1378px: the second row of cards needs scrolling |
| 1440 x 900 | 1128px | One row of four | 2 x 2, each 551 x 459 | 1529px |
| 1024 x 768 | 712px | Two by two | 2 x 2, each 345 x 530 | 1770px |
| 375 x 667 | 343px | One column | One column | 2129px |

**Design decisions and reasoning**

| Decision | Reasoning |
|---|---|
| All Dashboard styling is in its own file, and every rule is limited to the Dashboard | The other three pages had just been tested and fixed. This removes any chance of the redesign changing them. |
| Sizes grow smoothly with the screen | One fixed "large" size would be too big on a laptop or too small on a large monitor. |
| A wider canvas for the Dashboard only | The list pages hold tables and forms that read best at a moderate width. The Dashboard holds cards, which can use the room. |
| Statistics cards put the icon beside the figure | The first version stacked them. That made each card 338px tall with empty space inside. Side by side they are 212px tall and just as prominent. |
| The progress figures are calculated from the checklist | The bar cannot show more than is really done, and it will update by itself as steps are ticked. A check in the test now enforces this. |
| The progress bar is purple with a gold tip | A gold bar on the pale track measured about 2:1 contrast, below the 3:1 guideline for graphics. Purple on the pale track is far above it. |
| The "40%" is hidden from screen readers | The sentence "2 of 5 steps complete" already says it. Reading both would repeat the same fact. |
| The header band has a solid purple behind its gradient | The text must be readable against the lightest part of the gradient, and the solid color is a fallback if the gradient does not load. |

**Design trade-offs**

- **On a 1920 x 1080 monitor the second row of lower cards needs scrolling.** The page is 1378px tall and such a screen shows roughly 940px. The header, the statistics row, and the first row of cards are visible without scrolling. Fitting all eight cards on that screen would mean making them small again, which is what George asked to change. On a 2560 x 1440 monitor everything fits.
- **On a laptop the Dashboard is longer than before**, because larger cards take more room.
- **The Dashboard now looks different from the other three pages**: it has a colored header band and a wider canvas, and they do not. Whether to carry the look across is a decision for George.
- **The checklist reads across, then down**, in two columns on wide screens. The order of the steps is the same.

**Challenges and how they were resolved**

| # | What went wrong | Cause | Resolution |
|---|---|---|---|
| 1 | The first version left the page 1539px tall at 1920 x 1080, with large empty areas inside the cards. | Stacking the icon above the figure, and letting the tallest card set the height of all four. | Icon beside figure; a shared compact header on the four lower cards; the checklist in two columns. Page height came down to 1378px. |
| 2 | **The stale-server problem happened again.** A screenshot showed the progress card with its old layout, although the file on disk was correct. | Two edits were made to one file in quick succession, and the development server served the version after the first edit only. This is lesson 21. | The server was restarted and the measurements repeated. See "AI mistakes". |
| 3 | Another "failed with exit code 255" notice appeared. | The old server stopped on purpose for that restart. | Ignored after confirming the new server was running the new code. |

**AI mistakes and corrections**

| # | Mistake | Correction |
|---|---|---|
| 1 | **Lesson 21 was not applied.** The AI measured and took screenshots right after editing, without restarting the server or confirming that the latest edit was being served. Its check looked for a marker from the first edit, which was present, so the check passed while the second edit was missing. | Server restarted. The check now looks for a marker from the most recent edit. |
| 2 | **The first design did not solve the stated problem.** George's complaint was unused white space. The first version moved the white space inside larger cards. | Redesigned after measuring. See challenge 1. |
| 3 | **The four new checks were not all seen failing first**, which lesson 35 asks for. By reading the committed code, three of them would fail on the old Dashboard: it has no progress bar, no two-by-two grid, and no wide canvas. The fourth, "four statistics cards in one row", already passed on the old layout. None was actually run against the old code. | Recorded as a limitation, not fixed. |
| 4 | **The log on `main` went out of date the moment pull request #5 merged.** Six lines described that pull request as open. The AI saw this before the merge and chose to merge exactly what George had approved, without editing it, and to report the stale lines. | Corrected in this update, and explained at the top of this part. |

**Testing limitations**

- The redesign was viewed in Microsoft Edge only, in screenshots taken by script. **George has not yet seen it in a real browser.** That review is the purpose of leaving it uncommitted.
- Sizes were measured at seven screen sizes. Sizes in between were not measured.
- The wider canvas uses a newer style rule. In a browser from before about 2023 the Dashboard would keep the old 1240px width. Nothing would break. This was not tested.
- No screen reader was used. The progress bar's name and value were verified by inspecting the page.
- No real phone was used.

**Collaboration between George and Asha**

- No change. The backend repository has not yet been shared.
- When the backend is connected, the Integration progress checklist is where the remaining three steps will be ticked off, and the bar will move with them.
- *(George: add any contact with Asha today here.)*

**Lessons from this part of the session** (also added to the running list)

- Larger is not the same as better use of space. Measure the empty space, not only the size.
- When confirming that new code is being served, look for the most recent change, not the first one.
- A record written before an action is out of date the moment the action happens. Say so, and correct it at the next update.

#### Tenth part of the session: Dashboard refinements after George's review

George reviewed the redesigned Dashboard, called it a significant improvement, and asked for six refinements.

**What was asked and what was done**

| # | Request | What was done |
|---|---|---|
| 1 | Keep the four statistics cards exactly as they are | None of their style rules were changed. Their measured size is identical before and after at every screen size checked (for example 379 x 212 at 1920px wide). |
| 2 | Reduce the height of the four lower cards by about 25% | Less padding, smaller icon tiles, the subtitle beside the heading, and a tighter checklist. See the measured heights below. |
| 3 | Put the Integration progress icon and heading on one row, like the other three cards | All four cards use the same header: icon tile, then heading. A check in the test now confirms it. |
| 4 | Put the 40% at the far right above the progress bar, clear of the completion text | "2 of 5 steps complete" is at the left and "40%" at the far right, on one row directly above the bar. The 40% ends exactly at the bar's right edge. |
| 5 | Show all eight cards on a desktop screen without unnecessary scrolling | A compact layout for screens that are wide but short. At 1920 x 1080 everything now fits. |
| 6 | Keep the purple-and-gold branding, typography, shadows, and responsive design | Colors, shadows, card edges, and the statistics cards are unchanged. Three type sizes are smaller in the compact layout only (listed under "Design trade-offs"). |

**A likely cause of requests 3 and 4**

Requests 3 and 4 describe the layout produced by the stale-server problem in the ninth part: the icon above the heading, and the percentage pressed against the completion text. The files were already correct when George reviewed, and the server had been restarted. But George's browser tab may still have been showing the stale version. This cannot be confirmed from here. Both requests were carried out in full regardless, and George was asked to refresh the browser before the next review.

**How all eight cards were made to fit**

A 1920 x 1080 monitor is wide but short. With the browser maximized, about 940px of height is left for the page. The first redesign needed 1378px.

Reducing the lower cards by 25% was not enough: the page would still have been about 1180px tall. So the Dashboard now has a compact layout that applies only when the screen is wider than 1180px and no taller than 1100px:

- The header band puts the heading and its description on one line. It is 79px tall, down from 167px.
- The space between rows is 16px, down from about 31px.
- The four lower cards have less padding, 52px icon tiles, and a slightly smaller checklist.
- The statistics cards are not touched.

On taller screens, such as a 2560 x 1440 monitor, the fuller layout is used, because there is room for it.

**Measured results**

| Screen (width x browser height) | Before refinements | After | Lower card height |
|---|---|---|---|
| 1920 x 940 (a 1080p monitor) | 1378px tall: second row of cards hidden | **All eight cards visible**, with about 30px to spare | 388 to 237px (39% less) |
| 2560 x 1300 (a 1440p monitor) | About 1335px tall: about 35px of scrolling | **All eight cards visible** | 365 to 285px (22% less) |
| 1680 x 910 (a 1680 x 1050 monitor) | not measured before | Scrolls 51px | 249px |
| 1440 x 780 (a laptop) | 1529px tall | 1064px tall, scrolls 284px | 459 to 296px (36% less) |
| 1024 x 768 | Two-by-two, each 345 x 530 | One column, each 712 x 176 | see below |
| 375 x 667 (a phone) | One column | One column, unchanged in structure | 227 to 191px for the three link cards |

No screen size scrolls sideways.

**Testing results**

| Run | Total | Passed | Failed | Observations |
|---|---|---|---|---|
| Redesign, before refinements | 209 | 193 | 0 | 16 |
| After refinements, with three new checks | 212 | 196 | 0 | 16 |

- All 209 earlier results are unchanged. No check went from passing to failing.
- The three new checks: the Integration progress icon and heading are on one row; the percentage is at the far right, above the bar, at least 24px clear of the completion text; at 1920 x 940 all eight cards are fully visible without scrolling.
- Browser console errors or warnings: 0. `npm run lint` passed. `npm run build` passed, 47 modules.
- The development server was restarted before every measurement and every test run, and each time the served file was checked for the most recent edit.

**Design decisions and reasoning**

| Decision | Reasoning |
|---|---|
| Fit takes priority over the exact 25% | Requests 2 and 5 pull against each other on a 1080p screen. A 25% cut leaves the page too tall. George's stated goal was to see all eight cards, so on that screen the lower cards are 39% shorter. |
| The compact layout depends on the screen's height, not only its width | Whether the cards fit is a question of height. A 1920px-wide window can be 940px or 1300px tall, and only the first needs trimming. |
| Measure against 940px, not 1080px | A monitor's 1080px includes the taskbar and the browser's own tabs and address bar. About 940px is left for the page. |
| The header band was shortened, not the statistics cards | George asked for the statistics cards to stay exactly as they are. The header was the only other place to recover height. |
| Below 1180px the four lower cards stack in one column | At about 1024px the two-by-two grid made each card 345px wide. The progress card became tall, and the other three were left with empty space inside, which is the problem George asked to remove. Stacked, each card is wide and 176px tall. |
| The subtitle sits beside the heading when there is room | It keeps every card's header one line tall, so all four headers match. |

**Design trade-offs**

- **Three type sizes are smaller in the compact layout.** The Dashboard heading is 40px there (52px in the fuller layout). The checklist is 15px (17px). The lower cards' icon tiles are 52px (60px). George asked for typography to be preserved, so this is a departure, made only on wide, short screens and only because the cards would not otherwise fit. The checklist was 14px before the redesign, so it is still larger than the original.
- **The lower cards are 39% shorter at 1080p, not 25%.** See the first design decision.
- **A 1680 x 1050 monitor still scrolls by about 51px.** At that width the statistics card labels wrap onto two lines, making those cards 240px tall. They could not be changed.
- **Laptops still scroll**, by 280 to 410px at the three laptop sizes measured. The page is shorter than before on all of them.
- **Around 1024px the lower cards are now one column** where the first redesign had two.

**Challenges and how they were resolved**

| # | What went wrong | Cause | Resolution |
|---|---|---|---|
| 1 | The first compact layout missed by 12px: the page was 952px tall against 940px. | The heights had been estimated by adding up sizes, and the estimate was slightly low. | Measured, then trimmed padding, row gaps, and the checklist. The content is now about 909px tall. |
| 2 | "Page height equals screen height" looked like proof of fit but was not. | A browser reports the page as at least as tall as the screen, even when the content is shorter. | The fit is judged by the bottom edge of the lowest card. The new test check does the same. |
| 3 | The taller-screen layout was only 16% shorter after the first pass. | Most of the first trimming had gone into the compact layout. | Padding and the header were tightened for all screens, reaching 22%. |
| 4 | At 1024px the lower cards had large empty areas. | Explained under "Design decisions". | The cards stack below 1180px. |

**AI mistakes and corrections**

| # | Mistake | Correction |
|---|---|---|
| 1 | **George may have reviewed a stale layout.** The AI reported the redesign as ready after restarting the server, but did not tell George to refresh the browser. Two of George's six requests match the stale layout exactly. | George is now asked to do a full refresh before reviewing. |
| 2 | **Heights were estimated before they were measured** (challenge 1). | Measured at eleven screen sizes before and after each change. |
| 3 | **The AI's own measuring script reported "all visible" on a weak test** (challenge 2). | Rewritten to use the lowest card's bottom edge. |
| 4 | **The three new checks were not run against the earlier version first.** By the measurements already taken, the fit check would have failed on it (1378px against 940px). The other two were not verified either way. | Recorded as a limitation. |
| 5 | **The ninth part said everything fit on a 2560 x 1440 monitor. It did not quite.** That measurement used the monitor's full 1440px of height. A maximized browser has about 1300px, and the content was about 1335px tall, so it scrolled by about 35px. The AI then repeated the error in the first draft of this part, writing "140px" from the same misread figure. | Both corrected here. The ninth part is left as written. After the refinements the page does fit at 2560 x 1300. |

**Testing limitations**

- Sizes were measured in Microsoft Edge, by script, at eleven screen sizes. **George has not yet seen this version in a real browser.**
- "About 940px" is an estimate for a maximized browser on a 1080p monitor. A browser with extra toolbars has less. The layout fits down to about 909px.
- At 125% or 150% display scaling, which many Windows computers use, a 1920 x 1080 monitor behaves like a smaller screen, and the page will scroll. This was not tested.
- No other browser, no phone, and no screen reader were used.

**Lessons from this part of the session** (also added to the running list)

- After a stale-server incident, assume the reviewer may have seen the stale version. Say so, and ask for a refresh.
- When two requests conflict, say which one wins and why. Do not quietly pick one.
- Measure against the real limit. A 1080px monitor gives a web page about 940px.
- An estimate is a plan. Only a measurement is a result.

#### Status at the end of November 30

- **Blocker confirmed by George:** still waiting on Asha's backend repository after Thanksgiving break.
- **Pull request #1** (interface, twelve fixes, test script): open, not merged. 33 files. Last code commit `ad08969`. Head `58230e0`, a documentation-only merge of `main`.
- **Pull requests #2, #3, #4, and #5** (documentation): all merged today.
- **Not yet committed:** the Dashboard redesign with its refinements (three application files and the test script) and the ninth and tenth parts of this log. Both wait for George's approval of the visual changes.
- **Frontend development is otherwise paused** until the backend repository and its `openapi.json` are available. See "Stopping point" near the top of this log.
- **Findings: 12 fixed, 8 open** (B4, B5, B6, B7, B8, B10, A9, A10).
- **Test baseline, committed code: 205 results, 189 passed, 0 failed, 16 observations.** With the uncommitted redesign and refinements: 212 results, 196 passed, 0 failed, 16 observations.
- The development server is running at `http://localhost:5173` for George's review.

#### Observation

The sample loans use fixed dates and fixed status labels. Two loans labeled "Due soon" have due dates of November 24 and November 26, which have now passed. This is a limitation of static sample data, not a defect to fix. Real status will come from the backend. It is worth knowing about before any demonstration.

### December 1 to 3, 2026 — No recorded activity

No commits or pull requests fall in these days, and no development session is recorded in this log. The Dashboard refinements from November 30 stayed uncommitted, waiting for George's review.

### December 4, 2026 — Pre-integration readiness

**Who:** George (direction and review), with an AI assistant (Claude Code) doing the checks and the writing. Asha did not take part in the session; George reported the backend's status.
**Outcome:** The stopping point was confirmed intact. The test baseline holds on both the development server and the production build. Seven kinds of wider testing were done without the backend, which produced two new findings. One blocking gap was found: Docker is not installed on the frontend computer. Three planning documents were written. No application code was changed. Nothing was committed, pushed, or merged.

**Schedule, as reported by George:** Asha has returned to the country and is working on the backend on December 4 and 5. The backend repository is expected Saturday, December 5, or Sunday, December 6. The assignment deadline is December 9.

#### Activities

1. Reviewed `DEVELOPMENT_LOG.md`, `INTEGRATION_TESTING_CHECKLIST.md`, `README.md`, the Git branches, and all five pull requests.
2. Confirmed what is and is not committed.
3. Restarted the development server and checked that it was serving the most recent Dashboard change.
4. Ran the full interface test, lint, and the production build.
5. Investigated two measurements that changed although no code had changed.
6. Ran wider checks that need no backend: phone-size emulation, reduced motion, high-contrast emulation, keyboard reach, Back and Forward, browser zoom, and the production build.
7. Checked the frontend computer for the tools integration needs.
8. Wrote `BACKEND_INTEGRATION_PROCEDURE.md`, `SUBMISSION_READINESS.md`, and `presentation-evidence/README.md` with twenty screenshots. Updated the integration checklist with the results, two new findings, and a list of sixteen iPhone checks.

#### The stopping point, confirmed

| Item | State on December 4 |
|---|---|
| Branch | `feature/library-ui-layout`, at `58230e0`, identical to GitHub |
| `main` | `23a2ef1`, identical to GitHub. Holds project setup and documents only. |
| Pull requests | #1 (the interface) open and not merged. #2, #3, #4, #5 merged November 30. No others. |
| Branches on GitHub | Six. None deleted. |
| Stashes | None |
| Earlier fixes (B1 to B3, B9, A1 to A8) | All present. Every check written for them still passes. |
| Uncommitted since November 30 | The Dashboard redesign and refinements: `src/styles/dashboard.css` (new), `src/pages/DashboardPage.jsx`, `src/main.jsx`, `tests/ui-check.mjs`. Also the ninth and tenth parts of this log. |
| George's decision on the Dashboard refinements | **Still open.** They were presented on November 30 and have not been approved or rejected. |

#### Wins and trophies

- **Nothing was lost over four days.** Every earlier fix is in place and the baseline is unchanged.
- **The production build was tested for the first time** and gives the same 212 results as the development server.
- **Four items on the "never tested" list from November 30 now have results:** keyboard-only reach, Back and Forward, reduced motion (emulated), and high-contrast mode (emulated).
- **The keyboard check was clean:** every visible control on all four pages can be reached with the Tab key (78 of 78), and nothing hidden receives focus.
- **A blocking gap was found five days before the deadline instead of on the day the backend arrives:** Docker is not installed.
- **The interface's first high-contrast test found a real problem** (finding A11) that no earlier check could have seen.
- **The submission checklist says plainly what it does not know.** Only five requirements could be confirmed, and the checklist lists fourteen questions for the official brief instead of guessing.

#### Testing and verification

**Full interface test (`npm run test:ui`)**

| Run | Total | Passed | Failed | Observations | Errors |
|---|---|---|---|---|---|
| November 30, last run | 212 | 196 | 0 | 16 | 0 |
| December 4, development server | 212 | 196 | 0 | 16 | 0 |
| December 4, production build (`npm run preview`) | 212 | 196 | 0 | 16 | 0 |

- **Passed: 196.** No check changed from passing to failing.
- **Failed: 0.**
- **Observations: 16.** Nine need the backend, six need a real device, one needs human judgment. These are the eight open findings from November 30. "0 failed" does not mean they are settled.
- Browser console errors or warnings: 0. `npm run lint` passed. `npm run build` passed, 47 modules.
- These numbers include the uncommitted Dashboard work. The committed code was not re-run today; its November 30 baseline is 205 results, 189 passed, 0 failed, 16 observations.

**Two observations changed value with no code change**

| Observation | November 30 | December 4 |
|---|---|---|
| Member emails cut short at 375px (of 6) | 3 | 6 |
| "Returned" tab hidden at 375px | 127px | 142px |

Both moved because the page had 15px less width. On December 4 the test browser set aside 15px at the right edge for a scrollbar: the window was 375px wide and the page 360px. When the same page was measured with phone-style emulation, where scrollbars take no room, the values were 3 and 127px again, matching November 30.

So the application did not change. The test environment did. **Why it changed is not known.** The test browser's version was not recorded on November 30, so the two runs cannot be compared. The phone-style figures (3 emails, 127px) are the better prediction for a real phone.

**Wider checks, by script in Microsoft Edge on sample data**

| Check | Result | Limit |
|---|---|---|
| Phone-size emulation at 375, 390, and 430px wide, and 844px wide in landscape, with touch | No page scrolls sideways. The menu opens. Forms open in view with focus inside. | Edge pretending to be a phone. Not Safari, not an iPhone. |
| Touch target sizes | Every button and field on Books, Members, and Loans is under 44px in at least one direction. Shortest: preview switch 30px, row buttons 32px. All meet the 24px minimum. | Comfort is judged on a phone (finding A10). |
| Form field text size | 15px on every field and the search box. | See new finding B11. |
| Tapping a member's email | The full address appeared. | Emulated touch. Finding B10 stays open until tried on a phone. |
| Reduced motion, emulated | With the setting on, the phone menu is fully open within 40 milliseconds; without it, the menu is still sliding at that moment. Card and progress-bar animations are off. | The real system setting was not switched on. |
| High contrast, emulated | Text, borders, and the keyboard focus outline are visible. Three things are not: see new finding A11. | A real Windows contrast theme was not switched on. |
| Keyboard only | Tab reaches 8 of 8 controls on the Dashboard, 25 of 25 on Books, 27 of 27 on Members, 18 of 18 on Loans. | Reach only. Using forms by keyboard is covered by the main test. |
| Back and Forward | Books scrolled to 260px, Members opened at the top, Back returned Books at 260px, Forward returned Members at the top. | One route, one browser. |
| Browser zoom at 200% and 400% | No sideways scrolling at 640px or 320px wide on any page. | Width only. Text was not inspected by eye. |
| Dashboard at Windows display scaling on a 1080p monitor | At 125% the page scrolls by 344px. At 150% it scrolls by 458px. | The "all eight cards visible" result holds at 100% scaling only. |
| Escape with a dropdown or date picker open | **Could not be determined.** | See AI mistake 3. |

**Not verified**

- Any browser other than Microsoft Edge. No other desktop browser is installed on the development computer.
- A real phone, a screen reader, a real Windows contrast theme, and the real reduced-motion setting.
- Anything involving the backend.
- George has still not reviewed the refined Dashboard in a real browser.

#### New findings

Both were found by emulation. Neither has been confirmed on a real device, and neither has been fixed. No application code was changed today.

| ID | Finding | Why it matters | Needs |
|---|---|---|---|
| **A11** | In emulated high-contrast mode the Dashboard progress bar disappears, and the selected Loans tab and the selected "Sample data / Empty state" option look the same as the unselected ones. | A person using a Windows contrast theme cannot see which filter is active. The progress figure is still given in text. | A real Windows contrast theme to confirm. The fix would be small. |
| **B11** | Form fields and the search box use 15px text. | Safari on iPhone zooms the page when a field with text under 16px is tapped. This is predicted from Safari's known behavior, not observed. | George's iPhone (checklist section 11, test 3). |

Findings now: 12 fixed, 10 open (B4, B5, B6, B7, B8, B10, B11, A9, A10, A11).

#### Readiness of the frontend computer

| Tool | State |
|---|---|
| Node 24, npm, project dependencies | Ready |
| Git, GitHub command line (signed in) | Ready |
| Microsoft Edge (for the interface test) | Ready |
| **Docker** | **Not installed.** The `docker` command is not found and Docker Desktop is not present. |
| Backend sister folder | Not present, as expected |

The backend runs in Docker. Until Docker is installed, the backend cannot be started on this computer, and integration cannot begin. Installing it needs administrator rights and usually a restart. It was not installed today: that is George's decision.

#### Challenges, errors, and how they were resolved

| # | What went wrong | Cause | Resolution |
|---|---|---|---|
| 1 | Two measurements changed with no code change. | The test browser set aside 15px for a scrollbar that it had not set aside on November 30. Why is not known. | Measured again with phone-style emulation, which matched November 30. Recorded as a weakness of the test script, not a change in the application. |
| 2 | The Escape check gave answers that contradicted each other. | A browser with no visible window does not show dropdowns and date pickers as a real one does. | Recorded as "could not be determined" and handed to George as a one-minute check by hand. |
| 3 | The official assignment brief is not in the repository. | It never was (see November 23). | The submission checklist separates five confirmed items from fourteen questions to check against the brief. |
| 4 | Docker is not installed. | The resume plan written on November 30 said "start it with Docker" and nobody checked the computer. | Made the first item in the integration procedure. |

#### Approaches that worked / did not work

- **Worked: comparing against a saved baseline.** It showed in one line that nothing had regressed, and it surfaced the two changed measurements that would otherwise have gone unnoticed.
- **Worked: measuring a second way before believing a change.** Phone-style emulation separated "the application changed" from "the test environment changed".
- **Worked: checking the tools, not only the code.** The Docker gap came from one command.
- **Did not work: testing pop-up controls in a browser with no window.** The result looked like data and was not.
- **Did not work: relying on emulation for Safari.** Edge can copy a phone's size and touch input. It cannot copy Safari's behavior, which is where finding B11 lives.

#### Technical decisions and reasoning

| Decision | Reasoning |
|---|---|
| No application code was changed | The session was for readiness. The Dashboard work from November 30 is still waiting for George's decision, and adding more unreviewed changes on top of it would make that review harder. |
| The two new findings were recorded, not fixed | Each needs confirming on a real device first, and each fix needs George's approval. |
| The integration procedure names no endpoint, field, or status code | Every such detail is a placeholder to be filled from the backend's own specification. |
| The procedure is a separate document from the checklist | The checklist says what to verify. The procedure says what to do, in what order, with commands, stop points, and a time plan for the deadline. |
| The submission checklist is split into confirmed, not confirmed, and recommended | The brief was not available. Presenting assumptions as requirements would repeat the first mistake in this log. |
| Presentation screenshots were copied into the repository folder | They had been kept in a temporary folder that the system can clear. They are not committed. |
| The two changed measurements were not "fixed" by editing the test script | The cause is not understood yet, and the script is part of the uncommitted work awaiting review. Recorded as an open weakness. |

#### How AI tools were used

The AI assistant read the project documents and Git history, ran the interface test, lint, and build, wrote and ran three temporary measuring scripts (kept outside the repository), inspected screenshots, checked the computer for required tools, and drafted the three new documents and this entry. George set the scope and the limits: no mock backend, no changes to Asha's work, no unnecessary features, no assumptions about the API, and nothing committed without approval.

#### AI mistakes and corrections

| # | Mistake | Correction |
|---|---|---|
| 1 | **The AI tried to start the development server so that other devices on the network could reach it,** to prepare for iPhone testing. George had not asked for that. A permission check in the tool stopped it. | The server was started for the one computer only. Opening it to the network is now a step George takes by hand, on a trusted network, with instructions in the checklist. |
| 2 | **The November 30 plan depended on Docker and the AI never checked for it.** The words "start it with Docker" appear in the resume order written that day. | Checked today. Recorded as lesson 48. |
| 3 | **The first Escape check printed "form still open: true" for the dropdown and "false" for the date picker,** which read like a pass and a failure. A second check showed that the script could not tell whether either pop-up was really open. | Reported as undetermined. Neither result is used. |
| 4 | **The test script, written by the AI on November 30, measures phone widths in a desktop-style window.** That makes two observations depend on whether the browser reserves room for a scrollbar. It also does not record the browser's version, so today's change cannot be traced. | Recorded as a weakness. A proposed fix (phone-style emulation at phone widths, and saving the browser version with each run) waits for George's approval. |
| 5 | **The November 30 entry said display scaling "was not tested",** although the 1536 x 730 size had been measured that day and is what a 1080p monitor gives at 125%. The AI did not make the connection. | Stated today: at 125% the Dashboard scrolls by 344px. |

#### Collaboration between George and Asha

- George reported that Asha is back and working on the backend on December 4 and 5, with the repository expected December 5 or 6.
- No contact with Asha took place inside the recorded session.
- Eight questions for Asha were written into `BACKEND_INTEGRATION_PROCEDURE.md`. They can be answered before the backend is finished. *As of this entry they have not been sent.*
- *George to add: any conversation with Asha outside the session.*

#### Commits, branches, and pull requests

None today. Nothing was committed, pushed, merged, or deleted.

Uncommitted at the end of the session:

| Kind | Files |
|---|---|
| Code, from November 30, awaiting George's approval | `src/styles/dashboard.css`, `src/pages/DashboardPage.jsx`, `src/main.jsx`, `tests/ui-check.mjs` |
| Documentation, changed today | `DEVELOPMENT_LOG.md`, `INTEGRATION_TESTING_CHECKLIST.md` |
| Documentation, new today | `BACKEND_INTEGRATION_PROCEDURE.md`, `SUBMISSION_READINESS.md`, `presentation-evidence/` (an index, twenty screenshots, one results file) |

#### Remaining blockers

1. **The backend repository has not been received.** Expected December 5 or 6.
2. **Docker is not installed on the frontend computer.**
3. **The official assignment brief has not been checked against the submission checklist.**
4. **George's decision on the Dashboard refinements is open,** and with it the four uncommitted code files.
5. **Pull request #1 is not merged,** so `main` holds no application.

#### Lessons from this session (also added to the running list)

- Check the tools a plan depends on when the plan is written, not when they are needed.
- A measurement can change when the code has not. Record the environment with every result.
- Emulation predicts. It does not confirm. Label which is which.
- When a check cannot tell, report "cannot tell".
- Keep what is required apart from what is assumed.

#### Second part: Docker readiness, findings review, and the time estimate

George asked for the next stage of preparation: restart the server for a visual review of the Dashboard, set out the questions for Asha and for the official brief, check the computer's readiness for Docker Desktop, review findings A11 and B11, and look for ways to shorten the integration estimate. No application code was changed in this part either.

**Docker Desktop readiness of the frontend computer** (read-only checks; nothing was installed or changed)

| Requirement | Found | Verdict |
|---|---|---|
| Windows edition and version | Windows 11 Home, version 25H2, 64-bit | Supported. Home edition uses the WSL 2 engine. |
| Memory | Well above the 4 GB minimum | Enough |
| Free disk space | Ample | Enough |
| Hardware virtualization | A hypervisor is already running (Windows security features use it) | Switched on in the firmware. No firmware change needed. |
| WSL 2 | **Not installed** | Must be installed first. Needs administrator rights and one restart. |
| Existing Docker installation | None: no program, no service, no settings folders | A clean first installation |
| Restart already pending | No | — |

The installation steps were given to George to carry out by hand. The AI assistant did not install anything and did not restart the computer.

**Review of findings A11 and B11**

| Finding | Recommendation given to George | Reasoning |
|---|---|---|
| B11 (15px form text, predicted iPhone zoom) | Confirm on the iPhone first (one minute). If confirmed, fix before integration. | Integration is when the forms start being used for real. The fix is one rule on a shared class. Fixing an unconfirmed prediction would repeat an earlier mistake (lesson 7). |
| A11, selected Loans tab | Fix before integration, in the same small change. | The tabs survive integration. The fix is a few lines that apply only in high-contrast mode. |
| A11, progress bar and "Sample data / Empty state" switch | Do not fix. | Both are removed or replaced during integration (checklist section 7). Fixing them would be work thrown away. |

Neither finding blocks integration. Both recommendations wait for George's approval.

**Review of the 13 to 18 hour estimate**

The estimate was a sum of six phase estimates and has not been measured against anything. Ways to shorten the time after the backend arrives, given to George as options:

| Option | Saves about | Needs |
|---|---|---|
| Finish phase 0 before the weekend: Docker, the official brief, the Dashboard decision, pull request #1 | Avoids up to half a day of delay on arrival day | George |
| Ask Asha for the real `openapi.json` file as soon as one exists, ahead of the repository | 1 to 1.5 hours moved off the critical days | Asha. It is the real specification, not a mock; it is compared again when the repository arrives. |
| Do phases 1 to 3 as one shared session with Asha | Waiting time between messages | Both partners |
| Decide now to use a Vite development proxy if the backend does not allow browser requests | Up to an hour of back-and-forth | George |
| Make the interface checks independent of the sample records before the backend arrives | 1 to 2 hours of phase 6 | George's approval; changes the test script only |
| Build the pieces every API needs regardless of its shape: loading and error displays, a delete confirmation | 2 to 3 hours of phases 4 and 5 | George's approval; changes application code, and adds a temporary way to preview them |
| Let the official brief set the scope of phase 5 and of automated tests | Unknown until the brief is read | George |

Taken together, the work left for after arrival might fall to roughly 9 to 13 hours. That figure is also an estimate.

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 6 | **The first readiness check printed "virtualization: False" and an empty WSL status, and the AI moved on without working out what either meant.** The first is what Windows reports when a hypervisor is already running, which means virtualization is on. The second was an error code meaning WSL is not installed. Neither was passed to George as a wrong conclusion, but neither was understood. | Both were checked properly in this part and are stated in the table above. Recorded as lesson 53. |
| 7 | **The first report gave the 13 to 18 hour figure without saying where time could be saved,** although several savings were available that day. | Reviewed here at George's request. |

**Decisions waiting for George**

1. Approve or reject the Dashboard refinements after a visual review.
2. Install WSL 2 and Docker Desktop, including one restart.
3. Whether to fix B11 and the tab part of A11 before integration.
4. Which, if any, of the time-saving options to take.
5. Whether to merge pull request #1.

**Lesson from this part** (also added to the running list)

- Know what a reading means before reporting it or passing over it. "False" for virtualization meant "already in use".

#### Third part: Dashboard approved and committed, and preparation that needs no API

The first two parts of this entry say that no application code was changed and nothing was committed. That was true when they were written. This part changes both, on George's instructions.

**George's decisions**

| Decision | Result |
|---|---|
| Dashboard refinements | **Approved** after a visual review. The AI assistant asked for explicit confirmation first, because the instruction read "if I have approved". |
| Finding A11 | Fix the selected Loans tab. Leave the parts that integration removes. |
| Finding B11 | Leave open until George has tried a form field on the iPhone. |
| Interface checks | Make them independent of the sample records wherever practical. |
| Reusable pieces | Prepare loading, error, empty, and delete-confirmation pieces without inventing endpoints, backend behavior, or business rules. |
| Vite proxy | Prepare a plan. Do not switch it on until Asha's backend configuration has been reviewed. |
| Documentation | Preserve it in a separate documentation pull request. |
| Pull request #1 | **Not to be merged** until the official assignment instructions have been reviewed and merging is confirmed to be appropriate. |

**What was done**

1. **Dashboard committed.** Two commits on `feature/library-ui-layout`, pushed, now in pull request #1: `62f4041` (three application files) and `fad71d6` (seven interface checks). The code had been tested earlier the same day: 212 results, 196 passed, 0 failed, 16 observations.
2. **A11, Loans tab.** In a Windows contrast theme the browser turns a transparent border into a visible one, so every tab looked underlined. A rule that applies only in that mode now hides the underline on unselected tabs and draws the selected one in the theme's highlight color. Normal appearance is unchanged.
3. **Interface checks made independent of the sample records.** 33 results were rewritten. Each check now reads the records the page shows, works out what a search, a filter, or a form should give for those records, and compares that with what the page does. No check names "Pride and Prejudice", "Priya", or a count such as 8 any more.
4. **Three reusable pieces built:** a loading indicator, an error message with an optional "Try again" button, and a delete confirmation. The empty state already existed and is reused as it is. None is used on a real page yet.
5. **A development-only preview page** at `/preview/components` shows the pieces for review.
6. **Vite proxy plan** written into `BACKEND_INTEGRATION_PROCEDURE.md`. `vite.config.js` was not changed.
7. **The test script now saves the browser's version** with each run, and lists any group of checks it skipped and why.

**How the reusable pieces avoid assuming anything about the backend**

| Piece | What it knows | What it is given by the page that uses it |
|---|---|---|
| Loading indicator | How to show "busy" and announce it to a screen reader | The words |
| Error message | How to show an alert and an optional button | The title, the message, and what "Try again" does |
| Delete confirmation | How to open as a modal dialog, keep focus inside, cancel on Escape, and return focus | The title, the message, the button labels, and what confirming does |

None contains an endpoint, a field name, a status code, an error format, or a rule about what may be deleted. On the preview page every message says "placeholder wording".

**Technical decisions and reasoning**

| Decision | Reasoning |
|---|---|
| The delete confirmation uses the browser's own `<dialog>` element | It provides focus containment, an inert page behind, Escape, and focus return without hand-written code, which is where such bugs usually come from. |
| Cancel is first and receives focus | Pressing Enter by habit cancels instead of deleting. |
| The preview page is registered only by the development server | It can be reviewed and tested now, and it cannot reach a submitted build by accident. Verified: the production bundle contains none of its text. |
| The preview page is not in the navigation and says what it is | It is not a feature of the application. |
| The checks work out expected answers from the page | They keep working when real records replace the samples. |
| The expected search results use the same rule the browser-side search uses today | It is the only rule that exists. If the backend searches differently (finding B5), these expectations change, and the checklist says so. |
| The progress bar and the "Sample data / Empty state" option were not fixed for contrast themes | Both are removed or replaced at integration. |
| The proxy was written as a plan, with placeholders | The prefix and the target can only come from the real backend, and Asha may prefer to allow the frontend's address in the backend instead. |
| The new code was left uncommitted | George asked for results and open decisions to be reported first. Only the Dashboard commit and the documentation pull request were authorized. |

**Testing results**

| Run | Total | Passed | Failed | Observations | Errors |
|---|---|---|---|---|---|
| Before this part (Dashboard, as committed) | 212 | 196 | 0 | 16 | 0 |
| First run with the changes | 225 | 208 | **1** | 16 | 0 |
| After correcting the failing check | 225 | 209 | 0 | 16 | 0 |
| Same code, search and the tab fix deliberately broken | 225 | 194 | **15** | 16 | 0 |
| Final, development server | 225 | 209 | 0 | 16 | 0 |
| Final, production build | 213 | 197 | 0 | 16 | 0 |

- **Passed: 209. Failed: 0. Observations: 16** (nine need the backend, six a real device, one human judgment; the same eight findings as before).
- **How 212 became 225:** 33 results were renamed one for one, because their names used to contain sample records. 13 are new: one for the Loans tab in high-contrast emulation and twelve for the reusable pieces. The other 179 are unchanged, and none went from passing to failing.
- **The production build has 12 fewer** because the preview page is left out of it on purpose. The script prints that it skipped them. All 213 results there match the development run.
- **The rewritten checks give the same answers as the old ones.** The searches they work out are the ones that used to be typed in by hand ("austen" finds 1, the first eight ISBN characters find 4, and so on).
- **The checks were proven able to fail.** With search changed to match everything and the tab fix undone, 15 checks failed: 14 about search and the one for the tab. Both changes were reverted, and the files were confirmed clean afterward.
- Browser console errors or warnings: 0. `npm run lint` passed. `npm run build` passed, 49 modules.
- Test browser: Microsoft Edge 158.0.4370.33, now recorded in the results file.

**The one failure, and what it was**

The first run failed "the Tab key stays inside the dialog while it is open". The dialog was right and the check was wrong. After the last button, a browser's own modal dialog lets Tab move on to the browser's toolbar and then back into the dialog. Focus never reached the page behind it. The check was rewritten to test exactly that, and it passes. This is lesson 13 again: when a test fails, check the test before suspecting the application.

**Wins and trophies**

- **The Dashboard is approved and in the pull request** after two rounds of review.
- **The test suite will survive the arrival of real data.** The largest single item in the old phase 6 estimate is mostly done.
- **Every new check was seen to fail before it was trusted.**
- **Three pieces every list page will need are built, tested, and accessible** before a single endpoint is known.
- **The production bundle was checked, not assumed:** the preview page is absent from it.

**Struggles and failures**

- One new check was wrong on its first run (above).
- The reusable pieces cannot be seen in real use until there is real data. A preview page is a stand-in, and it is one more thing to delete later.
- The contrast-theme fix has only been seen in emulation.
- `README.md` on the feature branch does not yet mention the preview page or the new pieces.

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 8 | **The AI wrote a check from an assumption about how a modal dialog handles the Tab key,** and the assumption was wrong. | Looked at where focus actually went before changing anything. Rewrote the check, not the dialog. |
| 9 | **The high-contrast check was written after the fix,** so it was never seen failing first (lesson 35). | It was then run with the fix undone, and it failed. The order was wrong; the proof was obtained. |
| 10 | **While confirming that the deliberately broken search file was being served, the AI's check reported "False"** and the AI went on anyway. The test results showed the change had taken effect, so the check itself was at fault. | Recorded. The served-file check needs to be one that can be trusted, or left out. |
| 11 | **The AI added one thing George did not ask for:** saving the browser version in the results file. It addresses the weakness recorded earlier today, and it changes no check. | Disclosed to George for a decision. It is a few lines and easy to remove. |

**Collaboration between George and Asha**

No contact inside the recorded session. The email with eight questions for Asha was drafted for George to send. *George to add whether it was sent and what came back.*

**Commits, branches, and pull requests**

| Commit | Branch | Summary | Size |
|---|---|---|---|
| `62f4041` | `feature/library-ui-layout` | Redesign the Dashboard: larger cards, wide layout, progress bar | 3 files, 369 lines added, 24 removed |
| `fad71d6` | `feature/library-ui-layout` | Add interface checks for the Dashboard layout | 1 file, 43 lines added |

- Pull request #1 now has 13 commits and 34 files. Open, not merged.
- The documentation written today goes in a separate documentation pull request, opened at the end of the session and not merged.
- No branch was deleted.

**Uncommitted at the end of this part, waiting for George**

| File | Change |
|---|---|
| `src/components/LoadingIndicator.jsx`, `ErrorMessage.jsx`, `ConfirmDialog.jsx` | New |
| `src/pages/ComponentPreviewPage.jsx` | New, development review only |
| `src/App.jsx` | Registers the preview page on the development server only |
| `src/styles/components.css` | Styles for the new pieces, and the contrast-theme rule for the Loans tabs |
| `tests/ui-check.mjs` | Record-independent checks, 13 new checks, browser version |

**Lessons from this part** (also added to the running list)

- Read the condition in an instruction. "If I have approved" is a question to ask, not a permission.
- A check that derives its expected answer from the page outlives the data it was written against.
- Build ahead only what does not depend on the unknown. The shape of a loading indicator does not depend on the API; its wording does.
- Know how the platform behaves before testing against it.

#### Fourth part: code approved and committed, documentation reviewed

The third part lists code as uncommitted and pull request #6 as open. Both were true when it was written. This part records what changed next.

**George's decisions**

| Decision | Result |
|---|---|
| The reusable pieces, the Loans tab fix, and the rewritten checks | **Approved.** Committed and pushed to pull request #1. |
| The browser version in the test results | **Keep it.** |
| `README.md` | Document the new pieces and the development-only preview page. |
| Pull request #6 | Review it for accuracy, completeness, and privacy. **Approved for merging if the review passes.** |
| Pull request #1 | Stays open and unmerged until the official Canvas assignment requirements have been reviewed. |
| Docker | **Not now.** George is working on other projects at the same time. Nothing is to be installed and the computer is not to be restarted. |
| Backend integration | Not to begin, and no endpoint to be invented, until Asha's actual repository and OpenAPI specification arrive. |

**Commits to pull request #1**

| Commit | Summary | Size |
|---|---|---|
| `8a6a6b7` | Add loading, error, and delete-confirmation pieces; fix Loans tab in contrast themes | 6 files, 386 lines added |
| `fec3b50` | Make interface checks independent of the sample records; add 13 checks | 1 file, 221 lines added, 46 removed |
| `951b6e4` | Document the reusable pieces and the development-only preview page | 1 file, 43 lines added, 2 removed |

Pull request #1 then had 16 commits and 38 files. It is open and not merged.

**Review of pull request #6**

| Question | Finding |
|---|---|
| Does it contain only documentation? | Yes. All 28 files are the four documents or are under `presentation-evidence/`. |
| Privacy: email addresses, local file paths, network addresses, credentials | None found in the 2,063 added lines. The only email addresses are the sample ones ending in `example.edu`. |
| Privacy: anything about George's computer | **Corrected.** The Docker readiness table gave the computer's memory and free disk space. Neither is sensitive, but neither is needed, and the repository is public. Both now say only that the requirement is met. The Windows edition and version stay, because the installation steps depend on them. |
| Pronouns | None in the added lines. |
| Accuracy: statements about the current state | **Corrected.** The "Current status" tables at the top of this log, one table in the integration checklist, the submission checklist, the integration procedure, and the evidence index each said that work was "not yet committed" or a decision was open. Those were true when written and stale by the time of the review. |
| Accuracy: dated session entries | Left as written. They record what was true at the time, and each later part says what changed. |
| Completeness | **Corrected.** This fourth part was missing. |
| Screenshots | 22 images, all of sample data, taken by script with no browser window, so none shows a desktop, a file path, or an address bar. |

The corrections were added to pull request #6 as a second commit before merging. This follows the precedent of pull request #3 on November 30: an approval that depends on a clean review is acted on only after the review's findings are fixed (lesson 31).

**A limit of this record.** This part was written before pull request #6 was merged and before `main` was merged into the feature branch, because it is part of what gets merged. It therefore cannot give the hash of either merge commit. The Git history has them (lesson 43).

**Testing results**

No application code changed between the last test run and these commits. Lint was run again before committing and passed. After the documentation sync, the full test, lint, and build are to be run once more on the feature branch. That result is reported to George and belongs in the next entry, because it comes after this record is committed.

| Run on the committed code | Total | Passed | Failed | Observations |
|---|---|---|---|---|
| Development server | 225 | 209 | 0 | 16 |
| Production build | 213 | 197 | 0 | 16 |

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 12 | **The AI put details of George's computer into a document for a public repository** (memory and free disk space) without asking whether they belonged there. | Removed in the review. The check for private details now also looks for descriptions of the computer, not only for addresses and paths. |
| 13 | **Pull request #6 was opened with "current status" lines that were already about to be wrong.** The AI knew the code decision was pending when it wrote "not yet committed" into tables that are meant to describe the present. | Corrected in the review. Dated entries can say "not yet"; status tables should be updated last. |
| 14 | **The first `README.md` wording gave a command in a form that works in one kind of terminal and not in Windows PowerShell,** which is the terminal this project uses. | Rewritten as plain steps before committing. |

**Wins and trophies**

- **Everything approved today is on GitHub:** the Dashboard, the reusable pieces, the contrast-theme fix, the record-independent checks, and the documentation.
- **The review of pull request #6 found real things to fix** before it was merged, not after.
- **No rule was bent under time pressure:** no endpoint invented, no mock, nothing merged into `main` from the code branch, no branch deleted, nothing installed.

**Lessons from this part** (also added to the running list)

- A description of someone's computer is also a personal detail. Leave it out of public documents unless it is needed.
- Write the status tables last. A table that describes the present goes stale faster than a dated entry.

#### Fifth part: the official requirements

**Carried over from the fourth part.** That part was committed before the actions it described were finished, so three results were missing from it:

| Item | Result |
|---|---|
| Pull request #6 | Merged into `main` as `cb64c53`, after the review corrections in `09db449`. Its branch was kept. |
| Documentation synchronized into the feature branch | `beb06f6`, a merge of `main` that changed no code file. Pushed. Pull request #1 then had 17 commits and 38 files. |
| Full test on the synchronized feature branch | 225 results, 209 passed, 0 failed, 16 observations. All 225 identical to the run before committing. Lint and build passed. Console errors: 0. |

Everything approved up to that point was verified on GitHub: both branches identical locally and remotely, a clean working folder, and all seven branches present.

**The official requirements arrived.** George retrieved the Module 6 instructions from Canvas and gave a summary of them. The assignment is due Wednesday, December 9, at 11:59 PM, and is presented in Module 8. The full text is not in this repository; the summary is recorded in `SUBMISSION_READINESS.md`, Part A.

**What the requirements changed**

| Before | After |
|---|---|
| Five requirements confirmed, fourteen questions open | Twelve required deliverables listed. Four of the fourteen questions were answered. After regrouping, eleven points are still not stated, above all which operations must work. |
| The backend's address unknown | The specification is at `http://localhost:8000/openapi.json`. |
| How the backend starts unknown | Through `docker-compose.yml`, with a README covering Windows and Mac. |
| Sample data of eight books | The Goodbooks-10k `books.csv` dataset: about ten thousand books. |
| Whether to merge pull request #1 undecided | The requirements call for feature branches merged into `main`. |
| Collaborators not considered | Collaborator invitations are required. |

**Verification against the requirements**

| Requirement | Checked how | Result |
|---|---|---|
| Repository name | Asked GitHub | Exactly `language-of-computation-week6-assignment-frontend` |
| Public | Asked GitHub | Public |
| React and Vite | `package.json` | Yes |
| Nothing of the backend inside the frontend repository | Searched the tracked files and looked for nested repositories | None |
| Sister-folder structure | Looked at the parent folder | The frontend folder is in place. No backend folder yet, as expected. |
| Collaborators | Asked GitHub | **None besides George. An invitation sent on November 23 was never accepted and has expired.** |
| Backend repository | Asked GitHub | Not visible yet |
| Ports 8000 and 5432 free on this computer | Listed listening ports | Both free |
| Feature branches merged into `main` | Git history | Documentation branches merged. The code branch is not. |

**Review of pull request #1 for merge readiness**

| Check | Result |
|---|---|
| Conflicts with `main` | None. `main` is fully contained in the feature branch. |
| GitHub's verdict | Mergeable, clean |
| Tests, lint, build on the branch | 225 results, 209 passed, 0 failed, 16 observations. Lint and build pass. |
| Files that should not be committed | None |
| Secrets, leftover debugging code, API calls, invented endpoints | None found |
| Reviews or automated checks on GitHub | None exist |
| `README.md` status list | Slightly behind: it does not yet give the backend's address from the requirements |

The pull request is ready. **It was not merged.** George asked for the review and reserved the decision.

**A new concern raised by the dataset.** The Books page was designed around eight sample books: it shows every record at once and searches in the browser. Ten thousand books cannot be handled that way comfortably. How the list is paged and searched depends entirely on what the backend's specification offers, so nothing was built. The questions are now in phase 3 of the integration procedure and in the list for Asha.

**Documents updated**

- `SUBMISSION_READINESS.md`: rewritten around the twelve required deliverables, with what is still not stated and what is optional kept apart, and a draft of the Canvas submission.
- `BACKEND_INTEGRATION_PROCEDURE.md`: a table of what the requirements fix in advance; phase 1 rewritten for the sister folder, Docker Compose, FastAPI, and PostgreSQL, with a table of common Windows problems; the specification's real address in phase 2; dataset questions in phase 3; a prioritized schedule for a Saturday or a Sunday delivery.
- This log.

No application code was changed. Nothing was installed, and the computer was not restarted.

**Technical decisions and reasoning**

| Decision | Reasoning |
|---|---|
| The requirements are recorded as "George's summary", not as the instructions themselves | The full text has not been seen in the recorded sessions. Eleven points are listed as not stated instead of being inferred. |
| PostgreSQL is checked through the API, not with a database tool | The frontend never talks to the database. If FastAPI returns the books, the database is running, loaded, and reachable. |
| The procedure warns against `docker compose down -v` | It deletes the database's stored data, and it is easy to type by habit. |
| Problems in the backend are reported, not patched locally | It is Asha's repository, and a local patch would hide a problem the grader would then meet. |
| Nothing was built for ten thousand books | Paging and search belong to the backend's specification. Building for a guess would be inventing an API. |
| The schedule aims to submit before the evening of December 9 | A deadline of 11:59 PM leaves no room if something fails at 11 PM. |
| The collaborator invitation was not re-sent by the AI | It goes to another person's account, and which username is Asha's has to be confirmed by George first. |

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 15 | **The AI never checked the repository's collaborators,** in any session since November 23, although one command shows them. The invitation sent that day sat unaccepted until it expired, and nobody knew. | Checked today. Recorded as lesson 60. |
| 16 | **This log has named a GitHub username for Asha since November 30 without anyone having confirmed it.** | Flagged to George. The log is left as it is until George confirms the username. |
| 17 | **While revising the procedure the AI wrote "checked December 4: both free" about two ports before running the check.** The check was run immediately afterward and both were free. The statement was true by luck when written. | The check is recorded in the verification table above. "Checked" is written only after the check (lesson 47). |
| 18 | **Three earlier documents treated the frontend's merge into `main` as optional,** as a recommendation to George. The requirements make it a deliverable. | Moved to Part A of the submission checklist. This is what comes of planning without the instructions (lesson 1). |

**Wins and trophies**

- **The repository already met the requirements that were in George's hands:** the exact name, public, React and Vite.
- **The rule set on November 23 turned out to be the assignment's own rule:** build from the real specification, with the backend in a sister folder.
- **The expired invitation was found five days before the deadline.**
- **Pull request #1 passed its merge review** with nothing to fix in the code.

**Struggles**

- The requirement that matters most for the schedule, which operations must work, is still not known.
- Three things George must do are still waiting: Docker, the collaborator invitation, and the merge decision.
- The interface was sized for eight books and will meet ten thousand.

**Collaboration between George and Asha**

No contact inside the recorded session. The list of questions for Asha grew by three: the GitHub usernames for the invitations, how `books.csv` is loaded, and how ten thousand books are paged and searched. *George to add whether the questions were sent and what came back.*

**Commits, branches, and pull requests in this part**

None. The document changes above are uncommitted and wait for George's approval.

**Lessons from this part** (also added to the running list)

- Check what a deliverable looks like from the outside. Collaborators, visibility, and the repository's name are all one command away.
- A dataset's size is a requirement too. Eight sample records hid a question that ten thousand make unavoidable.

#### Sixth part: the interface is merged into `main`

**George's decisions**

| Decision | Result |
|---|---|
| Pull request #1 | **Approved for merging** after a final verification of the code and the test results. |
| The collaborator invitation | Verify its status and report the username. **Do not re-send anything yet.** |
| Today's documentation | Commit it in a separate documentation pull request, #7. Review it; merge if the review passes. |
| `README.md` | Add the official requirements, the expected backend address, the current status, and integration instructions, with confirmed information kept apart from pending backend details. |
| The instructions | **They are complete as George provided them.** They do not name which individual operations must work. |
| The goal for operations | **Support the appropriate operations available through Asha's actual API.** |
| Ten thousand books | Document the need for paging and search, subject to the actual backend specification. |
| Integration branch | When the backend arrives, **a separate integration feature branch is created from `main`.** |
| Not to be done | No invented endpoints, no substitute backend, no Docker installation, no restart, no further visual changes. |

**Correction to the fifth part.** That part says the full instructions had not been seen and lists eleven points as "still not stated", to be checked. George has now confirmed that the instructions as provided are complete. Those points are therefore not open questions: the instructions simply do not ask for them. `SUBMISSION_READINESS.md`, Part B, now says so.

**Final verification before the merge**

The development server was restarted first, and the code in the working folder was confirmed identical to the branch on GitHub.

| Check | Result |
|---|---|
| Interface test, development server | 225 results: 209 passed, 0 failed, 16 observations. All 225 identical to the previous run. |
| Interface test, production build | 213 results: 197 passed, 0 failed, 16 observations. All 213 identical to the previous run. The 12 preview-page checks are skipped there on purpose. |
| Observations | 16 in both: nine need the backend, six a real device, one human judgment. |
| Browser console errors or warnings | 0 |
| `npm run lint` | Passed |
| `npm run build` | Passed, 49 modules |
| Pull request head matches the tested code | Yes (`b2cb4aa`) |

**The merge**

| Commit | Branch | Summary |
|---|---|---|
| `b2cb4aa` | `feature/library-ui-layout` | Update README with the official requirements, status, and integration steps. Documentation only. |
| `7ceed30` | `main` | Merge pull request #1: the whole interface |

- Pull request #1 was open for eleven days, from November 23 to December 4. It ended with 18 commits and 38 files.
- After the merge, `main` and the feature branch were confirmed to contain exactly the same files.
- The feature branch was kept.
- **For the first time, `main` holds the application.**

**The collaborator invitation**

| Fact | Value |
|---|---|
| Collaborators on the frontend repository | George only |
| Invitations on record | One |
| Sent | November 23, 2026, by George, with write permission |
| State | **Expired.** Never accepted. |
| Sent to | A GitHub account whose display name is Asha's |
| Invitations waiting for George from other repositories | None |

Two GitHub accounts could be Asha's. The invitation went to one; this project's documents have named the other since November 30. The usernames were reported to George in the session and are not repeated here, because which one is Asha's has not been confirmed. Nothing was re-sent. The frontend `README.md` no longer gives a username for Asha.

**`README.md` on `main` now has**

- A table of the eleven official requirements with the state of each.
- A current status list.
- "Confirmed": FastAPI and PostgreSQL through Docker Compose, the specification's address, the sister folder, the dataset.
- "Pending": every endpoint, field, operation, paging rule, and error format.
- A section on ten thousand books.
- Six steps for running the two halves together.

**Ten thousand books: what was decided and what was not**

Decided: the Books page will load books a page at a time and search through the backend. The present "show everything and search in the browser" code will be replaced during integration.

Not decided, because it cannot be: how a page is requested, how large it is, whether a total is given, and how a search is sent. Those are in the backend's specification. Nothing was built.

**Technical decisions and reasoning**

| Decision | Reasoning |
|---|---|
| The README change went into pull request #1 before the merge | `main` should describe the project correctly from the moment the application lands there. It is documentation and changes no code. |
| Both the development and the production build were tested immediately before merging | The merge is what a grader will see. The earlier production run was from before the last commits. |
| The pull request's head was compared with the tested commit before merging | It proves that what was merged is what was tested. |
| The feature branch was kept after the merge | George's standing rule: no branch is deleted. |
| Asha's username was removed from the README, not replaced | Neither candidate has been confirmed. A wrong username in a public file is worse than none. |
| "Support the operations the actual API provides" replaces a fixed list | The instructions name none, and the frontend cannot offer what the backend does not. |

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 19 | **The fifth part treated George's account of the instructions as a partial summary** and listed eleven points as still to be checked. George had provided the complete instructions. The AI assumed incompleteness without asking. | Corrected above and in the submission checklist. |
| 20 | **A command meant to count invitations waiting for George printed "1" when there were none.** The cause was a quirk in how the terminal counts an empty list. The AI noticed that it contradicted an earlier result and checked the raw answer, which was empty. | The raw answer was read before anything was reported. |

**Wins and trophies**

- **The interface is on `main`.** Eleven days after the pull request was opened, with 225 checks passing on the development server and 213 on the production build.
- **What was merged is exactly what was tested.**
- **Every approval George gave today was carried out and verified on GitHub.**
- **The rules held to the end:** no invented endpoint, no mock backend, no branch deleted, nothing merged without approval.

**Challenges**

- The required collaborator invitation cannot be completed until Asha's username is confirmed.
- Docker is still not installed, and the backend may arrive tomorrow.
- The Books page will need real rework for ten thousand books, and none of it can start early.

**Collaboration between George and Asha**

No contact inside the recorded session. *George to add: which GitHub account is Asha's, whether the questions were sent, and what came back.*

**A limit of this record.** This part is committed in pull request #7 before that pull request is merged and before `main` is synchronized back into the feature branch. Those two results, and the final verification on GitHub, belong at the start of the next entry (lesson 43).

**Lessons from this part** (also added to the running list)

- Ask whether what was provided is the whole thing before treating it as a summary.
- Compare what is about to be merged with what was tested. A hash settles it.
- When two results disagree, read the raw answer before reporting either.

#### Seventh part: closing the day, and the Module 8 requirements

**Carried over from the sixth part.** That part was committed inside pull request #7, so it could not record what followed.

| Item | Result |
|---|---|
| Review of pull request #7 | No privacy problems and nothing missing. Three stale statements were found and corrected in `251bdb1`. |
| Pull request #7 | Merged into `main` as `bbf1b7c`. Its branch, `docs/official-requirements`, was kept. |
| Pull request #1 | Merged into `main` as `7ceed30` (recorded in the sixth part). |
| Local working folder | Switched from `feature/library-ui-layout` to `main` and brought up to date. The code on `main` was confirmed identical to the tested commit `b2cb4aa`. |
| Final test on `main` | **225 results: 209 passed, 0 failed, 16 observations** (nine need the backend, six a real device, one human judgment). All 225 identical to the run before the merge. Console errors: 0. Lint passed. Build passed, 49 modules. Browser: Microsoft Edge 158.0.4370.33. |
| Production build | Last run immediately before pull request #1 was merged: 213 results, 197 passed, 0 failed, 16 observations. Not run again afterward; the code did not change. |
| GitHub at the stopping point | All seven pull requests merged, none open. Eight branches, none deleted. `main` identical locally and on GitHub. Nothing uncommitted, nothing unpushed, no stashes. |
| Development server | Stopped at George's request. |

George declared an approved stopping point before backend integration and set the next priorities: Docker installation, confirming Asha's collaborator access, and integrating the actual backend when it arrives.

**The Module 8 presentation requirements arrived.** As George provided them:

- The presentation is Thursday, December 10. Each team member uploads the team's PowerPoint or PDF to Canvas before 5:30 PM.
- A short demonstration of the frontend running against the actual backend on localhost.
- Who did what, and how separating the frontend and backend allowed simultaneous development.
- Getting the backend running on each computer: Mac versus Windows, Docker, and any shortcomings in the README.
- GitHub collaboration, branches, pull requests, and conflicts.
- Participation by every team member.

**What was done**

`MODULE8_PRESENTATION_NOTES.md` was written, in the ten sections George asked for. It is source material for the slides. George is preparing the PowerPoint separately, and none was made here. No application code was changed, no server was started, and no backend work was begun.

**How the notes handle what has not happened yet**

Three of the professor's five requirements depend on work that has not been done: the demonstration, the backend on each computer, and Asha's half of "who did what". Those sections are marked PENDING and list what to record when the time comes. Nothing in them is filled in.

**Decisions and reasoning**

| Decision | Reasoning |
|---|---|
| The notes say there were no merge conflicts in the frontend repository | It is true, and the professor asks about conflicts. The notes explain why there were none, and describe three near misses that were recorded at the time. |
| The notes say the two halves were not developed at the same pace | The professor asks how separation allowed simultaneous development. The honest answer is that it allowed independent work on independent schedules, and moved the risk to the moment the halves meet. |
| The expired collaborator invitation is in the notes | It is the project's clearest lesson about collaboration tools, and the assignment requires the invitations. |
| Asha's section is a list of questions | Nothing about the backend is in the frontend's records. Writing it for Asha would be inventing it. |
| Docker notes are to be taken while it happens | The professor asks for specifics. Specifics written from memory a week later are not reliable. |
| The count of findings open was corrected while writing | See the mistakes below. |

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 21 | **The first draft of the notes said five open findings wait on the backend and four on a device.** Counting them by name gave four, four, one waiting on a real Windows contrast theme, and one on a decision. The AI had written the sentence from a general impression. | Counted by name and corrected before committing. |
| 22 | **The first draft said the schedule moved because of travel.** George said only that Asha had returned to the country. The cause was the AI's inference about another person. | Reworded to ask Asha for what moved the schedule. |
| 23 | **A fact-gathering command printed two wrong counts** (94 lessons, and no mention of the word "conflict" in this log). Both came from how the command counted. | Neither was used. The lesson count was taken from the numbered list, which ends at 64. |

**Collaboration between George and Asha**

No contact inside the recorded session. The notes ask Asha to supply the backend section and to review what is said about the backend and about Asha. *George to add: when the notes were shared with Asha, and Asha's corrections.*

**Commits, branches, and pull requests in this part**

The notes and this part of the log are on a new branch, `docs/module8-presentation-notes`, in a documentation pull request for George's review. It is not merged.

#### Status at the end of December 4

- **`main`:** holds the application (`7ceed30`) and the documents.
- **Pull request #1 (code):** **merged.** Its branch is kept.
- **Pull request #6 (documentation):** merged (`cb64c53`).
- **Pull request #7 (documentation):** merged (`bbf1b7c`).
- **Pull request #8 (documentation):** `MODULE8_PRESENTATION_NOTES.md` and the seventh part of this entry. Open, waiting for George's review.
- **Module 8 presentation:** Thursday, December 10; file uploaded by each team member before 5:30 PM. Three of its five required topics depend on the backend and are pending.
- **Collaborator invitation:** expired. Not re-sent. George to confirm Asha's username.
- **Tests:** 225 results, 209 passed, 0 failed, 16 observations on the development server; 213, 197, 0, 16 on the production build.
- **Findings:** 12 fixed, 10 open. A11 is partly fixed (the Loans tab). B11 waits for George's iPhone.
- **Docker:** the computer meets the requirements. Installation is postponed by George. It still has to happen before the backend can run on this computer.
- **Backend:** not received. Integration has not begun.
- **Next actions:** read the official Canvas instructions and decide on pull request #1; install WSL 2 and Docker when George is ready; send Asha the eight questions; run the iPhone checks.

*Correction, December 5:* the first of those next actions was already done on December 4 (the instructions were reviewed and pull request #1 was merged). The line was left over from an earlier part of the day.

### December 5, 2026 — Review of the presentation notes, and the collaborator account check

**Session type:** AI-assisted (Claude Code), directed by George. Documentation and verification only. No application code was changed, no server was started, nothing was installed, no branch was deleted, and backend integration was not begun.

#### Activities

George asked for six things: a final review of pull request #8 for accuracy, completeness, and privacy; its merge if the review passed; the local folder synchronized with GitHub; a check that the username `aabdulkadir2024` matches the earlier collaboration records, before any invitation is re-sent; a record of all of it here; and confirmation that the work is preserved on GitHub.

#### Review of pull request #8

Every count in `MODULE8_PRESENTATION_NOTES.md` that can be checked against the repository or GitHub was checked again.

| Statement in the notes | Checked against | Result |
|---|---|---|
| 35 commits on `main`, 12 of them merges; 2, 19, and 14 by day | Git history | Matches |
| 7 pull requests merged; #1 open November 23 to December 4 with 18 commits and 38 files | GitHub | Matches |
| 31 source files, 14 components, test script of 899 lines | Files on `main` | Matches |
| Every screenshot named in section 7 | `presentation-evidence/screenshots/` | All 22 exist under the names given |
| Three documentation pull requests corrected by review | Pull request table in this log (#3, #6, #7) | Matches |
| Test history and findings counts | Earlier entries in this log, by reading | Consistent, apart from problem 1 below. No test was run again today. |
| Private details: email addresses, folder paths, network addresses, credentials | A search of both files | None |
| Pronouns for people | A search of both files | None |

**Three problems were found and corrected before the merge:**

1. Section 9 of the notes said "five findings that waited on the backend". The number is four (B4, B5, B6, B8), as section 5 of the same notes says.
2. The counts of pull requests and branches in sections 4 and 10 would have been out of date the moment this pull request merged. A sentence now says where the counts stop.
3. The status list at the end of the December 4 entry still gave "read the official Canvas instructions and decide on pull request #1" as a next action. A dated correction was added under it.

**Completeness:** all ten sections George asked for are present. Sections 2, 8, and 9 remain marked PENDING, which is correct: none of that work has happened.

**A privacy point left for George to decide.** Section 8 of the notes lists what was found on George's computer about Docker readiness: the Windows edition, that virtualization is on, that WSL 2 is not installed, and that two ports are free. The same facts are already in the December 4 entry of this log on `main`, and the professor asks for exactly this topic, so they were left in. They can be removed if George prefers.

#### The collaborator account check

**Result: the records do not agree with each other.** No invitation was sent.

| Record | Account it names |
|---|---|
| GitHub's own record of the invitation sent November 23 (write permission, never accepted, expired) | `aabdulkadir2024` |
| The header of this log, written November 30 | `AshaAbdulkadir` |
| The username George gave on December 5 | `aabdulkadir2024` |

Both accounts exist on GitHub, and they are different accounts.

| | `aabdulkadir2024` | `AshaAbdulkadir` |
|---|---|---|
| Name shown on the profile | Asha Abdulkadir | none |
| Account created | May 2024 | June 2022 |
| Public repositories named for this course | none found | two: `language-of-computation-week3-assignment` and `language-of-computation-week4-assignment` |
| Backend repository for this assignment | not found | not found |

So the username George gave matches the invitation that was sent. It does not match the header of this log, and the other account is the one with this course's earlier assignments in it. That may be why the first invitation was never accepted, but that is a guess, and only Asha can say which account Asha uses. The only collaborator on the frontend repository is still George.

**Decision:** nothing is re-sent until Asha confirms the account. The header of this log was left as it is until then.

#### Wins and trophies

- **The review earned its place again.** The same miscount that was corrected in one section of the notes on December 4 had survived in another.
- **The account check was run before the invitation, not after.** Sending to the same account a second time could have cost another seven days.
- Four of the seven documentation pull requests (#3, #6, #7, #8) have now been corrected by the review before merging.

#### AI mistakes and corrections

| # | Mistake | Correction |
|---|---|---|
| 1 | **A corrected number was corrected in only one place.** Mistake 21 of December 4 fixed "five findings wait on the backend" in section 5 of the notes. The same wrong number was still in section 9. The AI had fixed the sentence it was looking at and had not searched for the others. | Found in this review and corrected. After correcting a number, search the whole document for it. |
| 2 | **Three GitHub queries in one command failed on the quoting rules of Windows PowerShell,** a problem this log has recorded more than once. Nothing was changed by them: all three only read from GitHub. | Run again in a different shell. |
| 3 | **A next action that was already done stayed in the December 4 status list.** | Dated correction added. |

#### Collaboration between George and Asha

No contact inside the recorded session. *George to add: Asha's answer about which GitHub account to invite, and when the new invitation was sent and accepted.*

#### Commits, branches, and pull requests

This entry and the corrections were committed to `docs/module8-presentation-notes` as one correction commit on top of `2ea02cf`. Pull request #8 is merged after that commit, so this entry cannot record its own merge. The merge commit is in the Git history, and the next entry will record it.

#### Testing and verification

No tests were run. No application code changed in this session or in this pull request.

#### Status at the end of this entry

- **Pull request #8:** reviewed, corrected, approved by George for merging.
- **Collaborator invitation:** expired, not re-sent. Waiting for Asha to confirm the account.
- **Docker:** not installed. George's decision when.
- **Backend:** not received. Integration has not begun.
- **Deadlines:** Module 6 on Wednesday, December 9, 11:59 PM. Module 8 file before 5:30 PM on Thursday, December 10.

#### Lessons from this session (also added to the running list)

- After correcting a fact, search the whole document for the same fact.
- When two records name a person's account differently, ask the person.

---

### December 6, 2026 — The backend arrives

**Session type:** AI-assisted (Claude Code), directed by George. Documentation, verification, and one collaborator invitation. No application code was changed. Asha's repository was not cloned, read, or changed. Nothing was installed. Integration was not begun.

#### Carried over from December 5

The December 5 entry was committed inside pull request #8, so it could not record what followed.

| Item | Result |
|---|---|
| Pull request #8 | Merged into `main` as `19b088d` on December 5, after the correction commit `80d0a19`. Its branch was kept. |
| Local working folder | Brought up to date. Local `main` and GitHub `main` both at `19b088d`. |
| GitHub after the merge | Eight pull requests merged, none open. Nine branches, none deleted. Application code identical to `bbf1b7c`. |

#### The milestone: Asha's backend was received on Sunday, December 6

George reported that Asha delivered the completed backend. **Everything in the next table is what Asha reported, as George passed it on. None of it has been checked from the frontend side yet,** and this log will say so until it has.

| Reported by Asha | Checked from the frontend side? |
|---|---|
| Backend development is complete and merged into `main` | Not yet |
| All 223 backend automated tests pass | Not yet. To be run on George's computer once the backend is running there. |
| Docker setup instructions are provided for Mac and for Windows | Not yet read |
| The OpenAPI specification is available | Not yet read |
| A frontend integration guide answers all 22 of the frontend's documented questions, including findings B4, B5, B6, and B8 | Not yet read. *To settle when it is read: which 22 items the guide counts. The frontend records hold 22 findings, and separately a list of questions for Asha.* |
| API field mappings, business rules, error handling, and an integration checklist are provided | Not yet read |
| The backend was validated on Asha's Mac | Asha's own result. Cannot be repeated from here. |
| Windows verification is pending | Agreed: it is George's computer that will do it. |
| Asha's academic GitHub account is `AshaAbdulkadir`. The other account, `aabdulkadir2024`, is Asha's professional one. | **Consistent with the December 5 check:** `AshaAbdulkadir` is the account holding this course's earlier assignments. |
| Asha sent George a collaborator invitation to the backend repository | **Verified on GitHub** (below). |

#### What was verified on December 6

| Check | Result |
|---|---|
| Backend repository | Exists, public, under `AshaAbdulkadir`, with the name the instructions require: `language-of-computation-week6-assignment-backend`. Default branch `main`. Only its existence, name, and visibility were checked. Its contents were not read: George asked that the review wait for the links George will provide. |
| Invitation from Asha to George | Present on GitHub: write permission, sent December 6, not expired. **Not accepted from here.** Accepting it is George's action. |
| Frontend repository | Local `main` and GitHub `main` both at `19b088d`. Nothing uncommitted, no stashes, no open pull requests, nine branches. |
| Docker on George's computer | Not installed. |
| WSL 2 on George's computer | Not installed. |

#### The frontend collaborator invitation was re-sent

On George's instruction, a new invitation to the frontend repository was sent to **`AshaAbdulkadir`** with write permission on December 6. GitHub shows it as pending. The expired November 23 invitation to the other account was left as it is. Requirement R7 (collaborator invitations) is met for sending; it is complete when Asha accepts. *GitHub invitations expire after seven days: this one on December 13.*

The first invitation, on November 23, went to Asha's professional account. This log's header, written November 30, named the academic account. The two were never compared until December 5. The cost was thirteen days without a collaborator on the frontend repository.

#### Testing and verification: the baseline before integration

Run on `main` at `19b088d`, on a freshly started development server, which was stopped afterward.

| | Result |
|---|---|
| Interface check | **225 results: 209 passed, 0 failed, 16 observations** |
| Observations | Nine need the backend, six a real device, one human judgment. Unchanged. |
| Console errors | 0 |
| Lint | Passed |
| Build | Passed |
| Browser | Microsoft Edge 158.0.4370.33 |

This is the same result as December 4. It is the "before" that integration will be measured against. A copy of the results file was saved outside the repository.

#### Decisions and reasoning

| Decision | Reasoning |
|---|---|
| Asha's results are recorded as reported, in a separate column from what was verified | George asked for the distinction. A presentation that says "223 tests pass" should be able to say who ran them and where. |
| The backend repository was not read, although it is public | George said the review starts when George provides the links. |
| The invitation from Asha was not accepted from here | It is George's account and George's decision. |
| No integration plan was written from memory or from Asha's summary | George's rule: the plan is based only on the actual specification, after the backend is running locally. |
| The interface check was run again | Integration should start from a baseline measured today, not one remembered from two days ago. |

#### Estimated time for the remaining phases

Estimates, not measurements. The actual times will be recorded beside them.

| Phase | What it covers | Estimate | Actual |
|---|---|---|---|
| A | Install WSL 2 and Docker Desktop on George's computer, one restart, verify with `hello-world` | 45 to 90 minutes | **Done December 6** (second part of this entry). Duration not recorded. *George to add.* |
| B | Accept the invitation, clone the backend into the sister folder, first start with Docker Compose, confirm the documentation page and `openapi.json`, run the backend's tests | 30 to 60 minutes; one to two hours more if Windows-specific problems appear | **About 2 minutes of running time** (third part of this entry), from the clone to both test suites passing. No Windows-specific problem in the backend. The invitation is still to be accepted by George. |
| C | Read the specification and the integration guide; compare with the frontend's questions, findings, and checklist; write the prioritized plan | 1 to 1.5 hours | **Done December 6** (third and fourth parts of this entry): the reading and comparison, then `INTEGRATION_PLAN.md`. Not timed separately. |
| D1 | Integration branch; the request layer; real lists on all four pages; paging and search for about ten thousand books | 3 to 4 hours | *pending* |
| D2 | The operations the API provides that change data, with loading, error, and confirmation states | 3 to 4 hours | *pending* |
| D3 | Remove the sample data and the preview page; update the interface check for real data; lint, build, full check | 2 to 3 hours | *pending* |
| E | README, checklists, this log, pull request, review, merge into `main`, both links into Canvas | 1 to 1.5 hours | *pending* |
| F | Presentation evidence: "after" screenshots, a recording of the demonstration, the pending sections of the notes, a rehearsal with Asha | 1 to 1.5 hours | *pending* |
| | **Total** | **About 12 to 17 hours of work before Wednesday, December 9, 11:59 PM** | |

D2 is the phase to cut first if time runs short: the official instructions name no required operations.

#### Wins and trophies

- **The backend arrived on the day it was expected,** complete by Asha's account, with a guide written to the frontend's own questions.
- **Both collaborator invitations now exist,** each to the right account.
- **The account question raised on December 5 was answered in one day by asking Asha.**
- The frontend starts integration from a clean, measured baseline.

#### Challenges

- Three days remain, and no part of the backend has yet run on Windows.
- Docker is still not installed on George's computer. Every later phase waits on phase A.

#### AI mistakes and corrections

None found in this entry so far. *Add any found during the review of this pull request.*

#### Collaboration between George and Asha

Asha delivered the backend and its documents to George on December 6 and sent the backend invitation. George passed Asha's report into this session and directed the frontend invitation to the account Asha named. *George to add: how the delivery was made, and any conversation about it.*

#### Commits, branches, and pull requests

This entry and the update to `MODULE8_PRESENTATION_NOTES.md` are on a new branch, `docs/backend-received`, in documentation pull request #9 for George's review. It is not merged.

#### Second part: WSL 2 and Docker Desktop installed on Windows

George installed both by hand on George's Windows computer and reported the steps. The AI assistant installed nothing and did not restart the computer. Afterward the installation was checked independently from the development session.

**What George did, as George reported it**

| Step | What happened |
|---|---|
| 1 | Installed WSL from an administrator terminal. Version 3.0.5. |
| 2 | Restarted Windows. |
| 3 | Confirmed that the default WSL version is 2, and checked for updates. |
| 4 | Installed Docker Desktop 4.101.0 with `winget`. |
| 5 | **Error.** In the PowerShell window that was already open, the `docker` command was not recognized. |
| 6 | **Resolution.** Closed PowerShell and opened it again. The command worked. |
| 7 | Ran `docker run --rm hello-world` successfully. |
| 8 | Confirmed that Docker Desktop shows the engine running. |

**Why the error happened.** The installer adds Docker's folder to the list of places Windows searches for commands. A terminal reads that list once, when it opens, so a window that was open during the installation never sees the change. Nothing was wrong with the installation.

**Independent verification, December 6**

| Check | Result |
|---|---|
| `docker --version` | Docker version 29.10.1 |
| `docker compose version` | Docker Compose version v5.8.1 |
| Engine | Client 29.10.1 and server 29.10.1 answer each other. Linux containers, 64-bit, on the WSL 2 kernel. |
| `docker run --rm hello-world` | "Hello from Docker! This message shows that your installation appears to be working correctly." |
| WSL | Version 3.0.5.0. Default version 2. One distribution, `docker-desktop`, running under version 2. |
| Docker Desktop | 4.101.0, as `winget` lists it |
| Containers left behind | None. One image: `hello-world`. |
| Ports 8000, 5432, and 5173 | All free |

**The same error appeared during the verification.** The development session had been open since before the installation, so its first check also reported that `docker` was not recognized. Reloading the search list inside that session, without closing it, made every check pass. George's finding was therefore reproduced a second time, on the same computer, by a different route.

**What this means for the backend README.** If Asha's Windows instructions do not say "open a new terminal after installing Docker", that is a shortcoming to report: a first-time Windows user will hit this error at exactly that point. *To check when the README is read.*

**Not recorded:** how long the installation took, and whether anything else needed a second attempt. *George to add, for section 8 of the presentation notes.*

**Documents brought up to date in this part**

`README.md`, `SUBMISSION_READINESS.md`, `INTEGRATION_TESTING_CHECKLIST.md`, and `BACKEND_INTEGRATION_PROCEDURE.md` now say that the backend has been received, that the frontend invitation was re-sent, and that Docker is installed. `MODULE8_PRESENTATION_NOTES.md` section 8 holds the Windows installation.

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 1 | **The first part of this entry updated the log and the presentation notes, and left four other documents saying the backend had not been received and the invitation had not been re-sent.** The README is the first thing a visitor to the repository reads. | All four updated in this part. When a fact changes, search every document for the old statement, not only the two being edited. This is lesson 65 again, one day after it was written. |
| 2 | **The verification was run in a session opened before the installation, minutes after George described the error that causes.** The AI did not connect George's report to its own situation, and the first check failed in the same way. | Search list reloaded and the checks repeated. The failure was kept in this record, because it confirms George's finding. |

**Collaboration between George and Asha**

No contact recorded in this part. Both invitations were still pending when it was written: Asha's to George for the backend, and George's to Asha for the frontend.

**Next steps, for George's review before anything is done**

1. George accepts Asha's invitation to the backend repository.
2. George provides the repository and documentation links, or confirms that the public repository may be read.
3. Clone the backend into the sister folder `week6-assignment-backend`, beside the frontend folder and never inside it. Nothing in it is changed.
4. Read the backend README's Windows instructions and follow them exactly as written. Write down every step that has to be guessed.
5. Start the backend with Docker Compose. Record the time of the first start.
6. Confirm the documentation page and `http://localhost:8000/openapi.json` answer. Save a dated copy of the specification with the backend commit it came from.
7. Run the backend's tests as its README describes, and record the result beside Asha's reported 223.
8. Read the specification and the integration guide. Compare them with the frontend's questions, findings, and checklist.
9. Write the prioritized integration plan from the actual specification. George reviews it.
10. Only then: create `feature/backend-integration` from `main` and begin.

#### Third part: Asha's backend runs on Windows, and all 223 tests pass

George approved merging pull request #9 and approved reading Asha's public repository. George's instruction for this part: follow the Windows instructions, start the backend, verify the API and its specification, run the tests, and stop for review before any frontend integration. Nothing in Asha's repository was changed, and no frontend application code was changed.

**Carried over.** Pull request #9 was merged into `main` as `e570bdd`. Local `main` and GitHub `main` both at `e570bdd`. No open pull requests, ten branches, application code identical to `19b088d`.

**What was done, with the actual times** (George's Windows 11 computer, December 6, afternoon)

| Time | Step | Result |
|---|---|---|
| 14:59:03 | `git clone` into the sister folder `week6-assignment-backend`, beside the frontend folder | Under one second. Backend commit `473c12f` on `main`. 94 files. |
| 14:59:21 | `docker compose up --build -d`, exactly as the README gives it | Returned after **30 seconds**: base images downloaded, image built, database created, both containers started. |
| 14:59:53 | Health check `http://localhost:8000/api/health` | **32 seconds after the start:** `"status":"ok","database":"ok","initialized":true,"books":10000` |
| 15:00:21 | Module 6 tests: `docker compose run --rm api pytest` | **164 passed** in 30.54 seconds (33 seconds including container start) |
| 15:00:54 | Module 4 regression tests, first attempt, from the wrong terminal | **Failed to start.** See AI mistake 1 below. No test ran. |
| 15:01:07 | Module 4 regression tests, from PowerShell as the README says | **59 passed** in 5.97 seconds (7 seconds including container start) |

From the clone to both suites passing: **about two minutes.** The estimate for this phase was 30 to 60 minutes.

**Windows compared with Asha's Mac**

| | Asha's Mac (from the backend's `docs/TEST_RESULTS.md`) | George's Windows computer (run December 6) |
|---|---|---|
| Computer | macOS, Apple silicon (arm64) | Windows 11 Home, 64-bit Intel-compatible (amd64), through WSL 2 |
| Docker Desktop, Engine, Compose | 4.90.0, 29.7.2, v5.5.1 | 4.101.0, 29.10.1, v5.8.1 |
| Python in the container | 3.13.18 | 3.13.18 |
| Module 6 tests | 164 collected, 164 passed, 0 failed, 41.53 s | **164 passed, 0 failed, 30.54 s** |
| Module 4 regression tests | 59 passed, 6.21 s | **59 passed, 5.97 s** |
| **Total** | **223 passed** | **223 passed** |
| Warnings | 1 (a deprecation notice from a test library) | 1, the same one |
| First start to healthy | 17 s with base images already downloaded | 32 s including downloading them |

**Asha's reported result of 223 passing tests is now independently verified on a second operating system and a second processor type.** The raw output of both Windows runs was saved outside both repositories.

**Other things verified on Windows**

| Check | Result |
|---|---|
| Containers | `week6-library-api-1` and `week6-library-db-1`, both healthy. Names as the README says. PostgreSQL 17.12. |
| Tests leave the application's data alone | The dashboard counts were identical before and after each suite. |
| Interactive documentation, `http://localhost:8000/docs` | Opens (HTTP 200). |
| Specification, `http://localhost:8000/openapi.json` | OpenAPI 3.1.0, "Library API" 1.0.0: **17 operations, 24 schemas.** The live specification is identical to the copy in Asha's repository (`docs/openapi.json`). A dated copy was saved with the backend commit `473c12f`. |
| Reading from each area | Dashboard, books (10,000, in pages), members (6), loans (10), each answered with the shapes the guide describes. |
| Error shape | A missing book gives 404 and an out-of-range page size gives 422, both as `{"error": {"code", "message", "details"}}`. |
| Browser access from the frontend's address | A request declared as coming from `http://localhost:5173` is allowed, for GET, POST, PATCH, and DELETE. One from another address gets no permission. **No development proxy is needed.** Checked with a command-line request, not yet from the running frontend in a browser. |
| Line endings | The nine Module 4 files pass their checksums on the Windows checkout. The line-ending problem that was on the watch list did not happen: Asha's repository forces the endings. |
| Only reading | Every request made was a read. Nothing was added, changed, or deleted through the API. |

**The README's Windows instructions, followed exactly**

They worked as written. Nothing had to be guessed. No environment file, no Python, no dataset download: Docker and Git were enough, as the README says. Four small points to pass to Asha, none of which blocked anything:

1. The README's status table says "Tested on Windows: Not yet". It can now say yes, with the figures above.
2. The troubleshooting row for "`docker`: command not found" says Docker is not installed or not running. On Windows there is a third cause, the one George met: a terminal opened before Docker was installed. "Open a new terminal" would help the next Windows user.
3. The README says to use PowerShell on Windows, and that matters: in Git Bash, the Module 4 test command fails, because Git Bash rewrites the folder `/app/module4` into a Windows path. One sentence saying so would save someone the confusion (AI mistake 1).
4. A question, not a fault: the README says all 23 source columns are kept, and the detail of book 1 showed 22 original fields. Possibly one column is used as the book's own number. *To ask Asha.* **Answered the same day, without asking:** see AI mistake 1 in the fourth part.

**The integration guide compared with the frontend's own questions**

- **Which 22 questions:** settled. They are the 9 questions in `BACKEND_INTEGRATION_PROCEDURE.md` phase 0 and the 13 in `INTEGRATION_TESTING_CHECKLIST.md` section 3. The guide answers all of them (two pairs overlap, so it has 20 rows).
- **Findings B4, B5, B6, B8:** each has an answer in the guide, and each answer was checked against the running backend:

| Finding | Asha's answer | Checked on the running backend |
|---|---|---|
| B4, years before year 1 | The year is a whole number; negative means BCE; empty means unknown | The earliest book is The Epic of Gilgamesh, -1750 |
| B5, search limits | The backend searches; words combine across fields; hyphenated ISBNs match | An ISBN typed with hyphens found The Hunger Games |
| B6, tab counts ignore search | The loans list returns counts that follow the search text | A search for "hobbit" returned counts for that search only |
| B8, due dates in the past | The checkout request has no date; the server sets 14 days | The checkout request in the specification has two fields, book and member, and rejects any other |

- **Checked against the specification, and matching:** the 13 operations the frontend listed all exist, plus four more; field names for books, members, and loans; paging (`page`, `page_size` up to 100, `total`, `total_pages`); sorting values; member statuses `active` and `suspended`; the four loan statuses; no login.
- **What the guide asks the frontend to change:** the member status the interface calls "inactive" is "suspended" in the backend.
- **A limitation Asha points out, which matters for Thursday:** the demonstration loans are dated from the day the database was first created, so their statuses move as days pass. The counts shown on December 10 will not be today's.

No answer in the guide was found to disagree with the specification. Not every statement was tested: the rules for adding, editing, and deleting were read in the specification but not exercised, because that would have changed data.

**Decisions and reasoning**

| Decision | Reasoning |
|---|---|
| Only read requests were sent | George's instruction was to verify, not to integrate. Adding a member "to see if it works" would leave it in the database for the demonstration. |
| The backend was left running | So George can open `http://localhost:8000/docs`. `docker compose down` in the backend folder stops it and keeps the data. `docker compose down -v` deletes the data and must not be used casually. |
| The specification copy was not added to the frontend repository yet | It belongs with the first integration commit, on the integration branch. The live specification was confirmed identical to the copy in Asha's repository at `473c12f`. |
| The integration plan was not written in this part | George asked for a report and a review first. |

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 1 | **The README says to use PowerShell on Windows. The AI ran the test commands from Git Bash.** The first suite passed anyway. The second failed before any test ran: Git Bash rewrote the container folder `/app/module4` into a Windows path, and Docker refused it. The instruction was to follow the README exactly, and the AI did not. | Run again from PowerShell, as written: 59 passed. The failure is kept in the record above. It was the only failure of the afternoon, and it was the AI's, not the backend's. |

**Wins and trophies**

- **The backend ran on Windows on the first attempt,** from a README that had never been tried on Windows.
- **223 of 223 tests pass on both computers.**
- **Two minutes from clone to verified.** The frontend's own plan had allowed an hour, and two more for Windows problems that did not come.
- **Every one of the frontend's 22 written questions has a written answer,** and the four findings that waited for the backend each have a resolution.
- The line-ending and port problems on the watch list did not happen. Asha had designed them out.

**Collaboration between George and Asha**

This part is itself the collaboration: Asha asked for the Windows steps to be followed exactly and reported back, and that is what was done. *George to add: when these results and the four README points were passed to Asha, and Asha's reply.* George had not yet accepted the backend invitation when this was written, and Asha had not yet accepted the frontend one. Neither was needed to read a public repository.

**Commits, branches, and pull requests in this part**

This part and the matching updates to the other documents are on a new branch, `docs/backend-verified-on-windows`, in documentation pull request #10 for George's review. It is not merged.

**Next steps, for George's review**

1. George reviews this report and pull request #10.
2. George passes the Windows results and the four README points to Asha.
3. Both invitations are accepted.
4. The prioritized integration plan is written from the specification and the guide, for George's review.
5. Only then: `feature/backend-integration` from `main`.

#### Fourth part: the integration plan

George approved merging pull request #10 and asked for a prioritized integration plan built only on Asha's actual specification, guide, and the backend verified on Windows; then to stop for approval before any application code.

**Carried over.** Pull request #10 was merged into `main` as `2d3ac3d`. Local `main` and GitHub `main` both at `2d3ac3d`. No open pull requests, eleven branches, application code identical to the tested baseline.

**What was done**

- Read the backend's `docs/API_CONTRACT.md` and `docs/BUSINESS_RULES.md` in full, in addition to the guide and the specification read in the third part.
- Read the frontend's four pages and shared pieces again, to map each one to the operations it will use.
- Wrote **`INTEGRATION_PLAN.md`**: all 17 operations with the frontend piece that uses each; field mappings and wording corrections; paging and search for ten thousand books; six stages in priority order with two milestones; loading, errors, validation, and accessibility; removal of the temporary pieces; automated and manual testing; times; GitHub, Canvas, and presentation readiness; and six decisions for George.
- Prepared a short summary of the Windows results and the README points for George to send to Asha.

No application code was written. Asha's repository was not changed. The backend was still running and healthy.

**Decisions and reasoning in the plan**

| Decision | Reasoning |
|---|---|
| Two milestones: "submittable" after real data is on every page, "complete" after the operations | The official instructions name no required operations. Real data, paging, and search from the actual specification are what must exist. Committing that first means the assignment is never one bug away from having nothing to submit. |
| Read first; no request that changes data until George approves that stage | The backend's database is also Thursday's demonstration data, and loans can never be deleted. |
| Operations in the order loans, members, books | Checkout and return are the centre of a library. Adding a book to a catalog of ten thousand is the least missed if time runs out. |
| Imported books get no Edit or Delete button | The backend makes them read-only. A button that always fails is worse than a sentence that explains. |
| The checkout form's two drop-down lists become search boxes | A list cannot hold ten thousand books. The guide gives the exact requests to use. |
| No new packages | The browser's own `fetch` is enough, and every added package is something else to explain and to break. |
| The automated check sends no request that changes data unless asked | It must be safe to run at any time, including the morning of the presentation. |
| The development proxy plan is retired | The backend allows the frontend's address directly. The plan written on December 4 was preparation for a problem that Asha removed. |
| One database reset, on the morning of the presentation, by George only | It clears test records and gives the sample loans fresh dates. It also deletes everything, so it is never done as a side effect. |

**What the plan could not settle, and says so**

Six decisions are left to George at the end of the plan: approval itself; the test-data and reset question; imported books; the Dashboard's project checklist; whether to ask Asha to review the code pull request; and which computer presents.

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 1 | **The report to George listed four README points, and the fourth was a question the backend's own documents already answered.** The README says 23 source columns are kept; a book's detail showed 22. The AI reported this as something to ask Asha. `docs/API_CONTRACT.md` says it plainly: the 22 fields are the supplier's columns "besides `book_id`", which is shown separately. The AI raised a question about a teammate's work before reading all of the teammate's documents. | Read while writing this plan, and withdrawn before anything was sent to Asha. The summary for Asha has three points, not four. The third part of this entry and the presentation notes are corrected. |
| 2 | **A script to update the documents was too long to run in one piece** and was refused by the tool. Nothing was changed by the failed attempt. | Saved as files and run from there. |

**Lessons from this part (also added to the running list)**

- Read all of a teammate's documents before reporting a problem with them.
- Decide what must exist before deciding what would be good to have, and commit the first before starting the second.

**Commits, branches, and pull requests in this part**

`INTEGRATION_PLAN.md` and this part are on a new branch, `docs/integration-plan`, in documentation pull request #11. It is not merged: merging it is how George approves the plan.

#### Fifth part: integration begins, stages 0 and 1

George approved merging pull request #11, which approved the integration plan, and asked for stages 0 and 1 only, then a report. George also settled five of the plan's six decisions:

| # | Decision | George's answer |
|---|---|---|
| 2 | Test data | Use the existing local database for integration testing. **Do not delete or reset it without George's explicit approval.** |
| 3 | Imported books | Hide Edit and Delete for the 10,000 imported, read-only books, with an explanation. |
| 4 | The Dashboard's project checklist | Remove it during the final clean-up. |
| 5 | Asha's review | Plan for Asha to review the integration pull request before the final merge. |
| 6 | Which computer presents | Decided after the two partners have tested together. |

**Carried over.** Pull request #11 was merged into `main` as `412a530`. Local `main` and GitHub `main` both at `412a530`.

**Stage 0: preparation** (15:14 to 15:16, about two minutes; estimate 30 minutes)

| Step | Result |
|---|---|
| Backend running and healthy | Both containers healthy; 10,000 books |
| New branch `feature/backend-integration` from `main` | Created at `412a530` |
| `docs/openapi-473c12f.json` | The backend's own copy of its specification at commit `473c12f`. Confirmed identical in content to what the running backend serves. |
| `.env.example` | `VITE_API_BASE_URL=http://localhost:8000`. Confirmed that Git ignores `.env` and `.env.local` and does not ignore `.env.example`. |

**Stage 1: the connection** (15:16 to 15:31, about fifteen minutes of building and testing; estimate one hour)

| New or changed | What it does |
|---|---|
| `src/api/client.js` (new) | The one place the frontend talks to the backend. Every failure comes out in the backend's own error shape. A request that never arrives becomes "Cannot reach the library server"; one that hangs for ten seconds becomes "took too long". A request replaced by a newer one is cancelled quietly. No new packages. |
| `src/api/health.js` (new) | `GET /api/health`, the only request in this stage. |
| `src/hooks/useBackendHealth.js` (new) | Asks the health check when the app opens, every 30 seconds, and when the window regains focus or the network comes back. |
| `src/components/BackendStatus.jsx` | The indicator in the top bar now reports the backend's real state: **"Backend connected · 10,000 books"**, "Backend unavailable" with the reason in its tooltip, or "Checking backend…". On a phone the book count moves into the tooltip so the label still fits. |
| `src/config/backend.js` | The fixed "not connected" setting is gone. What remains is a separate switch for sending changes, still off until stage 3, with a truthful reason. |
| Wording on switched-off actions, forms, and Dashboard cards | They used to say the backend "is not connected", which became untrue the moment the indicator turned green. They now say saving is "not available yet" and the cards say "Not loaded yet". |
| Dashboard project checklist | "Backend cloned and running in Docker" and "API reviewed from openapi.json" are now ticked: 4 of 5. The card itself goes at clean-up, by George's decision. |
| `tests/ui-check.mjs` | Asks the backend's health check first, to know what the indicator should say. Twelve new checks, including a simulated outage (below). Still sends no request that changes data. |

**Testing**

| Run | Total | Passed | Failed | Observations | Console errors |
|---|---|---|---|---|---|
| Before stage 1 (main, December 6) | 225 | 209 | 0 | 16 | 0 |
| **Stage 1, development server** | **236** | **220** | **0** | **16** | **0** |
| Stage 1, production build | 224 | 208 | 0 | 16 | 0 |

Lint and build pass. The production build has 12 fewer results on purpose: the development-only preview page is not in it.

**Compared with the baseline:** no check that passed before fails now. Twelve checks were added and one replaced (the Dashboard checklist count, from 2 to 4 done). The 16 observations are the same 16; nine still need the backend's data, which is stage 2.

**The first request from the frontend to the backend in a real browser.** Recorded by the interface check at about 15:18 on December 6: the app, served at `http://localhost:5173`, asked `GET /api/health` and received 200, and the page could read the answer (10,000 books). No security error. On December 6 this could only be shown from the command line; it is now shown in the browser.

**The outage, tested without touching the backend.** The interface check answers the backend's requests itself inside the test browser, so the real containers are never stopped and the database is never touched:

- "Connection refused": the indicator says "Backend unavailable", its tooltip says the server cannot be reached, and the Books page still works.
- A 503 answer with the backend's error shape: the tooltip shows the backend's own message, proving the error shape is read.
- Back to normal: on the next check the indicator returns to "Backend connected" by itself.

The two network errors the browser logs during the simulated outage are counted separately and are not console errors.

**Two measurements moved, and the cause was found.** At 375 pixels, two observations changed between the baseline and this run: member emails cut off went from 6 of 6 to 3 of 6, and the hidden part of the Loans tabs from 142 to 127 pixels. Microsoft Edge had updated itself in between (158.0.4370.33 to 158.0.4370.61). To tell the two causes apart, **the unchanged code from `main` was run in the updated browser** on a second port: it gave the same new values, 3 of 6 and 127 pixels. So the change came from the browser, not from stage 1. This is the same 15-pixel effect seen on December 4, and recording the browser's version (decided then) is what made it traceable.

**Screenshots** (in `presentation-evidence/screenshots/`)

- `40-backend-connected-1440.png`: the Dashboard with "Backend connected · 10,000 books".
- `41-backend-unavailable-simulated-1440.png`: the Books page during the simulated outage, still working.
- `42-backend-connected-375.png`: the indicator at phone size.

**The cross-platform test evidence, preserved.** George asked specifically that the evidence of 223 backend tests passing on both computers be kept for the presentation. Its only copy had been in a temporary folder. Both suites were run again on Windows in verbose mode (15:25 to 15:26; 164 and 59 passed; the application's data unchanged), and each test name was compared with Asha's recorded Mac output: **all 223 names are the same on both computers, and every one passed on both.** The raw Windows output and a comparison table are now in `presentation-evidence/backend-tests-mac-and-windows/`.

**Decisions and reasoning**

| Decision | Reasoning |
|---|---|
| The stage 0 and 1 code is **not committed** | The plan says George reviews each stage in a real browser before it is committed. It is on `feature/backend-integration`, uncommitted, with the development server running. |
| The indicator asks the backend every 30 seconds and on focus | Often enough to notice the backend stopping during a demonstration, rarely enough to be invisible in the backend's logs. |
| No address typed into the code | `VITE_API_BASE_URL`, with `http://localhost:8000` as the default, so the app runs with no `.env` file, as the backend does. |
| Wording changed on switched-off actions | A page saying "the backend is not connected" beside a green "Backend connected" would have been false. |
| The outage is simulated, not real | George decides what happens to the containers. A test that stops them could also interrupt George's own work. |
| The specification copy is the backend's own file | It is readable and is exactly what Asha published. Its content was compared with the running specification. |

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 1 | **The first version of the health hook triggered the linter's warning about updating state directly inside an effect.** | Rewritten so the state is only set when the answer arrives. Lint passes with no warnings. |
| 2 | **The first attempt to run the old code for comparison failed twice:** a folder link was made with a wrong relative path, and the second attempt found the empty folder the first had left. Nothing in the project was affected. | Checked that the leftover folder was empty before removing it, then made the link with a full path. |
| 3 | **A one-step edit of the Dashboard file failed because the file uses Windows line endings** and the replacement text did not. Nothing was changed by it. | Made with the editor instead. |

**Not done in this part, on purpose:** nothing was committed to the feature branch; no request that changes data was sent; the backend's containers and database were not stopped, reset, or changed; Asha's repository was not changed (checked: clean). Both collaborator invitations were still pending at 15:27.

**Lessons from this part (also added to the running list)**

- When a measurement moves and two things changed, run the old code under the new conditions. One extra run tells the causes apart.
- Wording that was true before a change can become false because of it. Search the interface for statements the change has made untrue.

#### Sixth part: stage 2, real data on every page

George reviewed stages 0 and 1 and approved committing them, approved merging pull request #12 after verification, and asked for stage 2: connect all four pages to the backend, with field mappings, paging, search, loading, empty, and error states, and the wording corrections, without loading the whole catalog into the browser. George also asked for before-and-after screenshots for the presentation.

**Carried over** (15:32 to 15:33)

| Item | Result |
|---|---|
| Stages 0 and 1 | Committed as `73a1ba9` on `feature/backend-integration` and pushed. The first code commit of the integration. |
| Pull request #12 | Contents checked again (10 files, documentation and evidence only, no private details), then merged as `07a3a24`. Local `main` brought up to date. |

**"Before" screenshots, taken first** (15:33). All four pages on the sample data, at 1920 by 940 and at phone size, with the code exactly as committed in `73a1ba9`. Taking them before any page was changed is the only way to get a fair pair.

**Stage 2: what was built** (15:34 to 15:48, about 15 minutes of building and 15 of testing and correcting; the plan estimated 4 hours)

| Page | Reads | What changed |
|---|---|---|
| Dashboard | `GET /api/dashboard` | The four cards show the backend's numbers: 10,000 books, 6 members, 8 active loans, 2 overdue. Each adds a detail from the same answer: copies available, active and suspended members, loans due soon, and the server's date. While loading, a dash; if the request fails, an alert with "Try again" and dashes, never a made-up number. |
| Books | `GET /api/books` | **25 books per request; the browser never holds more than one page of the 10,000.** Previous and Next, "Page 1 of 400", "Showing 1–25 of 10,000 books". The search box sends `q` to the backend 300 milliseconds after typing stops; a newer search cancels an older one; a new search starts again at page 1. ISBN shows ISBN-13, then ISBN-10, then a dash. Years before year 1 show as "1750 BCE", unknown years as "Unknown". |
| Members | `GET /api/members` | Cards from the backend, in its order (by surname). "Suspended" replaces "Inactive". Overdue loans shown beside active loans. Phone shown when there is one. |
| Loans | `GET /api/loans` | The four tabs send the backend's `status` filter. **Their counts come from the backend's `counts`, which follow the search text (finding B6).** Overdue loans show the backend's days overdue. "Statuses as of" the server's date. |

**Shared pieces, all new:** `src/api/library.js` (the four read requests, nothing else); `src/hooks/useApiResource.js` (cancels a request that a newer one replaces, keeps the current rows on screen, dimmed, while the next page loads); `src/components/Pagination.jsx` (when Previous or Next is switched off at the first or last page, keyboard focus moves to the other button instead of being lost).

**George's decision on imported books, carried out.** The 10,000 imported books show "Read-only" where Edit and Delete were, and one visible sentence explains why: "Books imported from the Goodbooks-10k catalog are read-only, so they have no Edit or Delete. Books added through the library can be edited."

**Forms.** Saving is still switched off (stage 3), but the forms now have the backend's fields, named as the backend names them: the book form says "Authors"; the member form has first name, last name, email, and phone instead of one "Full name"; **the checkout form has no due-date field any more** and says "14 days after checkout. The library server sets it." (finding B8). The book and member choices in the checkout form are switched off until stage 3, which replaces them with searches, because a list cannot hold 10,000 books.

**Removed from the four pages:** the sample-data notice and the "Sample data / Empty state" switch. The sample data file itself is no longer used by any page; it is deleted at clean-up (stage 4), as the plan says.

**The first real book on screen:** about 15:37 on December 6, in the first screenshot of the connected Books page: "1,000 Places to See Before You Die", the first title of the 10,000 in the backend's order.

**Testing**

| Run | Total | Passed | Failed | Observations | Console errors |
|---|---|---|---|---|---|
| Stage 1 (committed) | 236 | 220 | 0 | 16 | 0 |
| **Stage 2, development server** | **247** | **240** | **0** | **7** | **0** |
| Stage 2, production build | 235 | 228 | 0 | 7 | 0 |

Lint and build pass. No check that passed before stage 2 fails now.

**The checks were rewritten to ask the backend.** The December 4 rule was that checks read what the page shows instead of naming sample records. Stage 2 goes one step further: for every list check, the script asks the backend the same question the page asks and compares the answers. 79 checks were added and 68 retired (those about the sample data, the preview switch, and Edit buttons on books that are now read-only).

**All nine "needs the backend" observations are now real checks, and all pass:**

| Was an observation | Now checked |
|---|---|
| Search for an ISBN typed with a hyphen | Finds what the backend finds (B5) |
| Search for a publication year | Finds what the backend finds (B5) |
| Search with words from two fields | Finds what the backend finds (B5) |
| A year before year 1 in the table and the form | "The Epic of Gilgamesh" shows "1750 BCE"; an unknown year shows "Unknown" (B4) |
| Loans tab counts while searching | Equal the backend's counts for that search (B6) |
| Search for a due date | Gives the backend's answer: dates are not searchable, by the backend's design (B5) |
| Earliest allowed due date | There is no due-date field; the server sets it (B8) |
| Checkout options in the empty state | Retired with the drop-down lists |
| Form fields without a name | Every form's field names are compared with the backend's request schema, read from the saved specification |

**Loading and error states, tested without touching the backend.** As in stage 1, the test browser itself holds or refuses the requests: the Books page shows "Loading books…" (announced to screen readers) while its request is held, and "Could not load the catalog. Cannot reach the library server…" with "Try again" when it is refused; "Try again" then loads the catalog. The Dashboard was tested the same way. The five network errors the browser logs during these simulations are counted separately.

**How fast is the 10,000-book catalog?** Measured from inside Microsoft Edge, five times each: a page of 25 books in 14 to 21 milliseconds; page 400 in 23 to 27; a search for "the" (4,791 matches) in 21 to 34; the dashboard in 5 to 8.

**A measurement that misled, and was traced.** The same requests timed with the `curl` command took about 220 milliseconds every time, even the tiny dashboard. Their timing details showed why: `curl` tries the IPv6 address for "localhost" first, where Docker is not listening, and waits about 200 milliseconds before trying 127.0.0.1. Through 127.0.0.1, `curl` measured 5 to 27 milliseconds. The browser does not have the delay. Recorded so that nobody chases it later.

**Observations that changed with real data** (device judgment, not failures): member emails cut off with "…" at 1280 pixels went from 3 of 6 to 6 of 6, because the real fictional addresses are longer than the sample ones. Finding B10 (tooltips on a touch screen) matters more than before.

**Findings**

| Finding | State after stage 2 |
|---|---|
| B4, years before year 1 | **Resolved for display.** The edit form's year applies only to books added through the library (stage 3). |
| B5, search limits | **Resolved** by the backend's search, and checked. |
| B6, tab counts ignore search | **Resolved**, and checked. |
| B8, due dates in the past | **Resolved in the form:** there is no date to pick. |
| B7, B10, A10, B11 | Open: need a real phone. |
| A9 | Open: needs a decision. |
| A11 | Partly fixed; needs a real Windows contrast theme. |

**Twelve plus four: 16 of the 22 findings are now resolved. Six remain, none of which needs the backend.**

**Decisions and reasoning**

| Decision | Reasoning |
|---|---|
| 25 books per page | The backend's default. Small enough to load in about 20 milliseconds, large enough to scroll. |
| Search sent 300 milliseconds after typing stops | Every keystroke would send a request. A newer search cancels the older one, so answers cannot arrive out of order. |
| The current rows stay on screen, dimmed, while the next page loads | A list that empties and refills on every page makes the page jump. |
| Members at 24 per page | Fills rows of two, three, or four cards evenly. With 6 members there is one page today. |
| The checkout form's choices are switched off, not filled from the backend | The plan builds them as searches in stage 3. Filling them now with a different design would be built twice. |
| The page and search are not kept in the address bar | Not required. Left as an optional enhancement. |
| The stage 2 code is **not committed** | As with stage 1, George reviews it in a browser first. |

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 1 | **A new check compared the Loans search with the backend's answer for all loans while the page was still on the Returned tab,** left there by the check before it. It reported the page wrong ("BIANCA": backend 2, page 1). The page was right. | The check now returns to the All tab first. Second time in this project that a first failure was the check's fault (see December 4). |
| 2 | **Two contrast checks measured the wrong element:** one found the switched-off Previous button (inactive controls are exempt from contrast rules), the other looked for the Dashboard's "Not loaded yet" label, which no longer appears once data loads. | Selectors narrowed to the elements the checks were meant for. Both pass. |
| 3 | **A stage 1 check said "the page still works" by counting sample rows on screen during an outage.** With real data, the right behavior is an alert, not rows. The check, not the page, was out of date. | Rewritten to check the heading, the menu, and the "Cannot reach" alert with "Try again". |
| 4 | **The big Dashboard numbers were gray,** a style chosen for the old placeholder dashes. Found in the first screenshot of real numbers. | Real numbers in the normal text color; only the dash stays gray. |
| 5 | **"Showing 1–1 of 1 books".** Found in a screenshot of a one-result search. | "Showing 1 of 1 book". |
| 6 | **A `curl` timing was nearly reported as the catalog's speed** (above). | Measured again from inside the browser; the cause was found in `curl`'s own timing details. |

**Not done in this part, on purpose:** nothing was committed on the feature branch after `73a1ba9`; no request that changes data was sent (the dashboard counts were identical before and after all testing); the database was not reset or stopped; Asha's repository was not changed (checked: clean at `473c12f`).

**Collaboration.** Both collaborator invitations were still pending at 15:48: Asha's to George for the backend, and George's to Asha for the frontend (it expires December 13). *George to add: when the stage 0 to 2 work was shown to Asha.*

**Lessons from this part (also added to the running list)**

- Take the "before" picture before changing anything. Afterwards it cannot be taken.
- When the backend answers a question, let the test ask the backend too. A check that works out the answer itself can be wrong in the same way as the page.
- Before believing a timing, find out what the timer measured.

#### Seventh part: stage 3A, the first real checkouts and returns

George reviewed stage 2, approved committing it and merging pull request #13 after verification, and asked for stage 3A: checkout and return through Asha's actual API. George set seven safeguards: write only to the local development database; use clearly identifiable test records; document every permanent loan record; never delete, reset, or destroy the database or its volumes; do not modify Asha's repository; keep everything that passed; and test successful transactions, refusals, business rules, validation, loading, and errors.

**Carried over** (15:51 to 15:53)

| Item | Result |
|---|---|
| Stage 2 | Committed as `5a614be` and pushed. **Milestone A ("submittable") reached:** real data on every page, from the actual specification, with paging and search. |
| Pull request #13 | Contents checked (25 files, documentation and evidence only, no private details), then merged as `490aef5`. Local `main` brought up to date. |

**Safeguard 1, checked before any write.** The API is published only on this computer (`127.0.0.1:8000`). The database is the local `db` container, reachable only inside Docker's private network, with its data in the volume `week6-library_pgdata`. Docker's context is the local Docker Desktop. The frontend has no `.env` file overriding its `http://localhost:8000` default. The test script itself refuses to write unless the backend's address is this computer and the backend is answering.

**What was built** (15:53 to 15:57)

| Piece | What it does |
|---|---|
| `checkOutBook` and `returnLoan` in `src/api/library.js` | `POST /api/loans` with `book_id` and `member_id` only; `POST /api/loans/{id}/return` with no body. The two operations that change data. |
| `src/components/RecordPicker.jsx` (new) | Choose a book or a member by searching the backend: up to ten matches as ordinary buttons, the number of matches announced, then the choice shown with "Change". Replaces the two drop-down lists, which could not hold 10,000 books. |
| Checkout form | Books are searched among the available ones only; members among the active ones only (so the interface never offers what the backend would refuse for those reasons). The due date the server will set is shown read-only, worked out from the server's date. Nothing chosen: a message beside each field, focus on the first, nothing sent. Every refusal is shown in the backend's own words; the form stays open with both choices. A 422 message is placed beside the field it names. |
| "Mark returned" | A real button again, behind a confirmation that names the book, the member, and the checkout date. Focus starts on Cancel. If the backend refuses or cannot be reached, the confirmation stays open and says why. |
| `FormPanel` and `ConfirmDialog` | Can now submit for real: "Checking out…" / "Returning…" while waiting, no second press, Cancel switched off while busy, an alert for errors, and the form keeps what was entered. |
| After success | A green message above the list, announced to screen readers: "Checked out “…” to … Due …" or "Returned “…” from … on …". The list and counts reload from the backend. |

Books and members still cannot be added, edited, or removed: those are stages 3B and 3C.

**Safeguard 2: one clearly named test member.** The real transactions are made for **UI Check Test Member** (`ui-check.test-member@example.edu`), created once by the test script and reused. The book is the available imported book with the highest number (10000, "The First World War"), far from the demonstration loans.

**Two kinds of test run.**

- **The ordinary run changes nothing.** Any checkout or return the interface tries to send is answered, held, or refused inside the test browser and never reaches the backend. The backend's counts are compared before and after.
- **`npm run test:ui -- --write`** makes real transactions, and only against the backend on this computer. It prints and saves every record it creates.

**Safeguard 3: every permanent record created** (full list in `presentation-evidence/stage-3a-real-transactions.md`)

| Record | When | State now |
|---|---|---|
| Member 7, UI Check Test Member | 16:01 | Active, no loans out. Kept for later runs. Because it now has a loan history, the backend will not let it be removed. |
| Loan 11, book 10000 to member 7 | 16:01, write run 1 | Returned the same day, through the interface |
| Loan 12, the same | 16:04, write run 2 | Returned the same day, by run 3 before it started, through the backend (see AI mistake 3) |
| Loan 13, the same | 16:06, write run 3 | Returned the same day, through the interface |

The backend's own summary afterwards: 7 members (was 6), 13 loans in the history (was 10), 5 returned (was 2), **8 loans out and 9,992 copies on the shelf, exactly as before.** Nothing was deleted or reset. Asha's repository is unchanged (checked: clean).

**Testing**

| Run | Total | Passed | Failed | Observations | Console errors |
|---|---|---|---|---|---|
| Stage 2 (committed) | 247 | 240 | 0 | 7 | 0 |
| Stage 3A, ordinary run (no writes) | 259 | 252 | 0 | 7 | 0 |
| **Stage 3A, write run 3** (real checkout and return) | **279** | **272** | **0** | **7** | **0** |
| Stage 3A, production build (no writes) | 247 | 240 | 0 | 7 | 0 |

Lint and build pass. No check that passed before fails now.

**What the 20 real-transaction checks covered:** a successful checkout (dates set by the server, counts moved by exactly one loan and one copy, the loan in the list, the Books page showing the copy as lent); a refusal through the interface (a member who already has 5 loans, in the backend's own words, nothing saved); five rules confirmed at the backend and not offered by the interface (the same book twice, no copy on the shelf, a suspended member, a book that does not exist, a checkout that sends its own due date); a successful return (dates, counts back, focus on the message); and the rules after a return (not twice; 404 for a loan that does not exist).

**What the 16 checks without writes covered:** the working form, searching both choices against the backend, the messages when nothing is chosen, "Checking out…" with no second press, a refusal, a 422 beside its field, a request that never arrives, the return confirmation and its Cancel, and a refused or unreachable return.

**A real layout bug found by real data.** The test member's long email address made the Members page 7 pixels too wide on a 320-pixel screen. The cause was the email's tooltip: invisible until hovered, but still counted in the page width. The sample data never had an address that long. The tooltip now wraps within the screen.

**Decisions and reasoning**

| Decision | Reasoning |
|---|---|
| The book and member are chosen by search, showing only available books and active members | A list cannot hold 10,000 books. Showing only what can be lent means two of the backend's four refusals cannot happen through the interface. The backend still enforces them, and the tests confirm it does. |
| A member at the 5-loan limit is still offered | The member is active and can return books. The backend's refusal, in its own words, is the clearest explanation. Warning before submitting is an optional enhancement. |
| The return asks for confirmation; the checkout does not | A return cannot be undone (a loan cannot be "unreturned"). A checkout is reviewed in the form before it is sent. |
| The confirmation button is purple, not red | A return is not a deletion. |
| Real transactions only with `--write`, and one test member | So the ordinary run is always safe, including on the morning of the presentation, and every test loan is easy to find. |
| The test member is kept, not suspended | Later stages need an active member to test with. George can decide its fate before Thursday. |

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 1 | **The first ordinary run reported one console error.** It was the checkout request the test deliberately failed, logged by the browser a moment after the test had stopped counting expected errors. The check's timing, not the app. | The check now waits for the browser's log before closing its window. |
| 2 | **After a return, focus did not move to the message.** The code moved focus in a timer; the closing dialog then gave focus back to the "Mark returned" button, which disappeared from the row a moment later, leaving focus nowhere. Found by the first real return. | Focus now moves in an effect that runs after the dialog has finished closing. Confirmed by write run 3. |
| 3 | **Write run 2 left a loan out.** The check found "the new loan" by its book title; on the second run the same member had the same book twice, and it picked the earlier, returned loan. The run then stopped before its return step, leaving loan 12 on loan and the book's only copy off the shelf. | The check now picks the row that still has a "Mark returned" button. Write mode now first returns any loan an interrupted run left out, and logs it. Run 3 returned loan 12, then made and returned loan 13. One more permanent loan than intended; all are documented. |
| 4 | **The real refusal at the 5-loan limit was counted as a console error.** The browser logs every 409 answer, even an expected one. | Counted as an expected network message, like the simulated ones. |

**Collaboration.** For Asha, from this stage:

- The limit refusal says "Member 1 already has 5 unreturned loans, the maximum." The member's name would read better than the number in the interface. *A suggestion, not a fault.*
- The backend refused every rule exactly as `docs/BUSINESS_RULES.md` describes.

Both collaborator invitations were still pending at 16:10.

**Lessons from this part (also added to the running list)**

- Make the ordinary test run unable to change data. Make writing a separate, deliberate choice.
- A test that writes must find its own records by something unique, not by a name that can repeat.
- Real data finds the layout bugs that sample data hides: a long name, a long email, a long title.

#### Eighth part: stage 3B, member management, and an isolated test database

George reviewed stage 3A, approved committing it and merging pull request #14 after verification, and asked for stage 3B: adding, editing, suspending, and removing members, by Asha's specification and business rules. **George also asked whether stage 3A's testing had used an isolated database, and decided that further write testing must use one, to protect the presentation data.**

**Carried over** (15:52 to 16:16)

| Item | Result |
|---|---|
| Stage 3A | Committed as `e3ad4f5` and pushed. |
| Pull request #14 | Contents checked (12 files, documentation and evidence only, no private details), then merged as `14b77b5`. Local `main` brought up to date. All 16 branches on GitHub kept. |

**The answer to George's question: no.** Stage 3A's three write runs went to the backend on port 8000, which is the database the demonstration will use. That followed decision 2 of the integration plan, which George had answered "use the existing local database for integration testing". But the stage 3A report called it "the local development database", which could be read as something separate from the presentation data. It was not separate. Member 7 and loans 11 to 13 are in the presentation database, all returned and documented. They cannot be deleted (loans are permanent), and member 7 cannot be removed now that it has borrowed; it can be suspended. *What to do about them is George's decision.*

**The isolated test database** (16:16, healthy in 9 seconds). A second copy of Asha's backend, started from the same folder with a different Docker project name (`week6-library-test`) and port (8001), using only command-line options. Nothing in Asha's repository changed (checked: clean). It has its own containers, its own private network, and its own data volume (`week6-library-test_pgdata`), with a fresh copy of the Goodbooks-10k data. The presentation database's summary was identical before and after it started. Full record: `presentation-evidence/isolated-test-database.md`.

**The test script now enforces it.** `npm run test:ui -- --write` refuses the presentation backend on port 8000. Write tests serve the app on port 4173 (an address the backend allows) pointed at the test backend on port 8001. The refusal was tried and worked.

**What was built** (16:16 to 16:22)

| Piece | What it does |
|---|---|
| `getMember`, `addMember`, `updateMember`, `removeMember` in `src/api/library.js` | `GET`, `POST`, `PATCH`, `DELETE` on `/api/members`, exactly as the specification describes |
| Add and edit form | First name, last name, email, phone. Missing required fields are named beside each field, marked invalid, and the first is focused; nothing is sent. An edit sends only what changed; an emptied phone is sent as "remove". Nothing changed: "Nothing has changed." and nothing sent. An email already in use, or any validation message, appears beside the field it names, in the backend's words, and that field is focused. |
| Suspend and Reactivate | One button on each card. Suspending asks first and says what it means: no borrowing until reactivated, returns still allowed. Reactivating is immediate. |
| Remove | The backend is asked first whether the member can be deleted (`deletable` in the member's detail). If yes: a red confirmation, "This cannot be undone." If the member has ever borrowed: "… cannot be removed", the reason, and **"Suspend instead"** (just "Close" if already suspended). |
| After each change | A message above the list, announced; after a removal, focus moves to it because the card is gone. |
| `ConfirmDialog` | Can also only inform (one button, "Close"). |

**Testing**

| Run | Database | Total | Passed | Failed | Observations | Console errors |
|---|---|---|---|---|---|---|
| Stage 3A (committed), ordinary | presentation, read-only | 259 | 252 | 0 | 7 | 0 |
| **Stage 3B, ordinary** | presentation, read-only | **266** | **259** | **0** | **7** | **0** |
| **Stage 3B, write run** | **isolated test** | **301** | **294** | **0** | **7** | **0** |
| Stage 3B, production build | presentation, read-only | 254 | 247 | 0 | 7 | 0 |

Lint and build pass. No check that passed before fails now. **The presentation database was compared before and after every run of this part and never changed:** 7 members, 13 loans, 8 out, 9,992 copies on the shelf.

**What the real member changes covered** (in the test database, through the interface): adding a member (stored active, joined today, email in lower case, phone kept); an email already in use, typed in capitals, refused beside the email field (409); an address that is not one, refused beside the email field (422); nothing saved by either; editing (new surname, phone removed); suspending (badge and button change; the backend refuses a checkout for the member); reactivating; removing a member who never borrowed (red confirmation, the backend then answers 404 for that member); a member with a loan history: not offered for removal, the backend refuses it too (409), "Suspend instead" works; and every count back where it started. Stage 3A's checkout and return tests ran again in the test database and passed.

**What the checks without writes covered** (presentation database): the form's required fields, an email in use, a validation message, an unreachable server, "Saving…" with the fields locked, an edit with nothing changed, the suspend confirmation and an unreachable suspension, and the "cannot be removed" explanation (a read only).

**Records in the test database:** member 7 (the test member, active), loan 11 (returned), and member 8, which was added, edited, suspended, reactivated, and removed through the interface.

**Decisions and reasoning**

| Decision | Reasoning |
|---|---|
| A second copy of the backend, not a reset of the first | George forbade resetting the presentation database. A separate copy under another project name is isolated by Docker itself, and changes nothing in Asha's repository. |
| Write mode refuses port 8000 | A rule in the script holds even when a person forgets. |
| Remove asks the backend first | The list does not say whether a member can be deleted; the member's detail does. Offering a button that the backend will refuse would be a trap. |
| "Suspend instead" | It is what the backend's guide recommends, and it keeps the loan history intact. |
| Suspend asks first; reactivate does not | Suspending stops someone from borrowing; reactivating only gives it back. |
| Only changed fields are sent on an edit | So an edit cannot accidentally overwrite a value another person changed in the meantime, and an empty edit is caught before it reaches the backend. |
| The test member's records in the presentation database are left as they are | Changing them is a decision about the presentation data, which is George's. |

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 1 | **The stage 3A report said the writes went to "the local development database" without saying plainly that this is the presentation database.** George had to ask. | Answered directly at the start of this part; the isolated test database now takes every write. |
| 2 | **After an "email already in use" refusal, focus did not reach the email field.** The code focused it while the form was still locked for saving, and a locked field cannot take focus. Found by the first ordinary run. | Focus now moves after the form unlocks. |
| 3 | **The write-mode banner still said "real checkouts and returns at … local development database"** after the member tests and the test database were added. | Reworded to name the isolated test database and member changes. |

**Not done, on purpose:** nothing committed on the feature branch after `e3ad4f5`; the presentation database not written to, reset, or stopped; no volume deleted; Asha's repository unchanged; no branch deleted or history rewritten.

**Collaboration.** Both collaborator invitations were still pending at 16:27. For Asha: the backend's rules for members behaved exactly as `docs/BUSINESS_RULES.md` describes, including "unique ignoring case" for email.

**Lessons from this part (also added to the running list)**

- Say which database, by name, every time data is written. "Local" is not the same as "safe to change".
- Isolate test data from demonstration data before the first write, not after.
- Focus cannot land on a field that is switched off. Move it after the form unlocks.

#### Ninth part: stage 3C, book management

George reviewed stage 3B, approved committing it and merging pull request #15 after verification, and asked for stage 3C: adding, editing, and deleting eligible books by Asha's specification and rules. The read-only protection for the 10,000 imported books was to stay. All database-changing tests were to use the isolated test database on port 8001, with no change to the presentation database.

**Carried over** (16:35 to 16:36)

| Item | Result |
|---|---|
| Stage 3B | Committed as `a4dde60` and pushed. |
| Pull request #15 | Contents checked (13 files, documentation and evidence only, no private details), then merged as `c7115fd`. Local `main` brought up to date. All 17 branches on GitHub kept. |

**What was built** (16:36 to 16:37)

| Piece | What it does |
|---|---|
| `getBook`, `addBook`, `updateBook`, `deleteBook` in `src/api/library.js` | `GET`, `POST`, `PATCH`, `DELETE` on `/api/books`, exactly as the specification describes |
| Add book | Title and authors are required, and each is named beside its field. A year that is not a whole number is caught before sending. ISBN and year are optional. An ISBN already in use, an invalid ISBN, or year 0 is refused by the backend, and its message appears beside the field it names. After saving, a message gives the new book's number, with a **"Show this book"** button that searches for it. |
| Edit (books added through the library only) | The backend is asked first what may change (`editable_fields`). A book never lent: every field is open. **A book that has been lent: title, authors, and ISBN are shown but locked, with the reason; only the year can still be corrected.** Only changed fields are sent; an emptied ISBN or year is sent as "remove". |
| Delete (books added through the library only) | The backend is asked first (`deletable`). A book never lent: a red confirmation, focus on Cancel. A book that has been lent: "… cannot be deleted", with the reason (past loans still refer to it), and only "Close". |
| Imported books | Unchanged: "Read-only", no buttons, and the explanation under the list. **The 10,000 imported books remain read-only.** |
| Connection indicator | Checks the book count again immediately after a book is added or deleted (see AI mistake 3). |

**Testing**

| Run | Database | Total | Passed | Failed | Observations | Console errors |
|---|---|---|---|---|---|---|
| Stage 3B (committed), ordinary | presentation, read-only | 266 | 259 | 0 | 7 | 0 |
| **Stage 3C, ordinary** | presentation, read-only | **271** | **264** | **0** | **7** | **0** |
| **Stage 3C, write run** (final) | **isolated test** | **325** | **318** | **0** | **7** | **0** |
| Stage 3C, production build | presentation, read-only | 259 | 252 | 0 | 7 | 0 |

Lint and build pass. **Regression: no check that passed before stage 3C fails now.** Every earlier stage's checks ran again in each run, including the real checkouts, returns, and member changes, in the test database. **The presentation database was compared before and after every run and never changed:** 10,000 books, 7 members, 13 loans, 8 out, 9,992 copies on the shelf. Asha's repository is unchanged (checked: clean).

**What the real book changes covered** (in the test database, through the interface):

- **Adding a book:**
  - stored as a library book numbered from 1,000,000, with one copy, the ISBN cleaned of hyphens, and the year;
  - the indicator's count updates at once;
  - "Show this book" finds it, with Edit and Delete.
- **Three refusals, each beside its field, nothing saved:**
  - an ISBN another book has (409);
  - an invalid ISBN (422);
  - year 0 (422).
- **Editing a book never lent:** a new title and the year -450, shown as "450 BCE".
- **After the book was lent and returned:**
  - the form locks title, authors, and ISBN and says why;
  - the year can still be corrected;
  - the backend refuses a new title (409);
  - Delete explains the book cannot be deleted, and the backend refuses (409).
- **Deleting a book never lent:** red confirmation; the book is gone from the backend (404); focus moves to the message.
- **An imported book:** "Read-only", no buttons, and the backend refuses both edit and delete (409 `imported_book_locked`).

**What the checks without writes covered** (presentation database): the empty form, Enter with a field missing, a year that is not a number, an ISBN in use, a validation message, an unreachable server, "Saving…" with the fields locked, and Cancel, Escape, and the X button.

**Records in the test database from stage 3C** (full list in `presentation-evidence/isolated-test-database.md`): books 1,000,000 and 1,000,002, each lent once and returned, and kept because the library must keep a lent book; books 1,000,001 and 1,000,003, added and deleted; loans 12 to 15, all returned; members 9 and 10, added and removed.

**Decisions and reasoning**

| Decision | Reasoning |
|---|---|
| Edit and Delete ask the backend first | The list does not say what may change; the book's detail does. Showing a field as open when the backend will refuse it would be a trap. |
| Locked fields are shown, not hidden | The reader sees what the book is, and the note says why it cannot change. |
| "Show this book" after adding | A new book sorts by title among 10,000 and would otherwise be hard to find. Changing the search without being asked would be surprising. |
| The year is checked as a whole number before sending | It is the one rule the interface can state plainly. Every other rule (valid ISBN, year 0, the range) is left to the backend, whose message is shown. |
| A book was lent through the backend, not the interface, to give it a history | Checkout through the interface was already tested in stage 3A; this step only needed the history. It is logged with the other records. |
| Stage 3A's write check now uses an imported book | After stage 3C, the highest-numbered available book is a library test book; the stage 3A check should not depend on stage 3C's records. |

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 1 | **A new check's description contained an apostrophe that ended its text early.** The script would not start, so nothing ran and nothing was written. | Reworded without the apostrophe. |
| 2 | **The fix for mistake 1 replaced from the first match of "the connection indicator", which was in a comment far earlier in the file, and so deleted a large block of the test script.** The syntax check caught it at once; nothing ran, nothing was committed. | The script was restored from its committed version, which was first confirmed identical to the saved copy, and the stage 3C changes were applied again. All three runs were repeated on the rebuilt script. *Lesson: an edit by text search must match exactly one place, and must be checked before it is used.* |
| 3 | **After a book was added, the connection indicator still said "10,000 books"** until its next check, up to 30 seconds later. Found in a screenshot, then confirmed against the backend (10,001). | The Books page now asks the indicator to check again after adding or deleting a book. A check confirms it. |

**Not done, on purpose:** nothing committed on the feature branch after `a4dde60`; the presentation database not written to, reset, or stopped; no volume deleted; Asha's repository unchanged; no branch deleted or history rewritten.

**Collaboration.** For Asha: every book rule behaved exactly as `docs/BUSINESS_RULES.md` describes (BR-03 to BR-05), including the ISBN cleaning and "only the year once lent". The ISBN refusal says "This ISBN already belongs to book 1." Like the loan-limit message, the book's title would read better than its number. Both collaborator invitations were still pending at 16:52.

**Lessons from this part (also added to the running list)**

- An edit made by searching text must match exactly one place, and the result must be checked before it is used.
- After a change, update every place that shows the changed number, not only the page that made it.

#### Tenth part: stage 4, final clean-up and comprehensive regression

George reviewed stage 3C, approved committing it and merging pull request #16 after verification, and asked for stage 4. Its parts:

- **Remove:** the sample data, the unused preview pieces, the temporary Dashboard checklist, and the "Frontend preview" label. Keep the purple-and-gold design.
- **Test comprehensively:** the Dashboard, books, members, checkout and return, business rules and validation, connectivity and recovery, errors, desktop and mobile, accessibility, and database integrity.
- **Provide:** final before-and-after screenshots, a final readiness report, a detailed commit, and a documentation pull request.
- **Stop for review** before stage 5 or any merge.

**Carried over** (16:56)

| Item | Result |
|---|---|
| Stage 3C | Committed as `601f95b` and pushed. |
| Pull request #16 | Contents checked (12 files, documentation and evidence only, no private details), then merged as `5db6b06`. All 18 branches on GitHub kept. |

**"Before clean-up" screenshots first** (16:56), of all four pages at 1920 by 940, before anything was removed.

**What was removed** (16:57)

| Removed | Why it existed |
|---|---|
| `src/data/sampleData.js` | The eight sample books, six members, and seven loans of the preview. No page had used it since stage 2. |
| `src/components/PreviewControls.jsx` | The gold "Sample data" notice and the "Sample data / Empty state" switch |
| `src/components/DisabledAction.jsx`, `src/config/backend.js` | Switched-off actions and the "saving not available yet" setting. Every action works now. |
| `src/pages/ComponentPreviewPage.jsx` and its route | The development-only page that showed the loading, error, and confirmation pieces before any page used them. All of them are used on real pages now. |
| The Dashboard's integration checklist and progress bar | Temporary, by George's decision of December 6. Their styles went with them. |
| "Frontend preview / React + Vite" in the sidebar | Replaced by the credit the book data's license asks for: "Book data: goodbooks-10k · Zygmunt Zając, CC BY-SA 4.0", taken from the backend's README. |
| Unused styles | The switch, the gold notice, the preview page |

With the progress card gone, the Dashboard's three section cards sit in one row; all seven cards still fit a 1920 by 940 screen. The purple header band with its gold edge, the purple icon tiles with gold underlines, and the gold-topped cards are unchanged.

**A layout bug found in the final screenshots, and fixed.** On the Members page at 1920 pixels, each card's three actions (Edit, Suspend, Remove), added in stage 3B, were wider than the card, and "Edit" stuck out of its left edge. Cards could be as narrow as 260 pixels; the actions need about 265. No check had caught it, because the page as a whole did not scroll sideways. Cards now have at least 300 pixels (the full width on a narrower phone), and the actions may wrap. **A new check, that nothing sticks out of a member card at six widths from 320 to 1920 pixels, was run against the old layout first, and failed there, at 1920 and at 320 pixels.** It passes now. The wider cards also show the members' email addresses in full at desktop widths.

**New checks**

| Area | Checks |
|---|---|
| Clean-up | The preview page's address shows "Page not found". No page shows any wording from before the integration ("Sample data", "Frontend preview", "not available yet", "Backend not connected", "Not loaded yet"). The checklist and progress bar are gone; the sidebar credits the data. |
| **Database integrity** (reads only, on whichever database the run uses) | Loans: all = out + returned, and out = on loan + due soon + overdue. Copies: every copy not on the shelf is out on a loan. Members: total = active + suspended. The lists and the health check agree with the dashboard. The loans list's tab counts equal the dashboard's. Each member's active loans equal the loans out in that member's name, none over 5. Every loan out is overdue exactly when its due date is before the server's date. |
| Layout | Nothing sticks out of a member card, at six widths |

Retired: the 12 preview-page checks (their pieces are checked where they are really used) and the 5 checks of the progress card.

**Results**

| Run | Database | Total | Passed | Failed | Observations | Console errors |
|---|---|---|---|---|---|---|
| Stage 3C (committed), ordinary | presentation, read-only | 271 | 264 | 0 | 7 | 0 |
| **Stage 4, ordinary** | presentation, read-only | **265** | **258** | **0** | **7** | **0** |
| **Stage 4, production build** | presentation, read-only | **265** | **258** | **0** | **7** | **0** |
| **Stage 4, write run** | isolated test | **319** | **312** | **0** | **7** | **0** |
| **Real outage and recovery** | isolated test | **5** | **5** | **0** | — | — |

Lint and build pass (53 modules). No check that passed before stage 4 fails now. **The production build now gives exactly the same result as the development server,** because there is no longer a development-only page to leave out.

**Coverage, as George listed it:**

| Area | Covered by |
|---|---|
| Dashboard accuracy | The four numbers and their details equal the backend's dashboard; dashes, never invented numbers, on failure; integrity checks |
| Book management | 44 book checks, 19 real book changes in the test database |
| Member management | 27 member checks, 15 real member changes |
| Checkout and return | 31 loan checks, 20 real-transaction checks |
| Business rules and validation | Every rule refused at the backend and shown beside its field: the 5-loan limit, the same book twice, no copy, suspended member, unknown book or member, dates sent by the client, ISBN in use, invalid ISBN, year 0, email in use, invalid email, lent book locked, member with history kept, imported books read-only |
| Backend connectivity and recovery | 11 connection checks (simulated); **a real stop and start of the test backend** (below) |
| Error handling | Unreachable server, 503, 409, 422, and held requests, for every form and confirmation |
| Desktop and mobile | 26 responsive checks at widths from 320 to 1920; 7 table-width checks; screenshots at desktop and phone size |
| Accessibility | 42 checks (headings, names, labels, focus, keyboard, landmarks, reduced motion, high-contrast emulation, form field names) and 40 contrast measurements |
| Database integrity | 7 integrity checks on both databases; the presentation database compared before and after every run |

**A real outage, tested on the test backend only** (17:05). A script stopped the test backend's API container by its exact name (`week6-library-test-api-1`, after confirming it belongs to the test project) and watched the app, served on port 4173 and pointed at port 8001:

- **Before:** "Backend connected", 25 books listed.
- **Stopped** (in 0.6 seconds): the indicator says "Backend unavailable", and the rows already on screen stay. A page opened now shows "Cannot reach the library server…" with "Try again", not a blank page.
- **Started again:** healthy after 1.3 seconds. "Try again" brought the loans back and the indicator returned to "Backend connected", without reloading the page.

5 of 5 checks passed. The presentation backend ran throughout and was not touched. The script and its results are saved in `presentation-evidence/`.

**Records in the test database from stage 4:** loans 16 to 19 (all returned), members 11 and 12 (added and removed), books 1,000,004 and 1,000,006 (lent once and returned, kept), books 1,000,005 and 1,000,007 (added and deleted). **The presentation database was unchanged by every run of this stage:** 10,000 books, 7 members, 13 loans, 8 out, 9,992 copies on the shelf.

**Final screenshots** (`presentation-evidence/screenshots/`):

| Set | Files |
|---|---|
| Sample data, before integration | 50 to 53 |
| Before clean-up (stage 3C) | 110 to 113 |
| **Final** | 120 to 123 at 1920 by 940; 124 to 127 at phone size |
| The real outage and recovery | 130, 131 |

**The final readiness report** is at the top of `SUBMISSION_READINESS.md`. **The README was rewritten** for a reader arriving from Canvas: what the application is, how to start the backend and the frontend, how the frontend uses each of the backend's operations, how to test (including the isolated test database), and the known limitations. The new README describes the integrated application, so its pull request should be merged right after the code reaches `main`, not before.

**Decisions and reasoning**

| Decision | Reasoning |
|---|---|
| The sidebar's label became the data credit, not nothing | The goodbooks-10k license (CC BY-SA 4.0) asks for credit, and the space was designed for a short note. The wording is the backend's own credit. |
| Three section cards in one row | Two columns would leave a gap where the fourth card was. |
| The member card fix gives cards a minimum width, and lets actions wrap | The width fixes the common case; wrapping protects any case not foreseen. |
| The recovery test stops a container by its exact name | Only the test backend can be stopped this way. The script confirms the container's project before acting. |
| The new README goes in the documentation pull request, merged after the code | Code and documents stay in separate pull requests, and `main` should never describe code it does not have. |

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 1 | **The three member actions added in stage 3B did not fit a narrow card.** Every stage 3B check passed; none looked inside a card, and the stage 3B screenshots were taken in a search showing one card. Found in the final screenshots. | Fixed. A check that looks inside every card at six widths was added and shown to fail on the old layout. |
| 2 | **A new check's text-cleaning pattern lost its backslash** inside the code sent to the browser, so it stripped every letter "s" instead of extra spaces. It reported the sidebar credit as "goodbook -10k". The linter had warned about it. | Corrected, and the run repeated. A fix through a shell command had first failed to apply, for the same reason; the line was then edited directly. |
| 3 | **A section marker in the clean-up script was guessed instead of read** ("COMPONENT" for "REUSABLE PIECES"). The script stopped before saving anything. | The marker was read from the file. |

**Not done, on purpose:** nothing merged into `main` (stage 5); the presentation database not written to, reset, or stopped; no volume deleted; Asha's repository unchanged; no branch deleted or history rewritten.

**Collaboration.** Both collaborator invitations were still pending at 17:16. The plan's stage 5 asks Asha to review the integration pull request before it is merged, and to run the frontend on the Mac from the new README.

**Lessons from this part (also added to the running list)**

- Look at the final screenshots as a user would, page by page. They found what no check had been written to find.
- A check written because of a bug must be seen to fail on the bug.

#### Eleventh part: stage 5 begins, the code pull request

George approved stage 5 and set its terms:

- The integrated code goes into a comprehensive code pull request, and Asha's review is requested.
- **Nothing is merged until Asha has reviewed it and George has given final approval.**
- Documentation pull request #17 stays open until the code is in `main`.
- All 19 branches and the whole history are preserved for the academic record.
- The presentation database is not touched.
- A final submission checklist and a message for Asha are prepared.

**Checked first** (17:36)

| Check | Result |
|---|---|
| Stage 4 code | Already committed and pushed as `c319f11`; local and GitHub identical; nothing uncommitted |
| What the code pull request changes | 29 files, code, tests, `.env.example`, and the saved specification only. No documentation. |
| Overlap with `main` | None. Since the branch began at `412a530`, only documentation has been merged into `main`, and none of it touches `src/` or `tests/`. |

**Pull request #18 opened** (17:37): "Integrate the frontend with the library backend (stages 0 to 4)", from `feature/backend-integration` into `main`. GitHub reports it mergeable and clean. Its description covers:

- the integration;
- each page and the backend operations it uses;
- the backend's business rules as the interface shows them, rule by rule;
- before-and-after screenshots of all four pages;
- every test result, the database integrity checks, and the real outage;
- the Mac and Windows comparison;
- accessibility and responsiveness;
- the AI mistakes that mattered most for this code, and lessons;
- outstanding observations and limitations;
- four questions for Asha;
- links to every supporting document.

The before-and-after screenshots are embedded. The "after" images come from the documentation branch of pull request #17, and both sets were confirmed to load.

**Asha's review could not be requested formally.** GitHub answered "Reviews may only be requested from collaborators". Asha has not yet accepted the frontend invitation sent on December 6; GitHub lists Asha's access as read only, as for anyone on a public repository. The pull request names Asha (`@AshaAbdulkadir`), which notifies Asha. **Once Asha accepts the invitation, the formal request can be made.** A message for George to send Asha was prepared.

**Nothing was merged.** Pull request #18 waits for Asha's review and George's final approval; #17 stays open until #18 is merged.

**The final submission checklist** is in `SUBMISSION_READINESS.md`, after the readiness report. It lists every remaining step in order, with its owner: the review, the two merges in order, a fresh-clone test of `main`, the invitations, the Canvas submission, and the presentation.

**Decisions and reasoning**

| Decision | Reasoning |
|---|---|
| The code pull request contains code only | The documentation is in #17, as George's rule requires; #17 is merged right after, so `main` never describes code it does not have |
| Asha is named in the pull request | The formal request is refused until the invitation is accepted; the mention reaches Asha now |
| The pull request asks Asha four questions | It is the first review by a second person in this repository; specific questions get specific answers |
| A merge commit is planned (not "squash") | It keeps all six stage commits in `main`'s history, as George asked for the academic record |

**Collaboration.** The first pull request in this repository to ask for a review by the other partner. Both invitations were still pending at 17:38: George had not accepted Asha's backend invitation, and Asha had not accepted the frontend one, which expires on December 13.

**Lessons from this part (also added to the running list)**

- A review can be requested only from a collaborator. Accept invitations before asking for reviews.

#### Twelfth part: backend access, and physical iPhone testing over Tailscale

While pull request #18 waits for Asha's review, George asked for three things:

- Verify George's access to the backend repository, now that the invitation is accepted.
- Set up secure physical iPhone testing over George's existing Tailscale connection.
- Provide a step-by-step iPhone checklist for the outstanding mobile findings.

The conditions:

- Do not touch George's other Tailscale services (the GC4 Trading Dashboard and the Master Portfolio).
- Do not expose the application publicly.
- Use the isolated test database for any change.
- Merge nothing.

**Backend access** (17:41). George accepted Asha's invitation. Verified on GitHub: George has **write** access to `AshaAbdulkadir/language-of-computation-week6-assignment-backend`, and no invitation is pending for George. The frontend invitation to Asha was still pending, and expires December 13.

**Tailscale, read first, changed only by adding** (17:41 to 17:43)

| Step | Result |
|---|---|
| Read the existing configuration | Two tailnet-only services already published on this computer: port 443 and port 8443, each to a local program. No public exposure (Funnel). Saved to a file before any change. |
| Chose a free port | 8445 on the tailnet; 5180 locally |
| A separate copy of the app's development server | Listens on `127.0.0.1:5180` only (not the computer's network). Accepts only the tailnet host name (another name gets 403). Started with a temporary configuration file **outside the repository**, so no application code changed. |
| API requests from the phone | The app is started with its backend address set to its own Tailscale address. The server passes `/api` to the **isolated test backend on port 8001**. Checked: the phone path reports 10,004 books (the test database), not 10,000 (the presentation database). |
| Tailscale entry added | `tailscale serve --bg --https=8445 http://127.0.0.1:5180`: tailnet only |
| The two existing services | **Compared before and after: unchanged**, and both still answer (200) |
| Public exposure | None: no Funnel configuration exists |

**Tested through the Tailscale address** (17:42):

- **Address:** the page answers over HTTPS in 0.03 seconds, and the API answers through it.
- **iPhone-size check:** a script loaded all four pages at 390 by 844, with touch emulation and an iPhone user agent. Every page showed the test database's data, with no sideways scrolling and no console errors.
- **A change through the phone path:** one test member ("UI Check Phone Path", member 13) was added through the Tailscale address and deleted again. Both happened in the test database; the presentation database never had it.

**Not done by the AI:** the physical test itself, on George's iPhone. The link and the checklist are ready; section 11 of `INTEGRATION_TESTING_CHECKLIST.md` was rewritten for the integrated application, with 20 checks, including checkout, return, members, and books on the phone, and the four findings (B7, B10, A10, B11) and the decision (A9).

**Privacy.** The Tailscale address contains George's computer name and tailnet name. It was given to George directly and is kept out of this public repository; the documents say `<this computer>.<tailnet>.ts.net`.

**Decisions and reasoning**

| Decision | Reasoning |
|---|---|
| Tailscale serve, not opening the development server to the Wi-Fi network | Tailnet only, with HTTPS, and no change to the Windows firewall. The December 4 attempt to open the server to the network had been stopped by a permission check. |
| A new port (8445), and nothing else changed | George's other services stay exactly as they were. Removing the entry (`tailscale serve --https=8445 off`) removes only it. |
| The phone uses the test backend for everything, reads included | One rule is simpler than two, and no tap on the phone can change the presentation data. |
| A configuration file outside the repository | The phone set-up is a testing aid, not part of the application. No code pull request is needed, and pull request #18 is unchanged. |
| Hot reload switched off for the phone copy | Its socket would not reach the phone, and would only add errors. |

**AI mistakes and corrections in this part:** none found.

**Records in the test database:** member 13, "UI Check Phone Path", added and deleted through the Tailscale address.

**Lessons from this part (also added to the running list)**

- Read a shared configuration before adding to it, and compare it afterwards. "Do not touch the other services" is a check, not a hope.

#### Thirteenth part: the first physical iPhone test

George opened the application on a real **iPhone 17 Pro**, in Safari, through Tailscale over a **5G cellular connection**, at about 5:47 to 5:48 PM Central, and reported the results. These are George's observations; the AI recorded them and checked what could be checked from the computer.

**What George verified (visual checks):**

- the backend connection;
- all four pages;
- readable, responsive cards upright;
- the Loans page adapting to landscape;
- the numbers on screen.

**The numbers matched the test backend exactly** when checked at 17:50: 10,004 books, 9,996 copies available, 7 members, 8 loans out, and 19 loans with 11 returned and 2 overdue. They also agree with each other: the 8 copies not on the shelf are the 8 loans out. Every member's email in George's screenshots was readable in full.

**What was not tested, and is not marked as passed:**

- the menu;
- tapping into fields (finding B11);
- tap targets (A10);
- the email Tab stops (A9);
- search and paging;
- checkout and return;
- member and book changes, and form validation;
- closing forms and dialogs;
- scrolling;
- text size, Dark Mode, and Reduce Motion;
- VoiceOver;
- landscape for Dashboard, Books, and Members.

**Two findings from the real phone.** Each was measured in emulation at this phone's size (402 by 874 points), through the same Tailscale address (17:50 to 17:53):

| Finding | On the iPhone | In emulation | Proposed fix (not made) |
|---|---|---|---|
| **B7** (existing): the "Returned" tab is hard to find | Partly hidden upright | **Confirmed:** at 402 points only 6 of the tab's 112 pixels show; 106 pixels of the tab strip are hidden, with no sign that it can be swiped. At 375 points it is fully hidden. The page itself never scrolls sideways. | On narrow screens, put the four tabs on two rows (two by two), so every tab and its count is visible and nothing scrolls sideways at all |
| **B12** (new): the "Actions" heading clipped in landscape | Clipped | **Not reproduced:** at 874 points the table has a 798-pixel frame and needs at least 722; the heading fits. | Let the due-date note ("· 1 day overdue") drop to a second line, so the table needs less width and has room to spare in Safari; George's landscape screenshot would confirm the cause |

**The likely cause of B12.** The table switches to cards only when its frame is narrower than 740 pixels. In landscape, Safari keeps content out of the camera areas, so the page gets less width than in Edge's emulation, and Apple's text is slightly wider. If the table then needs more room than it has, it scrolls inside its frame and the last column, "Actions", is cut off. This explains what George saw, but it is not confirmed: Safari cannot be measured from this computer.

**No code was changed.** Both fixes would change pull request #18 while Asha is reviewing it, so they wait for George's approval.

**Decisions and reasoning**

| Decision | Reasoning |
|---|---|
| Only what George reported is recorded as tested | George asked for that explicitly. A visual check is not an interaction test. |
| The two findings were measured before being written up | B7 was confirmed and given a number; B12 was not reproduced, so it is described as not reproduced, with a likely cause and no claim of certainty. |
| Fixes proposed, not made | Pull request #18 is under review. A change now would need George's approval and a fresh look by Asha. |
| B12 is a new finding, not part of B3 | B3 (tables scrolling inside their frame) was fixed and checked in Edge; this appears only in Safari's landscape view. |

**AI mistakes and corrections in this part:** none found.

**Collaboration.** Asha had not yet reviewed pull request #18 or accepted the frontend invitation (checked 17:41).

**Lessons from this part (also added to the running list)**

- An emulator predicts; a real device decides. B7 was predicted on December 4 and confirmed on a real phone on December 6. B12 was never predicted, and appeared only on the real phone.

#### Fourteenth part: the two iPhone layout fixes

George approved both proposed corrections and asked for these steps:

1. Make the two fixes.
2. Run regression tests at desktop, portrait-phone, and landscape-phone sizes, with writes only in the test database.
3. Commit them to `feature/backend-integration` and update pull request #18.
4. Keep the iPhone link active for physical verification.

Nothing was to be merged.

**What was changed** (17:57 to 17:59)

| Finding | Change | Files |
|---|---|---|
| **B7**, the "Returned" tab hidden upright | Below 560 pixels wide, the four Loans tabs are shown as **two rows of two**. Each tab has the same width and is at least 44 pixels tall. Nothing scrolls, sideways or otherwise. | `src/styles/components.css` |
| **B12**, the "Actions" heading clipped sideways | The "days overdue" note now sits **on its own line under the due date** instead of beside it. The Due column, and so the table, needs less width. A hidden comma makes a screen reader pause between the date and the note. | `src/pages/LoansPage.jsx`, `src/styles/components.css` |

**New checks, each first run against the old layout** (17:59 to 18:00: the code changes set aside with `git stash`, the checks run, the changes restored):

| Check | On the old layout | On the fixed layout |
|---|---|---|
| B7: at 320, 375, 402, 440, and 560 pixels, all four tabs fully visible and nothing scrolling sideways | **Failed:** at 402 pixels "Returned" out of view; at 375 and 320, "Overdue" too; up to 186 pixels of tabs hidden | **Passed** |
| B12: at four phone landscape sizes (874, 844, 932, 812 pixels wide), the Loans table fits its frame with at least 10% room to spare | **Failed:** 9.5% at 874, 6% at 844 | **Passed:** 14.7% at 874 (117 pixels; the table now needs 681, was 722) |

The B7 observation ("is the Returned tab visible without swiping?") is now a check, so the observations went from 7 to 6.

**Regression** (18:00 to 18:07)

| Run | Database | Total | Passed | Failed | Observations | Console errors |
|---|---|---|---|---|---|---|
| Stage 4 (before the fixes) | presentation, read-only | 265 | 258 | 0 | 7 | 0 |
| **Fixed, ordinary** | presentation, read-only | **266** | **260** | **0** | **6** | **0** |
| **Fixed, production build** | presentation, read-only | **266** | **260** | **0** | **6** | **0** |
| **Fixed, write run** | isolated test | **320** | **314** | **0** | **6** | **0** |

No check that passed before fails now. The suite covers desktop widths up to 1920 pixels, phone widths from 320 to 560 upright, and phone sizes sideways. Lint and build pass.

**Through the iPhone link** (18:06), the phone server picked up the fixed code without a restart:

- **Upright:** at 375, 402, and 440 points, all four tabs show in full (160 pixels each at 402), with nothing hidden.
- **Sideways:** at 874 points the table has 117 pixels to spare.
- **Screenshots:** `142` (upright) and `143` (sideways).

All three Tailscale services still answered (200).

**Committed and pushed** as `007b9c0`. Pull request #18 now has seven commits and is still mergeable; its description has a new section on the fixes and the updated results, and a comment tells Asha what changed. Nothing was merged.

**Records in the test database from this part:** loans 20 and 21 (returned), member 14 (added and removed), book 1,000,008 (lent once and returned, kept), book 1,000,009 (added and deleted). **The presentation database was unchanged.**

**What remains for the iPhone:** verifying both fixes on the phone itself (Loans upright and sideways), and every interaction test not yet done. *The fixes are not marked as verified on the device until George has seen them.*

**Decisions and reasoning**

| Decision | Reasoning |
|---|---|
| Two rows of two, not smaller tabs on one row | At 402 points the four tabs need 433 pixels and have 328. Shrinking them by a quarter would make the text and the tap targets too small. |
| 560 pixels as the switch | The tabs need about 433 pixels plus the panel's padding; at 560 and above they fit on one row with room to spare. The layout already changes at 560 for other reasons. |
| The note under the date, not a different switch point for cards | The table stays a table in landscape, which suits a short, wide screen, and gains room without changing anything else. |
| 10% as the required room to spare | The old layout had 9.5% and failed on the real phone. Requiring more than that guards against Safari's narrower view and wider text. |

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 1 | **The new landscape check reused the name `land`**, already used by another check in the same section. The syntax check caught it before anything ran. | Renamed. |

**Lessons from this part (also added to the running list)**

- When a real device finds a problem, write the check that would have found it, and see it fail on the old code before trusting the fix.

#### Fifteenth part: the fixes verified on the iPhone

George retested the corrected Loans page on the **iPhone 17 Pro** at about **6:13 PM Central**, again over a **5G cellular connection** through Tailscale, and reported the results.

**Physical verification on the iPhone 17 Pro (by George):**

| Check | Result |
|---|---|
| B7, upright | **Verified on the device:** all four Loans tabs are fully visible in two rows, with no sideways swiping. |
| B12, sideways | **Verified on the device for the "Actions" column:** it is now fully visible. |
| B12, the overdue date's new layout (the note on its own line) | **Not yet verified on the device.** |
| Connection | Still successful over cellular. |
| Numbers on screen | 10,005 books; 21 loans, 8 checked out, 2 overdue, 13 returned. **They match the test backend exactly** (checked 18:14), and agree with each other: 10,005 − 9,997 copies on the shelf = 8 loans out. |

**Automated browser testing (by the AI, Microsoft Edge emulating the phone's size), for comparison:**

- The B7 and B12 checks failed on the old layout and passed on the fixed one.
- Through the Tailscale address at 18:06, the four tabs were each 160 pixels wide at 402 points, and the table had 117 pixels of room to spare at 874 points.
- Emulation is not Safari. It predicted B7 correctly and missed B12, which is why both fixes needed the real phone.

**Before and after** (all in `presentation-evidence/screenshots/`):

| | Before the fixes | After the fixes |
|---|---|---|
| Physical iPhone, by George | On George's phone, not yet in the repository | On George's phone, not yet in the repository |
| Emulated at the iPhone 17 Pro's size | `140` (upright tabs), `141` (sideways) | `142` (upright tabs), `143` (sideways) |

*George to add the phone's own screenshots if wanted for the presentation; they would sit beside 140 to 143.*

**Nothing changed in the code or the databases in this part.** Both pull requests stay open for Asha's review. The presentation database was confirmed unchanged. Asha had not yet reviewed pull request #18 or accepted the frontend invitation (checked 18:14).

**Lessons from this part (also added to the running list)**

- Say who verified what, and how. "Checked in an emulator" and "seen on the phone" are different kinds of evidence, and both belong in the record, side by side.

#### Sixteenth part: B12 verified on the iPhone; both mobile fixes confirmed

George completed the landscape check on the **iPhone 17 Pro** (Safari, Tailscale over 5G), soon after 6:13 PM Central. With the phone held sideways, overdue loans show their due date with the red "N days overdue" note on the line below, and the "Actions" column is fully visible, with nothing clipped. George marked **B12 as passed through physical device testing.**

**Both mobile findings from the real phone are now fixed and verified on the device:**

| Finding | Found | Fixed | Automated check (Edge, the phone's size) | Verified on the iPhone 17 Pro, by George |
|---|---|---|---|---|
| **B7**, the "Returned" tab hidden upright | Predicted in emulation, December 4; confirmed on the phone, December 6, 5:47 PM | `007b9c0`: four tabs in two rows below 560 pixels | Failed on the old layout, passes on the new | **Passed**, 6:13 PM |
| **B12**, the "Actions" heading clipped sideways | On the phone only, December 6, 5:47 PM; not reproducible in emulation | `007b9c0`: the overdue note on its own line under the date | Failed on the old layout (9.5% room to spare), passes on the new (14.7%) | **Passed**: "Actions" at 6:13 PM, the overdue dates and red notes just after |

From finding to verified fix took about half an hour on a real phone: found at 5:47, fixed and tested by 6:07, verified on the device by about 6:20. A person found the problem, a check that fails on the old code was written for it, the fix was tested, and the same person confirmed it on the same phone.

**What this does not cover.** These were the Loans page's layout checks. The remaining physical tests have **not been performed** and are not marked as passed:

| # | Physical test (not yet performed; not marked as passed) | Finding |
|---|---|---|
| 2 | Landscape view of Dashboard, Books, and Members | |
| 3 | Menu: open, go to a page, reopen and tap outside to close | |
| 4 | Add book, then tap the Title and Year fields: does Safari zoom in? | B11 |
| 6 | Tap a shortened email: does it show in full, then hide? | B10 |
| 7 | Tap the small buttons repeatedly: any missed or wrong taps? | A10 |
| 8 | Each email is an extra Tab stop: helpful or a nuisance? | A9 (a decision) |
| 9 | Search and paging on the phone | |
| 10, 11 | Checkout and return on the phone | |
| 12 | Members on the phone: validation, add, edit, suspend, reactivate, remove | |
| 13 | Books on the phone: validation, add, "Show this book", delete | |
| 14 | Closing forms and dialogs (Cancel, X) | |
| 15 | Scrolling as Safari's address bar hides and returns | |
| 16 to 18 | Text size 150 %, Dark Mode, Reduce Motion | |
| 19 | VoiceOver (optional) | |

**Nothing else changed:** no code, no database (the presentation database was confirmed unchanged), and no Tailscale service other than the iPhone entry on port 8445, which stays active. Both pull requests stay open for Asha's review.

**Lessons from this part (also added to the running list)**

- A fix is finished when the person who found the problem has seen it gone, on the device where it appeared.

#### Seventeenth part: the status email to Asha, the invitation accepted, and presentation preparation

**The status email (reported by George).** On the evening of December 6, George sent Asha a project status email. It covered:

- the collaboration requirements;
- the request to accept the frontend invitation and to review pull request #18;
- the mobile testing results on the iPhone;
- the preparation for the Module 8 presentation.

The email's text is not in this repository; this record is as George reported it.

**The invitation, verified on GitHub** (checked 18:22 Central):

- `AshaAbdulkadir` is a collaborator on the frontend repository with **write** access.
- GitHub's activity record shows Asha added at **18:15**.

That completes R7: George has write access to the backend (from 17:41), and Asha to the frontend.

**Still pending, not marked done:**

- Asha's review of pull request #18. No review was on GitHub at 18:22.
- The formal GitHub review request. It is possible now, but was not sent without George's approval.

**Presentation preparation, while the review is awaited.** George asked for the Module 8 material to be brought up to date.

- **Reviewed:**
  - `MODULE8_PRESENTATION_NOTES.md`.
  - George's draft PowerPoint (*Module 8 Library Application Team Presentation, Draft 2*, 13 slides, kept outside the repository). Read only, not changed. It was written on December 4, before the backend existed, and most of its status statements are now out of date.
- **Written:** `MODULE8_PRESENTATION_PLAN.md`. It contains:
  1. A slide-by-slide list of what to change in the draft deck, and a new iPhone slide.
  2. A one-page summary: what was built, collaboration, AI mistakes and corrections, test results, lessons.
  3. The iPhone story, with the before-and-after screenshots `140` to `143`.
  4. A three-minute live demonstration script, with a before-class routine and what to do when something fails.
  5. A recommended split of the speaking parts between George and Asha.
  6. A backup recording plan. It uses tools that come with Windows (nothing to install), is recorded on the isolated test database, and is kept outside the public repository.
  7. Every test still not performed.
  8. Eight decisions waiting for George (D1 to D8).
  9. A presentation readiness checklist.
- **Facts checked for the plan** (read-only):
  - The backend's documentation page answers at `http://localhost:8000/docs`.
  - The backend refuses checkouts for suspended members (409, `member_not_active`).
  - The presentation database is unchanged: 10,000 books, 7 members, 13 loans, 8 out.
  - The frontend repository has 18 pull requests (16 merged, 2 open) and 19 branches.

**Remaining physical iPhone tests: still not performed, and not counted as passed.**

- landscape view of Dashboard, Books, and Members;
- the menu;
- B11 (zoom on tapping a field);
- B10 (tapping a shortened email);
- A10 (tap targets);
- A9 (a decision);
- search and paging;
- checkout and return;
- member and book forms with validation;
- closing forms and dialogs;
- scrolling;
- text size, Dark Mode, Reduce Motion;
- VoiceOver.

**Also updated:**

- `SUBMISSION_READINESS.md`:
  - R7 met;
  - the email ticked;
  - the review left pending;
  - the test figures after the iPhone fixes added;
  - the presentation section pointed to the plan.
- `MODULE8_PRESENTATION_NOTES.md`: the timeline, and what is still to gather.
- `INTEGRATION_TESTING_CHECKLIST.md`: one out-of-date line now says both fixes were verified on the device.

**Not changed:** the code, the presentation database, both pull requests (still open, not merged), every branch, and every Tailscale service (the iPhone entry on port 8445 stays active).

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 1 | **The previous check of the invitation read GitHub's list of pending invitations, saw only the old expired one, and did not conclude anything.** An empty pending list can mean the invitation was accepted. | The collaborator list and the activity record were checked directly: Asha accepted at 18:15. |

**Lessons from this part (also added to the running list)**

- When a pending item disappears, check whether it was completed before recording it as still pending.

#### Status at the end of this entry

- **Backend:** received, cloned into the sister folder at `473c12f`, running on George's Windows computer through Docker Compose. 223 of 223 tests pass there. Left running.
- **Collaborator invitations:** both accepted on December 6. George on the backend (write, 17:41); `AshaAbdulkadir` on the frontend (write, 18:15, verified on GitHub). Asha's review of pull request #18 is pending; the formal GitHub review request waits for George's approval.
- **Presentation:** `MODULE8_PRESENTATION_PLAN.md` written; George updates the deck; decisions D1 to D8 wait for George.
- **Frontend:** `main` at `5db6b06`. **Pull request #18** (the integration, now `007b9c0`, seven commits including the two iPhone fixes) is open, mergeable, and waiting for Asha's review and George's final approval. Pull request #17 (documentation) stays open until #18 is merged. The iPhone link stays active for George to verify the fixes.
- **Docker and WSL 2:** installed by George on December 6 and verified: Docker 29.10.1, Docker Compose v5.8.1, WSL 3.0.5.
- **Integration:** all stages of `INTEGRATION_PLAN.md` up to and including stage 4 done. Every operation the backend provides is available; the sample data and every temporary piece are gone. Stage 5 (the pull request, Asha's review, the merge, Canvas) waits for George. Test records in the presentation database: member 7 and loans 11 to 13 (stage 3A). Writes go only to the isolated test database on port 8001.
- **Deadlines:** Module 6 on Wednesday, December 9, 11:59 PM. Module 8 on Thursday, December 10, 5:30 PM.

#### Lessons from this session (also added to the running list)

- Record a teammate's results as reported until they have been repeated. It is fair to both sides.
- A question for a person is answered fastest by asking the person.
- After installing a command-line tool, open a new terminal before deciding it failed.
- "Follow the instructions exactly" includes which terminal to type them into.
- A README is tested by someone who did not write it, on a computer the author does not have.
- Read all of a teammate's documents before reporting a problem with them.
- Decide what must exist before deciding what would be good to have.
- When a measurement moves and two things changed, run the old code under the new conditions.
- Search the interface for statements a change has made untrue.
- Take the "before" picture before changing anything.
- When the backend answers a question, let the test ask the backend too.
- Before believing a timing, find out what the timer measured.
- Make the ordinary test run unable to change data.
- A test that writes must find its own records by something unique.
- Real data finds the layout bugs that sample data hides.
- Say which database, by name, every time data is written.
- Isolate test data from demonstration data before the first write.
- Focus cannot land on a field that is switched off.
- An edit made by searching text must match exactly one place.
- After a change, update every place that shows the changed number.
- Look at the final screenshots as a user would.
- A check written because of a bug must be seen to fail on the bug.
- Accept invitations before asking for reviews.
- Read a shared configuration before adding to it, and compare it afterwards.
- An emulator predicts; a real device decides.
- When a real device finds a problem, write the check that would have found it, and see it fail on the old code.
- Say who verified what, and how.
- A fix is finished when the person who found the problem has seen it gone, on the device where it appeared.
- When a pending item disappears, check whether it was completed before recording it as still pending.

---

### December 7, 2026 — Asha's review, the team deck, and the presentation documents

**What George asked for.** Asha delivered three files on the morning of December 7:
- a revised Module 8 deck;
- final notes for sections 2 and 8 of the presentation notes;
- a list of items for George.

George asked for the following:
- make Asha's deck the master, and keep a backup;
- bring the notes into `MODULE8_PRESENTATION_NOTES.md`, keeping George's Windows account;
- address every item on Asha's list;
- update George's slides from the verified records;
- replace the outdated screenshots;
- add a slide "Beyond the Desktop: Physical iPhone Testing";
- separate automated, physical-device, observation, and outstanding results;
- complete George's speaker notes;
- check the deck against the Module 8 requirements;
- render and inspect every slide;
- save a new team-review deck without overwriting Asha's;
- update this journal and the evidence index.

**The files were not where expected.** George said they were in Downloads. They were in George's OneDrive `Documents` folder, saved at 7:26 AM, found by name.

**Verified on GitHub first** (December 7, morning):

| Fact | Result |
|---|---|
| Asha's review of pull request #18 | **Approved**, December 6, 9:25 PM Central. Asha tested `007b9c0` on a Mac in Chrome against a separate test backend on port 8001: lint and build clean; 257 read-only and 311 write checks passed; a real outage recovered. Asha answered all four questions. |
| Asha's review of pull request #17 | **Six comments**, same time: the invitations, the iPhone wording, the Mac results, the macOS write-test command, port 5173, and the conflict line |
| Pull requests #17 and #18 | **Both open, not merged.** #18 mergeable, review decision "approved" |
| Branches | 19 |
| Backend pull requests | #1 and #2 merged December 6 (1:01 and 1:47 AM); **#3 merged December 6, 10:20 PM**, with George's three README additions; backend `main` at `f1e48d0` |
| Backend README | Now has the Windows status line, the new-terminal fix, and the PowerShell warning (read on GitHub) |

**The deck** (George's OneDrive `Documents` folder):
- **Asha's original:** never opened for writing. Its checksum was the same before and after.
- **The backup:** a byte-for-byte copy, `…_BACKUP_2026-12-07.pptx`.
- **How the new deck was built:** a copy was edited through PowerPoint itself, by script, and saved as `03_Module8_Team_Presentation_Team_Review.pptx` (18 slides). *Renamed by George the same morning to `Module 8 - Library Application - Carlson & Abdulkadir.pptx`, the shared master; see the fourth part.*
- **What changed:** slide by slide in `MODULE8_PRESENTATION_PLAN.md`, section 0.
- **The new slide 12** shows:
  - B7 and B12, with emulated before-and-after images, labeled as emulated;
  - the timeline from finding (5:47 PM) to fix (`007b9c0`) to verification on the phone (6:13 PM, and about 6:20 PM);
  - three labeled kinds of evidence: automated, physical device, and not yet performed.

**How the deck was checked:**
- Every slide was rendered to an image with PowerPoint and inspected. There were three rounds of fixes: a closing line that wrapped into the footer, uneven takeaways, and caption weights.
- **Asha's five backend slides render pixel-identical to Asha's file.** The challenges slide differs only in its page number.
- Every line of Asha's speaker notes is in the new deck, word for word.
- No placeholders are left, and there is no tailnet address or email.

**Not available: George's own iPhone screenshots.** They are on the phone, not on this computer. The screenshots saved on the computer that evening are desktop captures, and one shows the private tailnet address, so none was used. The slide uses the emulated images, and says so.

**Asha's items for George (`06_ITEMS_FOR_GEORGE.md`), each addressed:**

| Item | Done |
|---|---|
| Slide 7: the "Redesign in progress" image, and the progress-indicator claim | Replaced by screenshot `120`; the claim removed |
| Slide 8: "prepared for real library data" | Rewritten for the integrated application |
| Slide 11: December 4 results; no mobile content | Final results at `007b9c0`; the new mobile slide 12 |
| Slide 15 (now 16): "64 lessons" | Notes rewritten: more than 90 AI mistakes and 95 lessons, with three current examples |
| Pull request #17 results tables (265 / 258, 319 / 312) | README now shows 266 / 260 and 320 / 314, labeled Windows and Edge, with the stage 4 numbers kept as history; the readiness report has both and Asha's Mac row |
| Slide 1: the draft label | Changed to December 7. **Removing it is a shared decision** (D11). |
| Slide 2: George's column | Adds the contract integration, the iPhone testing, and the Windows verification, as Asha suggested |
| Slide 9: Windows column | Confirmed against this journal (Docker Desktop 4.101.0, one restart, healthy in 32 seconds, the Git Bash point added) |
| Slide 12 (now 13): the official integration; step 04 | George's notes written; step 04 says approved, **not yet merged** |
| Slide 13 (now 14): counts | 16 merged, 2 open, 19 branches, as of December 7. To update after the merge. |
| Slide 14 (now 15): the Windows platform story | George's notes written |
| Slide 16 (now 17): demonstration steps 2 to 4 | George's narration written; the backup plan added |
| R1, the iPhone year keypad | **Not changed.** A code change after Asha's approval needs George's decision (D10). |
| R2, page controls at 320 pixels on the Mac | **Not changed**, for the same reason (D10) |
| Pull request #17: Asha's six documentation comments | All six addressed in this documentation (below) |
| Remove the Tailscale entry after the phone tests | **Not done:** the phone tests are not finished (D12) |

**Asha's six comments on pull request #17, addressed:**
1. **Invitations accepted:** README requirements table, and in the readiness report, R7 in both tables, the risk row, and the checklist items.
2. **iPhone wording:** the README's "Known limitations" now says the visual checks were done on an iPhone 17 Pro and the interaction tests are still to do.
3. **Mac results:** the README and the readiness report now say their tables are from Windows and Edge, and give Asha's Mac result and its three failures.
4. **The macOS write-test command:** added to the README.
5. **Port 5173:** a one-line note added to the README.
6. **The conflict line in the presentation notes:** now says that no conflict occurred.

**Presentation notes.** Asha's final sections 2 and 8 are in `MODULE8_PRESENTATION_NOTES.md`, as Asha wrote them, after George's verification records, which are kept unchanged.
- The Mac cells of the Windows-versus-Mac tables are filled in from Asha's account.
- The three README items are ticked, verified on GitHub.

**Checked against the Module 8 requirements** (from the professor's list in the notes):

| Requirement | Where in the deck |
|---|---|
| A short demonstration of the frontend against the backend on localhost | Slide 17, with the script in the plan. **Not yet rehearsed; the backup recording is not yet made.** |
| Who did what, and how the separation helped | Slides 2, 3, 4 to 6, 7, 8, 13 |
| Getting the backend running on each computer: Mac versus Windows, Docker, README gaps | Slide 9; slide 10 |
| GitHub collaboration, branches, pull requests, conflicts | Slide 14 |
| Every team member takes part | Each slide's presenter label; the notes give both voices |

**Not changed:**
- the application code;
- both pull requests (open, not merged);
- every branch;
- the presentation and test databases;
- the Tailscale services;
- George's Trading Dashboard and Master Portfolio;
- Asha's repository and Asha's deck.

**AI mistakes and corrections in this entry**

| # | Mistake | Correction |
|---|---|---|
| 1 | **A script set the captions' bold off and reported success, but the captions stayed bold.** Found only by looking at the rendered slide. | The captions were rebuilt from a text box that was already regular weight, then rendered again. |
| 2 | **A PowerShell variable for the scratch folder, `$S`, was overwritten by a slide variable, `$s`.** PowerShell does not tell the two apart. The render step failed with a confusing error after the save. | Different names; the step was run again. |
| 3 | **The first text comparison said four of Asha's slides had changed.** The real cause: PowerPoint re-saves the file differently, and the simple text reader missed some text in Asha's original. | The slides were compared as rendered images instead: pixel-identical. |

**Lessons from this entry (also added to the running list)**

- Look at the rendered result. A setting that reports success may not change what is shown.

#### Second part: George's decisions, the demonstration database, and the documentation commit

**George's decisions (December 7):**
1. Commit and push the documentation to pull request #17.
2. **Approved: a separate demonstration database** on port 8002, with fresh loan dates; keep every existing database.
3. **Asha's review items R1 and R2:** document them as known, non-blocking findings for future improvement; no code change.
4. Keep every branch.
5. Do not merge either pull request until George's final authorization.

**The demonstration database** (Docker project `week6-library-demo`, port 8002):
- Created from the backend folder exactly as Asha suggested, from the local clone at `473c12f`.
- Backend `main` has since moved to `f1e48d0`, but pull request #3 changed only documentation: `README.md` and three files in `docs/`, checked on GitHub.
- The build used cached layers. Healthy **10 seconds** after the start.
- Contents: 10,000 books; 6 members; 10 loans dated from December 7 (4 on loan, 2 due soon, 2 overdue, 2 returned); no test records.
- The frontend's origin on port 5173 is allowed.
- **Checked before and after:**
  - The presentation database (port 8000) still has 10,000 books, 7 members and 13 loans.
  - The test database (port 8001) still has 10,005 books, 7 members and 21 loans.
  - Both are unchanged.
- The backend clone has no changes.
- Recorded in `presentation-evidence/isolated-test-database.md`; the demonstration steps in `MODULE8_PRESENTATION_PLAN.md`, section 4, now use port 8002.

**R1 and R2 recorded as B13 and B14.** Asha's names clash with requirements R1 and R2 in the readiness report, so the two findings are numbered B13 and B14 in `INTEGRATION_TESTING_CHECKLIST.md`, section 8, with Asha's names beside them.
- Marked as known and non-blocking, for future improvement, in the README, the readiness report, and the plan.
- **Pull request #18 is unchanged**, exactly as Asha approved it.

**Asha's six comments on pull request #17, verified one by one** in the committed text:

| # | Asha's comment | Where it is addressed | Verified |
|---|---|---|---|
| 1 | Invitations accepted both ways | README requirements table ("accepted both ways on December 6"). Readiness report: R7 in both tables, the risk row, and both "Asha accepts" checklist items | Yes |
| 2 | "Not yet seen on a real phone" out of date | README "Known limitations": visual checks done on an iPhone 17 Pro; interaction tests still to do | Yes |
| 3 | Results are from Windows and Edge; the Mac differs | README and readiness report: the tables are labeled Windows and Edge, and Asha's Mac result with its three failures is given | Yes |
| 4 | The macOS write-test command | README: `API_PORT=8001 docker compose -p week6-library-test up --build -d` | Yes |
| 5 | Port 5173 must be free | README: a note on what happens on 5174, and `--strictPort` | Yes |
| 6 | The conflict line in the presentation notes | `MODULE8_PRESENTATION_NOTES.md`: "No merge conflict occurred in either repository" | Yes |

**Pull request status** (GitHub, December 7):

| | Pull request #18 (code) | Pull request #17 (documentation) |
|---|---|---|
| State | Open | Open |
| Review | **Approved by Asha**, December 6, 9:25 PM, on `007b9c0`, the current head | Asha commented (six points, all addressed); no formal approval |
| Mergeable | Yes, clean | Yes, clean before this commit (checked again after it) |
| Merged | **No.** Waits for George's final authorization | **No.** Merges right after #18 |

`main` is still `5db6b06`. 19 branches, none deleted. No branch protection and no automated checks on the repository.

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 1 | **"docker is not recognized" again,** in a session whose terminals were set up before Docker was installed: the same cause as on December 6. | The command list was reloaded from Windows' settings, and the commands ran. |
| 2 | **The first draft kept Asha's names R1 and R2,** which are also the names of two assignment requirements in the same readiness report. | Renumbered B13 and B14, with Asha's names alongside. |

**Lessons from this part (also added to the running list)**

- Before giving a new item a name, check the name is not already used in the same document.

#### Third part: the merge, and the final verification from a fresh clone

**George's final authorization** (December 7):
- merge pull request #18, then #17, with merge commits;
- keep every branch;
- test `main` from a fresh clone;
- check all four pages;
- explain the demonstration database's 10,000 books;
- update the records;
- no database changed without approval.

**Before merging:**
- **#18:** Asha's approval was on `007b9c0`, which was still its head; its last commit was 00:07 UTC, and the approval came at 03:25 UTC.
- **#17:** Asha's six comments were checked one by one in `3393733`, which was still its head.
- **Approval rules:** the repository has no branch protection and no rulesets, so GitHub required no further approval. If it had, the work would have stopped there.
- **Branches:** the 19 branch names were saved for comparison.

**Merged:**
- #18 at 8:20:28 AM Central, merge commit `ec98048`;
- #17 at 8:20:46 AM, merge commit `7bdf0d2`.
- Both merges were tied to the reviewed head commits (`--match-head-commit`), so nothing newer could slip in.
- **`main` is `7bdf0d2`** (parents `ec98048` and `3393733`).
- No pull request is open. **19 branches, the same names as before.**

**Fresh clone** of `main`, in a separate folder outside the project:
- `npm ci`: 28 packages in about a second;
- `npm run lint`: passes;
- `npm run build`: 53 modules (JavaScript 305 kB, 95 kB compressed).

Then four interface runs, one after another, each against its own server:

| Run (fresh clone of `main` at `7bdf0d2`, Windows 11, Microsoft Edge 158) | Backend | Results | Passed | Failed | Observations | Console errors |
|---|---|---|---|---|---|---|
| 1. Development server, read-only | Presentation database, port 8000 | 266 | 260 | 0 | 6 | 0 |
| 2. Production build (`npm run preview`), read-only | Presentation database, port 8000 | 266 | 260 | 0 | 6 | 0 |
| 3. With real changes (`--write`) | Test database, port 8001 | 320 | 314 | 0 | 6 | 0 |
| 4. Development build, read-only | **Demonstration database, port 8002** | 266 | 260 | 0 | 6 | 0 |

**Every run:**
- loaded Dashboard, Books, Members, and Loans directly by address, each with its own heading;
- showed "Backend connected", with that backend's own book count.

**Test records made by run 3, in the test database only:**
- loan 22 (checked out and returned);
- member 15 (added, edited, suspended, reactivated, removed);
- book 1,000,010 (added, given loan 23, kept);
- book 1,000,011 (added and deleted).

**Databases:**
- **Presentation (8000):** unchanged, before and after (10,000 books, 7 members, 13 loans).
- **Demonstration (8002):** unchanged; its loans and members gave the same fingerprint before and after run 4.
- **No database was reset, deleted, or recreated.**

**Why 10,000 and not 10,004.** George asked why the new demonstration database shows 10,000 books when the iPhone had shown 10,004. Answered read-only, by listing each database's highest book numbers:
- **The 10,004 on the iPhone was the test database,** because the phone was deliberately pointed at it.
  - On December 6 it held the 10,000 imported books plus four "UI Check" books from the stage 3C and stage 4 write tests, numbered 1,000,000 to 1,000,006.
  - Every second number was added and then deleted by the delete test.
  - A fifth was added that evening (10,005), and a sixth today (10,006).
- **The presentation and demonstration databases** each hold exactly the 10,000 imported Goodbooks-10k books, numbered 1 to 10,000, and nothing added. 10,000 is correct.

**The Canvas links** (both public; anonymous requests answered on December 7):

```
https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend
https://github.com/AshaAbdulkadir/language-of-computation-week6-assignment-backend
```

**Not repeated today, and not counted as passed today:**
- the real outage check (5 of 5 on December 6);
- the backend's own tests (223 of 223 on December 6);
- a run on a Mac;
- the physical iPhone interaction tests.

**Tidying:**
- Stopping each background server left its Vite process running. This was found by checking the ports, and each leftover was stopped by its command line; it is the gotcha already noted.
- The old development server from December 6 was stopped the same way.
- The iPhone server (port 5180) and its Tailscale entry were left as they were.

**The deck is preserved as it was.** Slides 13 and 14 still say "not yet merged" and "16 merged (2 open)". Their speaker notes say to update them on the day; that update is George's to approve.

**AI mistakes and corrections in this part:** none found.

**Lessons from this part (also added to the running list)**

- A number on a screen means little without the database it came from. Say which one, every time.

#### Fourth part: the official presentation file, and the final documentation merge

**The official presentation file.**
- George renamed the team-review deck to `Module 8 - Library Application - Carlson & Abdulkadir.pptx`, the team's shared, collaborative master in OneDrive.
- **George's instruction:** it is not renamed, overwritten, modified, or copied.
- Every current reference in the documentation now uses this name:
  - the presentation notes;
  - the plan, including its upload checklist;
  - the evidence index;
  - the readiness report's upload item;
  - this journal's status.
- Two places are left as history: the sentence above that tells how the deck was first saved, and the plan's record of Asha's original files.

**A copy made before the instruction.**
- When the old file name disappeared on December 7, the AI saved a copy of the deck as built, `03_Module8_Team_Presentation_Team_Review_AS_BUILT_2026-12-07.pptx`, so that the 18-slide version could not be lost.
- That was before George said not to create copies.
- The copy is not the master, and nothing refers to it. **Whether to delete it is George's decision;** it has not been deleted.

**Pull request #19** (this record of the merge and the final verification):
- George authorized merging it once checked: mergeable, and with no unintended changes.
- Checked before merging: documentation, presentation-notes, and test-result files only, with no application code.
- Merged with a merge commit, keeping its branch: **20 branches** in all, none deleted, and no history rewritten.

**Ready for Canvas** (checked December 7):
- **Frontend:** public; `main` holds the merged application and its documentation.
- **Backend:** public; `main` is `f1e48d0`, with the README for Windows and Mac.
- Both answer without signing in.

**AI mistakes and corrections in this part**

| # | Mistake | Correction |
|---|---|---|
| 1 | **The AI saved an extra copy of the deck** when the original file name disappeared, instead of first asking George what had happened. George had renamed the file and had it open. | Recorded here. No copy is made from now on, and the copy's fate is left to George. |

**Lessons from this part (also added to the running list)**

- When a file disappears, ask what happened before acting to protect it. The person may have just moved it.

**Status at the end of this entry**

- **Pull request #18:** **merged** December 7, 8:20 AM (`ec98048`), with Asha's approval and George's final authorization.
- **Pull request #17:** **merged** right after (`7bdf0d2`). `main` is `7bdf0d2`; 19 branches kept.
- **Final verification:** a fresh clone of `main` passes lint, build, and four interface runs with 0 failed.
- **Module 6 blocker remaining:** only the Canvas submission, by each partner, by December 9, 11:59 PM.
- **Presentation:** `Module 8 - Library Application - Carlson & Abdulkadir.pptx` (18 slides), the team's shared master in George's OneDrive. George and Asha edit it in PowerPoint.
- **Pull request #19:** the final documentation record; merged with George's authorization after the final check. 20 branches.
- **Databases:**
  - presentation, port 8000: unchanged;
  - test, port 8001: unchanged;
  - **demonstration, port 8002: new, December 7.**
- **Known findings for future improvement:** B13, B14 (non-blocking).
- **Remaining iPhone tests:** not performed (`INTEGRATION_TESTING_CHECKLIST.md`, section 11).
- **Decisions still open for George:** D2, D3, D4, D6, D7, D8, D9, D11, D12 (`MODULE8_PRESENTATION_PLAN.md`, section 8).

---

## Lessons learned

1. **Get the real requirements before planning.** The first plan was built on a guess about the assignment and had to be corrected.
2. **Build against the real contract.** Waiting for `openapi.json` costs time now, but invented endpoints would have been rewritten later.
3. **Do the work that has no dependencies first.** Connecting to the backend has to wait for the backend. The layout, design, and documentation did not, so they were done first.
4. **An AI assistant's checks do not replace a person looking at the screen.** The scroll-arrow bug was only visible in George's real browser.
5. **Check that a step succeeded before running the next one.** A failed commit followed by an automatic push could have published the wrong thing.
6. **On Windows PowerShell, put commit messages and pull request descriptions in a file.** Quotation marks on the command line get mangled.
7. **Confirm a bug is real before fixing it.** The "cut off" phone layout was a testing-tool quirk.
8. **Passing lint and build does not mean the interface is tested.** Several screen states have still never been looked at.
9. **Label placeholder work clearly.** The sample-data notices and the "Backend not connected" label mean nobody can mistake the preview for a working application.
10. **Small reviewed steps work.** Plan, setup, design, polish, and pull request were each reviewed before the next began, and no step had to be undone.
11. **Review AI-written documentation as carefully as AI-written code.** The first draft of this log contained an overstatement and wording that was unfair to a teammate. *(Added November 30.)*
12. **Anything in a public repository is published.** Check documents for private details and for how they describe other people before committing them. *(Added November 30.)*
13. **When a test fails, check the test before suspecting the application.** Four false failures came from a check that had received no data. *(Added November 30.)*
14. **A pull request is a live view of a branch.** Anything pushed to the branch changes the pull request, so "leave it unchanged" means "do not push to it". *(Added November 30.)*
15. **Restart long-running tools after switching branches.** The development server had been running across four branch switches. *(Added November 30.)*
16. **Loading a page is not the same as testing it.** Clicking, typing, and tabbing through the interface found two High findings that screenshots and builds had missed for a week. *(Added November 30.)*
17. **Every fix needs a test of what it might break.** The fix for sideways scrolling created the hidden-form bug. *(Added November 30.)*
18. **Say what was measured.** "No sideways scrolling on desktop" was true at 1280px and false at 1024px. *(Added November 30.)*
19. **A tool reporting a failure is not always a failure.** Stopping a server on purpose produced a "failed" notice. Read what failed before reacting. *(Added November 30.)*
20. **Accessibility has to be tested on purpose.** None of the accessibility findings were visible in a screenshot. *(Added November 30.)*
21. **Make sure the browser is running the code you just wrote.** A stale development server produced a test failure in code that was correct. *(Added November 30.)*
22. **A failing test has three suspects: the code, the test, and the environment.** Check all three before changing any of them. *(Added November 30.)*
23. **Shared components pay off.** One fix to the shared form component fixed three pages. *(Added November 30.)*
24. **Keep a baseline.** A before-and-after comparison turns "nothing else broke" into a measured statement. *(Added November 30.)*
25. **Remove debugging code as soon as it has done its job, and check that it is gone.** *(Added November 30.)*
26. **Pushing a branch publishes every unpushed commit on it.** Check the list before pushing, not only the newest commits. *(Added November 30.)*
27. **When code and documentation changes share a working folder, stage files by name.** *(Added November 30.)*
28. **Update a pull request's description when its contents change.** A description that was accurate a week ago can be wrong today. *(Added November 30.)*
29. **Do not assume a person's pronouns.** In documentation, use names or team roles. *(Added November 30.)*
30. **Report every category in a result, not only the good-looking totals.** "0 failed" hid 21 records of open problems. *(Added November 30.)*
31. **An approval with a condition is not an approval until the condition is met.** *(Added November 30.)*
32. **Fix the cause, not each symptom.** Two findings came from one mistake: sizing by the window when the space that mattered was smaller. *(Added November 30.)*
33. **Commit before changing branches.** It is the safest backup Git offers. *(Added November 30.)*
34. **When a fix passes on the first try, check that the test could have failed.** *(Added November 30.)*
35. **See a new test fail before fixing what it tests.** It proves the test can catch the problem. *(Added November 30.)*
36. **Sort results by who can judge them:** a script, the backend, a device, or a person. *(Added November 30.)*
37. **A measurement is not a test until there is an agreed right answer.** *(Added November 30.)*
38. **Test what the user gets, not how the page happens to be built.** A check tied to one heading tag had to be rewritten when the tag changed. *(Added November 30.)*
39. **Check a recommendation before making it.** "Convert all 21 observations" turned out to be possible for only 9. *(Added November 30.)*
40. **Writing a lesson down does not mean it will be applied.** Lesson 6 was broken again a week after it was written. *(Added November 30.)*
41. **Larger is not the same as better use of space.** Measure the empty space, not only the size. *(Added November 30.)*
42. **When confirming that new code is being served, look for the most recent change, not the first one.** *(Added November 30.)*
43. **A record written before an action is out of date the moment the action happens.** Say so, and correct it at the next update. *(Added November 30.)*
44. **After a stale-server incident, assume the reviewer may have seen the stale version.** Say so, and ask for a refresh. *(Added November 30.)*
45. **When two requests conflict, say which one wins and why.** Do not quietly pick one. *(Added November 30.)*
46. **Measure against the real limit.** A 1080px monitor gives a web page about 940px. *(Added November 30.)*
47. **An estimate is a plan. Only a measurement is a result.** *(Added November 30.)*
48. **Check the tools a plan depends on when the plan is written, not when they are needed.** "Start it with Docker" sat in the plan for four days on a computer without Docker. *(Added December 4.)*
49. **A measurement can change when the code has not.** Record the environment, including the browser version, with every result. *(Added December 4.)*
50. **Emulation predicts. It does not confirm.** Label which results came from a real device and which did not. *(Added December 4.)*
51. **When a check cannot tell, report "cannot tell".** A doubtful result reported as a pass or a failure is worse than no result. *(Added December 4.)*
52. **Keep what is required apart from what is assumed.** Without the official brief, only five requirements could be confirmed. *(Added December 4.)*
53. **Know what a reading means before reporting it or passing over it.** "False" for virtualization meant "already in use by Windows". *(Added December 4.)*
54. **Read the condition in an instruction.** "If I have approved" is a question to ask, not a permission. *(Added December 4.)*
55. **A check that works out its expected answer from the page outlives the data it was written against.** *(Added December 4.)*
56. **Build ahead only what does not depend on the unknown.** The shape of a loading indicator does not depend on the API; its wording does. *(Added December 4.)*
57. **Know how the platform behaves before testing against it.** A browser's own dialog lets the Tab key reach the toolbar; that is correct, and the first check called it a failure. *(Added December 4.)*
58. **A description of someone's computer is also a personal detail.** Leave it out of public documents unless it is needed. *(Added December 4.)*
59. **Write the status tables last.** A table that describes the present goes stale faster than a dated entry. *(Added December 4.)*
60. **Check what a deliverable looks like from the outside.** Collaborators, visibility, and a repository's name are each one command away; an invitation expired unnoticed for want of that command. *(Added December 4.)*
61. **A dataset's size is a requirement too.** Eight sample records hid a question that ten thousand make unavoidable. *(Added December 4.)*
62. **Ask whether what was provided is the whole thing before treating it as a summary.** *(Added December 4.)*
63. **Compare what is about to be merged with what was tested.** A hash settles it. *(Added December 4.)*
64. **When two results disagree, read the raw answer before reporting either.** *(Added December 4.)*
65. **After correcting a fact, search the whole document for the same fact.** A miscount fixed in one section of the presentation notes survived in another. *(Added December 5.)*
66. **When two records name a person's account differently, ask the person.** The invitation went to one account and the log named another. *(Added December 5.)*
67. **Record a teammate's results as reported until they have been repeated.** It is fair to both sides, and it tells the audience who ran what, and where. *(Added December 6.)*
68. **A question for a person is answered fastest by asking the person.** Thirteen days of a wrong invitation ended with one question to Asha. *(Added December 6.)*
69. **After installing a command-line tool, open a new terminal before deciding it failed.** A terminal reads the list of command folders once, when it opens. Docker was installed correctly and still "not recognized", twice, in two windows that had been open before the installation. *(Added December 6.)*
70. **"Follow the instructions exactly" includes which terminal to type them into.** The backend README said PowerShell. The same command typed into Git Bash failed, because Git Bash rewrites folder names. *(Added December 6.)*
71. **A README is tested by someone who did not write it, on a computer the author does not have.** Asha's had never been run on Windows. It worked the first time, and the test still found three things worth adding. *(Added December 6.)*
72. **Read all of a teammate's documents before reporting a problem with them.** A "question for Asha" about 23 columns and 22 fields was answered in a document of Asha's that had not yet been read. *(Added December 6.)*
73. **Decide what must exist before deciding what would be good to have, and commit the first before starting the second.** The integration plan has a "submittable" milestone before any operation that changes data. *(Added December 6.)*
74. **When a measurement moves and two things changed, run the old code under the new conditions.** On December 6 the code and the browser both changed; the unchanged code in the new browser showed the browser was the cause. *(Added December 6.)*
75. **Search the interface for statements a change has made untrue.** Connecting the indicator made "the backend is not connected" false in three other places. *(Added December 6.)*
76. **Take the "before" picture before changing anything.** The before-and-after pair for the presentation was taken first on December 6; afterwards it could not have been. *(Added December 6.)*
77. **When the backend answers a question, let the test ask the backend too.** A check that works out the answer itself can be wrong in the same way as the page. *(Added December 6.)*
78. **Before believing a timing, find out what the timer measured.** 220 milliseconds per request was `curl` waiting on IPv6; the browser took 5 to 34. *(Added December 6.)*
79. **Make the ordinary test run unable to change data. Make writing a separate, deliberate choice.** The interface check answers write requests inside the test browser unless `--write` is given, and then writes only to a backend on this computer. *(Added December 6.)*
80. **A test that writes must find its own records by something unique, not by a name that can repeat.** Finding "the new loan" by book title picked an older loan and left a new one out. *(Added December 6.)*
81. **Real data finds the layout bugs that sample data hides.** A long test email widened the page at 320 pixels through an invisible tooltip. *(Added December 6.)*
82. **Say which database, by name, every time data is written. "Local" is not the same as "safe to change".** Stage 3A's writes were "local" and also in the presentation data. *(Added December 6.)*
83. **Isolate test data from demonstration data before the first write, not after.** A second copy of the backend under its own project name took 9 seconds. *(Added December 6.)*
84. **Focus cannot land on a field that is switched off. Move it after the form unlocks.** *(Added December 6.)*
85. **An edit made by searching text must match exactly one place, and the result must be checked before it is used.** A replacement that matched a comment deleted a block of the test script; the syntax check caught it before anything ran. *(Added December 6.)*
86. **After a change, update every place that shows the changed number, not only the page that made it.** The indicator said 10,000 books after the 10,001st was added. *(Added December 6.)*
87. **Look at the final screenshots as a user would, page by page.** They found member actions sticking out of their cards, which no check had been written to find. *(Added December 6.)*
88. **A check written because of a bug must be seen to fail on the bug.** The new card check was run against the old layout first, and failed there. *(Added December 6.)*
89. **A review can be requested only from a collaborator. Accept invitations before asking for reviews.** GitHub refused to request Asha's review of pull request #18 because the frontend invitation was still pending. *(Added December 6.)*
90. **Read a shared configuration before adding to it, and compare it afterwards.** The Tailscale entries for George's other services were saved before the iPhone entry was added, and checked unchanged after. *(Added December 6.)*
91. **An emulator predicts; a real device decides.** B7 was predicted in emulation and confirmed on an iPhone 17 Pro; B12 appeared only on the real phone and could not be reproduced in emulation. *(Added December 6.)*
92. **When a real device finds a problem, write the check that would have found it, and see it fail on the old code before trusting the fix.** Both iPhone findings now have checks that failed on the old layout and pass on the new. *(Added December 6.)*
93. **Say who verified what, and how.** The B7 fix was checked in emulation and then seen on the iPhone; the B12 overdue-date layout was checked only in emulation so far. The record keeps the two apart. *(Added December 6.)*
94. **A fix is finished when the person who found the problem has seen it gone, on the device where it appeared.** B12 could not be reproduced in emulation; only the iPhone could confirm the fix. *(Added December 6.)*
95. **When a pending item disappears, check whether it was completed before recording it as still pending.** Asha's invitation vanished from the pending list because it had been accepted. *(Added December 6.)*
96. **Look at the rendered result. A setting that reports success may not change what is shown.** Caption text stayed bold after a script turned bold off; only the rendered slide showed it. *(Added December 7.)*
97. **Before giving a new item a name, check the name is not already used in the same document.** Asha's R1 and R2 were also two requirement numbers. *(Added December 7.)*
98. **A number on a screen means little without the database it came from.** The iPhone's 10,004 books were the test database's; the demonstration database's 10,000 are correct. *(Added December 7.)*
99. **When a file disappears, ask what happened before acting to protect it.** The deck had been renamed by George, not lost. *(Added December 7.)*

---

## Template for new entries

Copy this block, fill it in at the end of each development session, and place it above "Lessons learned". Then update "Current status" and the Git record at the top.

```markdown
### Month Day, Year — Short title

**Who:**
**Outcome:**

#### Activities

#### Wins and trophies

#### Challenges, errors, and how they were resolved

| # | What went wrong | Cause | Resolution |
|---|---|---|---|

#### Approaches that worked / did not work

#### Technical decisions and reasoning

#### Testing and verification
**Passed:**
**Not verified:**

#### How AI tools were used

#### AI mistakes and corrections

#### Collaboration between George and Asha

#### Commits, branches, and pull requests

#### Lessons learned (also add to the running list)
```
