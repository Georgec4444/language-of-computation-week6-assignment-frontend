# Development Log — Library Application Frontend

**Course:** MSAI-5523, Language of Computation, Lipscomb University
**Project:** Module 6 library application (books, members, loans)
**Frontend:** George (`Georgec4444`), React + Vite, this repository
**Backend:** Asha Abdulkadir (`AshaAbdulkadir`), Python, FastAPI, PostgreSQL in Docker, separate repository
**Log started:** November 30, 2026, covering work from November 23, 2026

## About this log

This is the permanent development journal for the frontend. It supports the Module 6 assignment, the Module 8 final presentation, and the future Studio course.

Three rules govern what goes in it:

1. **Only verifiable entries.** Every entry is drawn from the Git history, GitHub pull requests, or the recorded AI-assisted development sessions. Where something could not be verified, the log says so.
2. **Negative results are recorded as carefully as positive ones.** Errors, wrong guesses, mistakes made by AI tools, and unverified work are listed alongside what went well.
3. **It is updated at the end of every development session.** A template for new entries is at the bottom.

Conversations between George and Asha that happened outside the recorded sessions (in class, by message, by phone) are not captured automatically. George adds those by hand under "Collaboration" in the relevant entry.

---

## Current status (as of November 30, 2026)

**Blocker:** The frontend is waiting on Asha's backend repository. It is expected after Thanksgiving break. Until the backend exists and runs, the frontend cannot be connected to real data, because the team's rule is to build only against the backend's real API specification (`openapi.json`).

**Where the work stands:**

| Item | State |
|---|---|
| React + Vite project setup | Done, merged on `main` |
| Interface for Dashboard, Books, Members, Loans | Done, in open pull request #1, not merged |
| Development log (this file) | Done, in open pull request #2, not merged |
| Backend repository | Not yet received |
| Connection to the real API | Not started (blocked) |
| Automated tests | None written |

The interface files named in this log (everything under `src/components/`, `src/pages/`, `src/styles/`, `src/config/`, and `src/data/`) are on the `feature/library-ui-layout` branch until pull request #1 is merged.

**Outstanding tasks:**

- [ ] Receive the backend repository link from Asha. *(blocker)*
- [ ] Review and merge pull request #1 (interface). It has had no reviews or comments since it was opened on November 23.
- [ ] Review and merge pull request #2 (this log).
- [ ] Clone the backend into a sister folder and start it with Docker.
- [ ] Read the backend's `openapi.json` and compare its real field names with the placeholder names used in the sample data.
- [ ] Settle how the browser reaches the backend during development (backend CORS setting or a Vite dev proxy). This can only be decided once the backend runs.
- [ ] Build the API layer, replace the sample data with real calls, and turn on add, edit, delete, checkout, and return.
- [ ] Write automated tests. None exist yet.
- [ ] Check the interface states that were never looked at directly (listed under "Testing and verification" in the November 23 entry).
- [ ] Confirm the official Lipscomb purple and gold color values. The current ones are approximations.
- [ ] Update the progress checklist in `README.md` as the steps above are completed.

---

## Git and GitHub record

**Repository:** https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend (public, created November 23, 2026)

### Commits

| Commit | Date and time (Central) | Branch | Summary | Size |
|---|---|---|---|---|
| `645ce7c` | Nov 23, 2026, 4:44 PM | `main` | Set up React + Vite frontend for Week 6 library application | 12 files, 1,646 lines added |
| `8925969` | Nov 23, 2026, 5:52 PM | `feature/library-ui-layout` | Add library UI layout: dashboard, books, members, and loans pages | 30 files, 2,479 lines added, 78 removed |

Of the 1,646 lines in the first commit, 1,411 are `package-lock.json`, which npm generates.

The commit that adds this log is on the `docs/development-log` branch. A file cannot record its own commit ID, so see that branch's history or pull request #2 for it.

### Branches

| Branch | Points to | Notes |
|---|---|---|
| `main` | `645ce7c` | Project setup only |
| `feature/library-ui-layout` | `8925969` | All interface work; one commit ahead of `main` |
| `docs/development-log` | *(see pull request #2)* | This log only; created from `main` on November 30 |

### Pull requests

| PR | Title | Opened | State |
|---|---|---|---|
| [#1](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/1) | Add library UI layout: Dashboard, Books, Members, and Loans pages | Nov 23, 2026 | Open. Not merged. No reviews or comments. GitHub reported no merge conflicts. |
| #2 | Add development log | Nov 30, 2026 | Open. Not merged. Adds only `DEVELOPMENT_LOG.md`. |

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
| 1 | The first plan guessed at the assignment. It assumed a books-only application with invented endpoints such as `GET /books`, and suggested mock data as an option. | The Module 6 assignment brief was not in the workspace, so the plan was built on assumptions from earlier weeks. | George read the official brief and corrected the scope to books, members, and loans. He also set the rule: no invented endpoints, no mock backend. |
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
- **Agreed approach:** the backend's own `openapi.json` is the contract. Once Asha shares her repository, it will be cloned into a sister folder next to this one.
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
| 2 | Two sentences could be read as criticism of Asha: one said she "had not reviewed" pull request #1, and one called a teammate dependency "a schedule risk". The record supports neither reading. The backend was always expected after the break, and no review had been requested from her on GitHub. | Both sentences were rewritten to state only the facts. |
| 3 | It described the lockfile as "most of" the first commit without the number. | Replaced with the exact count (1,411 of 1,646 lines). |

#### Status

- **Blocker confirmed by George:** still waiting on Asha's backend repository after Thanksgiving break.
- No application code was changed today.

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
