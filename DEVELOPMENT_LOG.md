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

**Where things are**

| | State at the checkpoint |
|---|---|
| Interface | Dashboard, Books, Members, and Loans pages, complete on sample data |
| Findings from the November 30 test | 12 of 20 fixed. The 8 open ones each wait on the backend, a real device, or a decision. |
| Test baseline | **205 results: 189 passed, 0 failed, 16 observations** |
| Observations still to verify | 9 need the backend, 6 need a real device, 1 needs human judgment |
| Lint and build | Both pass |
| Backend connection | None. No API code, no endpoints, no mock backend. |
| Code | Pull request #1, open, not merged, head commit `ad08969` |
| Documentation | On `main` through pull requests #2, #3, and #4. This checkpoint record is in pull request #5. |
| Uncommitted or unpushed work | None |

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

## Current status (as of November 30, 2026)

**Blocker:** The frontend is waiting on Asha's backend repository. It is expected after Thanksgiving break. Until the backend exists and runs, the frontend cannot be connected to real data, because the team's rule is to build only against the backend's real API specification (`openapi.json`).

**Where the work stands:**

| Item | State |
|---|---|
| React + Vite project setup | Done, merged on `main` |
| Interface for Dashboard, Books, Members, Loans | Done, with twelve fixes, in open pull request #1, not merged |
| Development log (this file) | On `main` through pull requests #2, #3, and #4. The seventh and eighth parts of the November 30 entry, and the stopping-point summary, are in open pull request #5. |
| Backend repository | Not yet received |
| Connection to the real API | Not started (blocked) |
| Automated tests | None written |
| Interactive interface test | In pull request #1 as `npm run test:ui`. Latest run, November 30: 205 results, 189 passed, 0 failed, 16 observations. Of 20 findings, 12 are fixed and 8 are open. |
| Integration testing checklist | On `main` (`INTEGRATION_TESTING_CHECKLIST.md`). Third-round updates and the resume order are in open pull request #5. |

The interface files named in this log (everything under `src/components/`, `src/pages/`, `src/styles/`, `src/config/`, and `src/data/`) are on the `feature/library-ui-layout` branch until pull request #1 is merged.

**Outstanding tasks:**

- [ ] Receive the backend repository link from Asha. *(blocker)*
- [ ] Review and merge pull request #1 (interface). It has had no reviews or comments since it was opened on November 23.
- [x] Review and merge pull request #2 (this log). *Merged November 30.*
- [x] Push the local merge commit `0248d15` on `feature/library-ui-layout`. *Pushed November 30 with George's approval.*
- [x] Commit the log updates written after pull request #2 was merged. *Committed November 30 in pull request #3.*
- [x] Review and merge pull request #3 (log updates and integration checklist). *Corrected after review and merged November 30.*
- [x] Review and merge pull request #4 (second-round log entry and checklist updates). *Merged November 30 after a clean review.*
- [x] Review the third round (A6, A7, A8, B9) and the converted test script, then commit them to pull request #1. *Approved by George, committed, and pushed November 30.*
- [x] Commit the seventh part of the November 30 log entry and the checklist updates in a separate documentation pull request. *Done November 30: pull request #5.*
- [ ] Review and merge pull request #5 (checkpoint record, stopping-point summary, and resume order).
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

The commit that adds the seventh and eighth parts of the November 30 entry is on the `docs/frontend-checkpoint` branch. A file cannot record its own commit ID, so see pull request #5 for it.

Of the 1,646 lines in the first commit, 1,411 are `package-lock.json`, which npm generates.

### Branches

| Branch | Points to | Notes |
|---|---|---|
| `main` | `0201737` | Project setup, this log, and the integration checklist |
| `feature/library-ui-layout` | `ad08969` | All interface work, twelve fixes, and the test script. Up to date with `main` as of `0201737`. |
| `docs/development-log` | `a4b63f3` | Merged into `main`. The branch still exists on GitHub. |
| `docs/testing-checklist-and-log` | `a70d678` | Merged into `main`. The branch still exists on GitHub. |
| `docs/round-two-fixes-log` | `de9586a` | Merged into `main`. The branch still exists on GitHub. |
| `docs/frontend-checkpoint` | *(see pull request #5)* | The seventh and eighth parts of the November 30 entry, the stopping-point summary, and the resume order. Created from `main`. |

### Pull requests

| PR | Title | Opened | State |
|---|---|---|---|
| [#1](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/1) | Add library UI layout: Dashboard, Books, Members, and Loans pages | Nov 23, 2026 | Open. Not merged. No reviews or comments. Updated three times on Nov 30 with twelve fixes and the test script: now 10 commits (7 of code, 3 merges of `main`) and 33 files. |
| [#2](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/2) | Add development log (November 23-30, 2026) | Nov 30, 2026 | **Merged** into `main` on Nov 30, 2026, with George's approval. Added only `DEVELOPMENT_LOG.md`. |
| [#3](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/3) | Add integration testing checklist and update development log | Nov 30, 2026 | **Merged** into `main` on Nov 30, 2026, with George's approval, after one correction commit. Documentation only. |
| [#4](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/4) | Record second round of fixes in development log and checklist | Nov 30, 2026 | **Merged** into `main` on Nov 30, 2026, with George's approval, after a clean review. Documentation only. |
| #5 | Record frontend checkpoint: third round, baseline, and resume plan | Nov 30, 2026 | Open. Not merged. Documentation only: `DEVELOPMENT_LOG.md` and `INTEGRATION_TESTING_CHECKLIST.md`. |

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

#### Status at the end of November 30

- **Blocker confirmed by George:** still waiting on Asha's backend repository after Thanksgiving break.
- **Pull request #1** (interface, twelve fixes, test script): open, not merged. 10 commits and 33 files. Head commit `ad08969`.
- **Pull request #2** (first version of this log): merged today.
- **Pull request #3** (log updates and the integration checklist): corrected after review and merged today.
- **Pull request #4** (second-round log entry and checklist updates): merged today.
- **Pull request #5** (checkpoint record, stopping-point summary, resume order): open, not merged.
- **Nothing is left uncommitted or unpushed.**
- **Frontend development is paused** until the backend repository and its `openapi.json` are available. See "Stopping point" near the top of this log.
- Until pull request #5 is merged, this part of the log exists only on the `docs/frontend-checkpoint` branch.
- **Findings: 12 fixed, 8 open** (B4, B5, B6, B7, B8, B10, A9, A10).
- **Test baseline: 205 results, 189 passed, 0 failed, 16 observations** (9 need the backend, 6 need a real device, 1 needs human judgment).
- The development server was left running at `http://localhost:5173`.

#### Observation

The sample loans use fixed dates and fixed status labels. Two loans labeled "Due soon" have due dates of November 24 and November 26, which have now passed. This is a limitation of static sample data, not a defect to fix. Real status will come from the backend. It is worth knowing about before any demonstration.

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
