# Module 8 Presentation Notes

**Course:** MSAI-5523, Language of Computation, Lipscomb University
**Project:** Module 6 library application (books, members, loans)
**Team:** George (frontend) and Asha Abdulkadir (backend)
**Presentation:** Thursday, December 10, 2026. Each team member uploads the team's PowerPoint (`Module 8 - Library Application - Carlson & Abdulkadir.pptx`) or a PDF of it to Canvas **before 5:30 PM**.
**These notes written:** December 4, 2026, before the backend was received. **Last updated:** December 6, 2026, the day it arrived, Docker was installed on Windows, the backend was verified there, integration reached real data on every page, the first real checkouts and returns were made, and member and book management were added with an isolated test database, and the integration was finished (sections 3, 5, 7, and 9). **December 7:** Asha's final sections 2 and 8 incorporated, and the team deck revised (see `MODULE8_PRESENTATION_PLAN.md`).

## How to use these notes

This is source material for the slides, not the slides. George is preparing the PowerPoint separately.

**The master presentation** is `Module 8 - Library Application - Carlson & Abdulkadir.pptx`, the team's shared, collaborative deck in OneDrive. It began as the December 7 team-review deck, built from Asha's revision (`MODULE8_PRESENTATION_PLAN.md`, section 0), and George renamed it that morning. It is edited only in PowerPoint by George and Asha; it is never renamed, overwritten, or copied.

**For the presentation itself, use `MODULE8_PRESENTATION_PLAN.md`** (December 6, evening). It contains:

- the review of the draft deck;
- a one-page summary;
- the demonstration script;
- the speaking split;
- the backup recording plan;
- the decisions waiting for George.

It supersedes the draft script in section 9 and the suggested split in section 10.

**Everything here can be traced** to the Git history, a GitHub pull request, a saved test result, a screenshot, or a dated entry in `DEVELOPMENT_LOG.md`. Nothing is reconstructed from memory.

**Sections 2 and 8 now hold Asha's final account** (written December 6, received December 7, from `01_MODULE8_SECTIONS_2_AND_8_FINAL.md`), beside George's own verification records, which are kept as George wrote them. Asha's text is reproduced as written, in Asha's own voice. Section 9's integration is complete; the live demonstration is not yet rehearsed.

### What the professor requires, and where it is covered

| Requirement | Section | State |
|---|---|---|
| A short demonstration of the frontend running against the actual backend on localhost | 9 | **Every operation the backend provides works in the interface** (December 6, stages 3A to 3C): checkout and return; add, edit, suspend, and remove members; add, edit, and delete library books. Demonstration not yet rehearsed |
| Who did what, and how separating frontend and backend allowed simultaneous development | 1, 2, 3 | **Both halves ready:** George's in section 1; Asha's final account in section 2 (December 7) |
| Getting the backend running on each computer: Mac versus Windows, Docker, README shortcomings | 8 | **Ready for both computers:** George's Windows account and Asha's Mac account, side by side (section 8). The README gaps George found were added to the backend README in backend pull request #3 (verified on GitHub, December 7) |
| GitHub collaboration, branches, pull requests, and conflicts | 4 | **Ready:** frontend in section 4; the backend's pull requests and the cross-review in section 2 |
| Participation by every team member | 10 | A suggested split is given; the team decides |

---

## 1. George's frontend development accomplishments

**What was built** (all on `main` since December 4, 2026)

| Item | Detail | Evidence |
|---|---|---|
| React + Vite application in JavaScript | Four pages plus "Page not found": Dashboard, Books, Members, Loans | `src/pages/` |
| Shared components | 14, including the layout, data table, form panel, search, status badges, and empty state | `src/components/` |
| Size | 31 source files; about 3,900 lines across source and tests | Git |
| Purple-and-gold design from shared design values | One file of colors, type sizes, and spacing | `src/styles/tokens.css` |
| Responsive layouts | No sideways scrolling from 320px to 1920px wide; tables turn into cards when their own frame is too narrow; phone menu | Test results; screenshots 10 to 15, 30, 31 |
| Accessibility | Skip link, visible keyboard focus, focus moved into forms and back, Escape closes forms and menu, row buttons named for their row, contrast raised to 4.5:1, reduced-motion rule | Findings A1 to A8; screenshots 20, 21 |
| Redesigned Dashboard | Eight cards visible on a 1080p screen; progress bar computed from the real checklist | Screenshots 01, 02 |
| Pieces prepared for integration | Loading indicator, error message, delete confirmation. All wording is passed in; none contains an endpoint or a rule | Screenshots 16, 17 |
| A repeatable interface test with no added packages | Drives a real browser: clicks, types, tabs, resizes | `tests/ui-check.mjs`, 899 lines |

**What was deliberately not built**

- No API code, no invented endpoint, no mock or substitute backend. The rule was set by George on November 23, the first day, and the official instructions later turned out to require the same thing: integrate from the actual specification at `http://localhost:8000/openapi.json`.
- The interface says so on every page: a "Backend not connected" indicator, a notice on the sample data, and every action that would change data switched off with a visible reason (screenshots 03 to 06).

**Documents George directed**

`DEVELOPMENT_LOG.md` (the permanent journal), `INTEGRATION_TESTING_CHECKLIST.md`, `BACKEND_INTEGRATION_PROCEDURE.md`, `SUBMISSION_READINESS.md`, and `presentation-evidence/`.

**How George worked with the AI assistant**

George set the scope and the rules, reviewed every stage in a real browser, and approved every commit, push, and merge. The AI assistant (Claude Code) wrote code and documents and ran the checks. Several of the project's real bugs were found by George looking at the screen, not by the AI's checks (section 6).

**PENDING for this section:** the API layer, real data on each page, the operations Asha's API provides, and paging and search for about ten thousand books.

---

## 2. Asha's backend development section

**Received Sunday, December 6, 2026.** This section has two parts: George's verification of the delivery (December 6), then **Asha's own final account** (received December 7).

### George's verification of the delivery (December 6)

**What Asha reported on delivery** (through George, December 6)

| Asha's reported result | Status |
|---|---|
| Backend development complete and merged into `main` | **Verified December 6:** `main` at commit `473c12f` is a merge of the API pull request; 17 operations answer. |
| All 223 backend automated tests pass | **Verified December 6 on Windows:** 164 + 59 = 223 passed, 0 failed (section 8). |
| Docker setup instructions for Mac and Windows | **Windows verified December 6:** followed exactly, worked as written. Mac: Asha's own result. |
| OpenAPI specification available | **Verified December 6:** OpenAPI 3.1.0, 17 operations, 24 schemas. The running specification is identical to the copy in the repository. |
| A frontend integration guide answering all 22 of the frontend's documented questions, including findings B4, B5, B6, and B8 | **Verified December 6:** the 22 are the 9 questions in the frontend's procedure plus the 13 in its checklist; all are answered. The four findings' answers were each checked against the running backend. |
| API field mappings, business rules, error handling, and an integration checklist | **Present, read.** Field names, paging, statuses, and the error shape match the specification. Rules for changing data were read, not exercised. |
| Validated on Asha's Mac | **Reported.** Asha's own result. |
| Windows verification | **Done December 6** on George's computer. |

**How it was verified.** George's computer cloned the public repository, followed the README's Windows steps, started the backend with Docker Compose, read from every area of the API, and ran both test suites. Only read requests were sent. Details and times are in section 8.

**For the presentation:** on the morning of December 6 all of these were Asha's reports. By the afternoon most had been repeated on a different operating system and a different kind of processor. That is what a report becoming a verified result looks like.

**A point for the presentation.** Asha wrote the integration guide against the frontend's written questions and findings. That is the separation of frontend and backend working as intended: the frontend's documents told the backend what the frontend needed to know.

**What Asha was asked to provide, and where it now is** (all in Asha's account below):

- [x] What was built: the tables, the endpoints, and the rules the backend enforces.
- [x] How `books.csv` is loaded into PostgreSQL.
- [x] Design decisions and the reasons for them.
- [x] What was hard, what went wrong, and how it was resolved.
- [x] What the 223 tests cover, and how they are run.
- [x] How Asha used AI tools, and the mistakes they made (22, in the backend's own development log).
- [x] Asha's commits, branches, and pull requests (three backend pull requests, all merged on December 6).
- [x] The versions of macOS and Docker that Asha used (section 8).
- [ ] Asha's side of the timeline, including what moved the schedule. *Not in Asha's final notes; Asha may add it.*

**Asha should read sections 1, 3, 4, and 10 before the presentation** and correct anything said about the backend or about Asha.

### Asha's account (final; written December 6, received December 7)

*Reproduced as Asha wrote it, in Asha's own voice. Headings are one level lower to fit this document.*

#### Ownership

I owned the entire backend:
- requirements and architecture;
- PostgreSQL database design;
- `books.csv` ingestion and validation;
- the FastAPI service and its OpenAPI contract;
- business rules and transaction integrity;
- the Docker configuration;
- backend and regression testing;
- backend documentation and delivery.

After George completed the official frontend integration, I also ran independent macOS acceptance testing of it.

George owned the entire frontend. Shared work:
- API contract coordination and GitHub peer review;
- integration verification and cross-platform troubleshooting;
- documentation feedback;
- the presentation and live demonstration.

#### Architecture and technology

| Layer | Technology | Detail |
|---|---|---|
| API | Python 3.13, FastAPI, Pydantic v2 | 17 operations on 10 paths; OpenAPI 3.1 with 24 schemas, served at `/openapi.json` and `/docs` |
| Data access | psycopg 3 with a connection pool | Parameterized SQL; read-only snapshots for consistent counts |
| Database | PostgreSQL 17 | Six tables; not published to the host |
| Runtime | Docker Compose | Two services, a named volume, and the API published on `127.0.0.1:8000` only |

#### Database schema and relationships

| Table | Purpose | Key relationships and constraints |
|---|---|---|
| `books` | 10,000 imported books plus books added in the app | `source` is `csv` or `manual`; ISBN and year checks |
| `book_copies` | Physical copies; one synthetic copy per imported book | `book_id` references `books` |
| `members` | Library members | Email unique ignoring case; `status` is `active` or `suspended` |
| `loans` | Every checkout and return | References `book_copies` and `members` with `ON DELETE RESTRICT`. A partial unique index allows only one open loan per copy. |
| `ingestion_runs` | The Module 4 ingestion log for each load | Exportable to the original Module 4 report |
| `app_meta` | Initialization markers and the demonstration seed date | |

- Books to copies is one-to-many, copies to loans is one-to-many, and members to loans is one-to-many.
- Loan status, availability, and dashboard counts are computed on every request and never stored.

#### Data ingestion and validation

1. `books.csv` is the unmodified goodbooks-10k file (SHA-256 `4d21d0e0…`, CC BY-SA 4.0, attributed). A provenance test checks it.
2. On the first start, my **unchanged Module 4 ingestion engine** (rules v1.1) runs in a temporary SQLite staging database.
3. The cleaned rows are copied into PostgreSQL in one all-or-nothing transaction, with one copy per book and fictional demonstration members and loans.
4. Results recorded in the ingestion log:
   - 10,000 books loaded;
   - 763 warnings;
   - 11 records flagged for review;
   - 15,849 repairs.
5. Initialization took 0.93 s on my Mac. Later starts detect the initialized database and change nothing.
6. A reconciliation command compares every stored book with the engine's output, field by field.

#### Business rules and concurrency safeguards

| Rule | Enforcement |
|---|---|
| Loans last 14 days; the server sets both dates | A client that sends a date gets 422 |
| Due soon within 3 days; overdue after the due date | Computed from today's date in America/Chicago |
| At most 5 unreturned loans per member, overdue included; no two copies of the same book | 409 `loan_limit_reached`, 409 `already_borrowing_book` |
| Suspended members cannot borrow, but can return | 409 `member_not_active` |
| Imported books are read-only; a lent book keeps its title, authors, and ISBN | 409 `imported_book_locked`, 409 `book_identity_locked` |
| Records with loan history cannot be deleted | 409 `book_has_loan_history`, 409 `member_has_loan_history` |
| Concurrent checkouts | One transaction: lock the member row, then claim a copy with `FOR UPDATE SKIP LOCKED`. The partial unique index is the backstop. With 20 members racing for one copy, exactly 1 succeeded. |

#### Automated testing and fault injection

| Suite | Tests | Covers |
|---|---|---|
| Foundation | 72 | Initialization, idempotency, constraints, reconciliation with Module 4, provenance checksums, health, CORS |
| API and business rules | 58 | Books, members, loans, dashboard; paging, search, and date boundaries |
| Errors, CORS, query and ISBN units | 28 | Error format, including 500 and 503; query and ISBN helpers |
| Concurrency | 4 | Races for one copy, the 5-loan limit, row locking |
| Documented errors against real behavior | 2 | All 17 operations |
| **Module 6 total** | **164** | |
| Module 4 regression suite, unchanged | **59** | |

- The tests use throwaway databases and fail if the real database changes during a run.
- **Fault injection.** I deliberately broke three rules to check that the tests notice:
  - Removing the member lock made the deterministic lock test fail. A randomized race test still passed, which is why the deterministic test exists.
  - Changing the due-soon boundary failed 7 tests.
  - Removing wildcard escaping from search failed 2 tests.
- **Results:** 223 of 223 on my Mac. George ran the same suites on Windows 11: 223 of 223, with identical test names.

#### Technical challenges and corrective actions

| Challenge | Correction |
|---|---|
| An AI-written report claimed every error response was documented, but 500 responses were missing from the specification | Found in my review. I documented 500 and 503 on every operation and added tests that compare the documentation with real behavior. |
| A draft integration guide made a compatibility promise I had not approved | Removed before the handoff |
| Write tests, resets, and outage tests must never touch working data | A separate disposable Compose project on port 8001. The working database had an identical fingerprint before and after every step. |
| The README had never been run on Windows | George's verification found three gaps. All were added in backend PR #3, credited to George. |
| Early commits were credited to a different GitHub account | Later commits use the repository's academic identity. History was not rewritten. |

All 22 AI mistakes and their corrections are recorded in `docs/DEVELOPMENT_LOG.md`. I directed Claude Code and approved every step.

#### GitHub workflow and delivery

| PR | Branch | Content | Merged (2026-12-06, CST) |
|---|---|---|---|
| #1 | `feature/foundation` | Docker, schema, Module 4 reuse, health check | 1:01 AM |
| #2 | `feature/api` | The full API, business rules, tests, documentation | 1:47 AM |
| #3 | `docs/windows-verification-and-collaboration` | George's README improvements, the Windows results, the integration record | 10:20 PM |

- Every change reached `main` through a reviewed pull request, and no merge conflicts were observed.
- Collaborator access works both ways.
- On 2026-12-06 I reviewed George's PR #18 (approved) and PR #17 (comments).
- **Delivered:** a public repository with README instructions for macOS and Windows, the OpenAPI contract, a frontend integration guide, and recorded test results.


---

## 3. Development timeline

Dates and counts are from the Git history and the journal.

| Date | What happened |
|---|---|
| **Mon, Nov 23** | Roles split: George the frontend, Asha the backend, in two repositories. First plan by the AI guessed the scope and was corrected by George from the official brief. React + Vite set up on `main`. Interface for four pages built on a feature branch. Pull request #1 opened. Collaborator invitation sent. 2 commits. |
| Nov 24 to 29 | No recorded activity. Thanksgiving break. The backend was expected afterward. |
| **Mon, Nov 30** | Development journal started. First interactive test of the interface: **20 findings**. Twelve fixed in three reviewed rounds. Test script added to the project. Frontend checkpoint declared: everything that could be done without the backend was done. Four documentation pull requests merged. Dashboard redesign begun. 19 commits. |
| Dec 1 to 3 | No recorded activity. |
| **Fri, Dec 4** | Readiness review. Wider testing produced two new findings. Dashboard approved. Interface checks rewritten so they survive real data. Loading, error, and confirmation pieces built. Official Module 6 requirements received. **Pull request #1 merged: the application reached `main`.** Two more documentation pull requests merged. 14 commits. |
| Sat, Dec 5 | Presentation notes reviewed, corrected, and merged (pull request #8). A check found that the records named two different GitHub accounts for Asha. |
| **Sun, Dec 6** | **Backend received from Asha,** reported complete, with 223 passing tests and an integration guide. Asha's academic account confirmed. Frontend invitation re-sent to it; backend invitation received by George. Frontend baseline confirmed again: 225 results, 0 failed. **WSL 2 and Docker Desktop installed on George's Windows computer** and verified. |
| **Sun, Dec 6, afternoon** | **Backend cloned, started, and verified on Windows in about two minutes.** 223 of 223 tests pass, as on Asha's Mac. Specification read: 17 operations. |
| Sun, Dec 6, evening | Integration plan written from the actual specification, in six stages with two milestones. Waiting for George's approval. |
| **Sun, Dec 6, 15:18** | **The frontend talked to the backend for the first time in a browser.** Stages 0 and 1: the connection indicator now reads the backend's real health check, "Backend connected · 10,000 books". Interface check 236 results, 0 failed. Waiting for George's review before commit. |
| **Sun, Dec 6, about 15:37** | **The first real book on screen.** Stage 2: all four pages read the backend. Books pages through 10,000 titles 25 at a time, searched by the backend. Interface check 247 results, 0 failed; all nine "needs the backend" observations turned into passing checks. Waiting for George's review before commit. |
| **Sun, Dec 6, 16:01** | **The first real checkout and return through the interface.** Stage 3A: books are lent and returned in Asha's database, refusals shown in the backend's own words. Every test record listed; the shelf and the loans out back where they started. |
| **Sun, Dec 6, 16:16** | **An isolated test database.** George asked whether stage 3A had tested in an isolated database (it had not: in the presentation data) and required one. A second copy of the backend on port 8001, under its own Docker project, healthy in 9 seconds. |
| **Sun, Dec 6, 16:23** | **Member management works.** Stage 3B: add, edit, suspend, reactivate, remove, and "Suspend instead" for members with a loan history, tested with real changes in the test database. The presentation database unchanged. |
| **Sun, Dec 6, 16:41** | **Book management works.** Stage 3C: add, edit, and delete books added through the library; once a book has been lent only its year can change and it cannot be deleted; the 10,000 imported books stay read-only. Tested with real changes in the test database. |
| **Sun, Dec 6, 17:16** | **Integration complete.** Stage 4: the sample data and every temporary piece removed; final regression 265 / 258 / 0 / 7 (ordinary), 319 / 312 / 0 / 7 (real changes in the test database); a real outage of the test backend recovered without reloading the page; final screenshots. Waiting for George's review before the merge. |
| **Sun, Dec 6, 17:37** | **The code pull request**, [#18](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/18): six commits, one per stage, each reviewed by George; Asha's review requested by name (the formal request waits until Asha accepts the frontend invitation). Nothing merged. |
| **Sun, Dec 6, 17:43** | **iPhone testing set up over Tailscale:** a tailnet-only address for George's phone, with every change going to the isolated test database. George's backend access verified (write). |
| **Sun, Dec 6, 5:47 PM** | **First test on a real iPhone 17 Pro**, over 5G through Tailscale: all four pages, the right numbers, readable cards. One known issue confirmed (B7, the "Returned" tab) and one new one found (B12, a clipped heading in landscape) that emulation had not shown. |
| **Sun, Dec 6, 6:04 PM** | **Both iPhone findings fixed** (approved by George): the Loans tabs in two rows on narrow screens (B7), and the due-date note on its own line so the table fits sideways (B12). New checks failed on the old layout and pass on the new; regression 266 / 260 / 0 / 6, and 320 / 314 / 0 / 6 with real changes in the test database. Pull request #18 updated. |
| **Sun, Dec 6, 6:13 PM** | **The fixes seen on the real iPhone:** all four Loans tabs visible upright; "Actions" visible sideways. The overdue-date layout still to check on the phone. Numbers match the test database (10,005 books, 21 loans). |
| **Sun, Dec 6, about 6:20 PM** | **B12 verified on the iPhone:** overdue dates and their red notes correct sideways; "Actions" fully visible. **Both mobile fixes are now confirmed on the real device.** |
| **Sun, Dec 6, evening** | **George emails Asha a project status update.** Asha accepts the frontend invitation (on GitHub at 18:15): both invitations are now accepted. Asha's review of pull request #18 is pending. Presentation plan written. |
| **Mon, Dec 7, morning** | **Asha's final notes and revised deck received.** The team-review deck is built (18 slides, with the new iPhone slide); George renames it `Module 8 - Library Application - Carlson & Abdulkadir.pptx`, the shared master. The documentation is committed. A separate demonstration database is created on port 8002. |
| **Mon, Dec 7, 8:20 AM** | **The integration reaches `main`.** Pull request #18, approved by Asha, is merged (`ec98048`), then #17 (`7bdf0d2`). All 19 branches are kept. A fresh clone of `main` passes lint and build, and four interface runs with 0 failed (presentation, production build, test database with writes, demonstration database). |
| Dec 7 to 9 | **PENDING.** The remaining physical iPhone checks; Asha's review; George's approval; the merge into `main`; both links in Canvas. |
| Wed, Dec 9, 11:59 PM | Module 6 due: both repository links in Canvas. |
| Thu, Dec 10, before 5:30 PM | Module 8 presentation file uploaded by each team member. |

**How the separation worked, stated plainly.** The two halves share one agreed boundary: the backend's `openapi.json`. Because of that, the frontend could be designed, built, tested, and merged without a single line of the backend existing. That is the benefit, and it is real. But the two halves were not developed at the same pace: the frontend was complete on sample data on November 30, and the backend is arriving in the last days. So the separation allowed **independent** work on **independent** schedules, and it moved all the risk to one place: the moment the two meet. *Update this paragraph after integration with what actually happened at that moment.*

---

## 4. GitHub collaboration and workflow

**The frontend repository, in numbers** (as of December 4)

| | |
|---|---|
| Repository | Public, named as the instructions require |
| Commits on `main` | 35, of which 12 are merges |
| Branches | 8, none deleted: `main`, one code branch, six documentation branches |
| Pull requests | 7, all merged |
| Code pull request (#1) | Open 11 days, November 23 to December 4; 18 commits, 38 files |

These counts stop before the pull request that added these notes (#8, on a ninth branch, reviewed and approved for merging on December 5). Take the final numbers from GitHub before the presentation.

**The workflow George set**

1. Nothing is done on `main`. Every change starts on a branch.
2. Code and documentation go in separate pull requests.
3. Nothing is committed, pushed, or merged until George has reviewed it.
4. Each pull request is reviewed for accuracy and privacy before it is merged. Three of the documentation pull requests were corrected by that review before merging.
5. After a documentation merge, `main` is merged back into the code branch, so the two never drift.
6. No branch is deleted.

**Conflicts: what can honestly be said**

- **There were no merge conflicts in the frontend repository.** Git never had to stop and ask which version to keep. Three things explain it: one person changed the code; code and documents were kept in separate branches that touched different files; and `main` was merged into the code branch after every documentation merge.
- **There were near misses,** and they are more instructive than a conflict would have been:
  - A commit failed because of how Windows PowerShell handled quotation marks, while the push chained after it ran anyway. Since then, every commit message goes in a file, and each step is checked before the next.
  - Pushing a branch publishes every unpushed commit on it, not only the newest. One held-back merge commit went up with later work.
  - Uncommitted document files in the working folder would have blocked a merge of the same files from `main`. They were compared with `main`, confirmed identical, and only then replaced.
- **No merge conflict occurred in either repository** (Asha's review of pull request #17, December 6: #17 and #18 each merge cleanly into `main` and with each other; the backend's three pull requests merged without conflicts).

**Collaboration between the two partners: what the records show, and do not**

- Roles were split by repository on the first day.
- **The collaborator invitation is a finding in itself.** It was sent on November 23, was never accepted, and expired after seven days. Nobody noticed until December 4, because nobody checked. The assignment requires collaborator invitations. **Resolved December 6:** the first invitation had gone to Asha's professional account, not the academic one. Asha confirmed the account, and a new invitation was sent to it the same day. It took thirteen days and one question. *Record here when Asha accepts.*
- **Asha invited George to the backend repository on December 6.** *Record here when George accepts.*
- Pull request #1 was merged with no review or comment from anyone but George.
- Conversations between George and Asha outside the recorded sessions are not in the records. **George and Asha should add them.**

**The first cross-partner review** (December 6). Pull request [#18](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/18) asks Asha to review the frontend's use of the backend, with four specific questions. GitHub would not record a formal review request: reviews can only be requested from collaborators, and Asha had not yet accepted the frontend invitation. *A point for the class:* collaboration tools depend on access being set up first. That was the lesson of the expired November invitation, and it showed up again here. *Record here: when Asha reviewed, what Asha found, and what changed.*

**PENDING:** the backend repository's branches and pull requests; each partner's access to the other's repository; any issues reported across repositories during integration.

---

## 5. Automated testing and quality assurance

**The test.** `npm run test:ui` drives a real copy of Microsoft Edge with no visible window through every page. It clicks, types, presses keys, hovers, and resizes the window, then reports what passed and failed. It needs no added packages.

**The numbers, in order**

| When | Total | Passed | Failed | Observations |
|---|---|---|---|---|
| Nov 30, first run | 166 | 123 | 9 | 34 |
| After round 1 of fixes | 180 | 139 | 7 | 34 |
| After round 2 | 193 | 159 | 0 | 34 |
| After round 3, and turning every measurable observation into a check | 205 | 189 | 0 | 16 |
| After the Dashboard redesign | 212 | 196 | 0 | 16 |
| Dec 4, after the rewrite and 13 new checks | 225 | 209 | 0 | 16 |
| Dec 4, production build | 213 | 197 | 0 | 16 |
| Dec 4, on `main` after the merge | 225 | 209 | 0 | 16 |

The production build has 12 fewer on purpose: a development-only preview page is left out of it, and the script says it skipped those checks.

**What "0 failed" does and does not mean.** Every check a script can judge passes. The 16 observations are measurements a script cannot judge. Each is tagged by who can: nine need the backend, six need a real device, one needs a person's judgment. They stand for findings that are still open.

**Findings**

| | Count |
|---|---|
| Found on November 30 | 20 |
| Found on December 4 | 2 |
| Fixed | 12, plus one of the December 4 findings in part |
| Open | **6 after stage 2** (December 6): four need a real phone, one a real Windows contrast theme, one a decision. The four that waited on the backend (B4, B5, B6, B8) are resolved and checked. |

**Points worth making to the class**

1. **Lint and build passed for a week while two serious bugs sat in the interface.** A form opened out of sight, and keyboard users could tab onto an invisible menu. Loading a page is not testing it.
2. **A fix created a bug.** The fix for sideways scrolling hid the form. A saved baseline and a before-and-after comparison is what catches that.
3. **"0 failed" once hid 21 records of open problems.** George asked what the other results were. Every category has been reported since.
4. **A check has to be seen failing.** On December 4 search was broken on purpose for one run: 14 search checks failed. Then it was put back.
5. **The first failure of a new check was the check's fault.** It expected the Tab key never to leave a dialog. A browser's own dialog lets it reach the toolbar, correctly.
6. **Two measurements changed when no code had.** The cause was the test environment. The results file now records the browser's version.
7. **The checks no longer name sample records.** They read what the page shows and work out the expected answer, so they will survive real data.

**Testing on a real iPhone, safely** (December 6). The phone reaches the application through George's private Tailscale network, not the open Wi-Fi and not the internet. Everything the phone changes goes to the isolated test database. George's other services on the same Tailscale connection were checked unchanged. **The first real-phone result** (December 6, iPhone 17 Pro, 5G). The application loaded on all four pages, with numbers matching the test database exactly. Finding B7, predicted in emulation on December 4, was confirmed. A new finding, B12, appeared only on the real phone. *A point for the class:* emulation predicted one problem correctly and missed another; that is why the checklist always said "needs a real device". Interaction tests (checkout, return, forms, keyboard, VoiceOver) are still to do.

**From the real phone back to the code, the same evening:** both findings were fixed, each with a new check that was first shown to fail on the old layout. Screenshots `140` and `141` (before) and `142` and `143` (after), at the iPhone 17 Pro's size. *A good slide:* a real-device finding, the check that catches it, and the fix, in about fifteen minutes.

**Verified on the iPhone at 6:13 PM, by George:** B7 fixed (four tabs, two rows, no swiping); B12's "Actions" column fully visible sideways. *Kept separate in the record:* the automated browser checks (Edge emulating the phone) passed earlier; the device check is what confirms them. **Then, just after, the overdue dates and red notes sideways passed on the phone too: B7 and B12 are both verified on the device.**

**The story for a slide, in four steps:**

1. A real phone found two problems at 5:47 PM. Emulation had predicted one and missed the other.
2. For each, a check was written that fails on the old layout.
3. Each was fixed and tested by 6:07 PM.
4. George confirmed both on the same phone by about 6:20 PM.

Before and after, emulated at the phone's size: screenshots `140` and `141`, then `142` and `143`.

*Still to do on the phone, not claimed:* checkout, return, forms and validation, keyboard behavior, and the accessibility checks.

**Not tested, and said so:** any browser but Microsoft Edge; a real phone; a screen reader; a real Windows contrast theme. Phone and contrast results so far come from emulation.

**The backend's tests, run on both computers** (December 6). *Name for name: all 223 test names are the same on both computers, and every one passed on both. Raw output and the comparison: `presentation-evidence/backend-tests-mac-and-windows/`.*

| Suite | Asha's Mac | George's Windows computer |
|---|---|---|
| Module 6 tests | 164 passed, 41.53 s | 164 passed, 30.54 s |
| Module 4 regression tests | 59 passed, 6.21 s | 59 passed, 5.97 s |
| **Total** | **223 passed, 0 failed** | **223 passed, 0 failed** |

Beside the frontend's 225 interface results (209 passed, 0 failed, 16 observations), nothing in either half is failing. *Recount after integration.*

**The frontend's own checks after connecting to the backend** (December 6, stage 2): **247 results, 240 passed, 0 failed, 7 observations.** The checks now ask the backend the same question the page asks and compare the answers, so every expected number comes from the backend. All nine observations that "needed the backend" became real checks and pass. Loading and error states were tested by holding or refusing requests inside the test browser, never by stopping the backend.

**Speed of the 10,000-book catalog**, measured in the browser: a page of 25 books in 14 to 21 milliseconds; a search with 4,791 matches in 21 to 34.

**Testing operations that change data, safely** (December 6, stage 3A). The ordinary test run cannot change data: anything the interface tries to save is answered inside the test browser. Real transactions run only with `--write`, only against the backend on this computer, for one clearly named test member, and every record they create is listed. Write run: **279 results, 272 passed, 0 failed**, including 20 real-transaction checks (a checkout, a refusal at the 5-loan limit, five business rules confirmed at the backend, a return). Evidence: `presentation-evidence/stage-3a-real-transactions.md`.

**A point for the class:** a test that writes leaves permanent records. Here, loans can never be deleted, so the tests were designed to leave as few as possible and to say exactly which: member 7 and loans 11 to 13, all returned.

**Protecting the presentation data** (December 6, stage 3B). Stage 3A's real transactions had gone into the database the demonstration will use. George asked, and decided that every further write test uses an isolated test database. A second copy of Asha's backend now runs on port 8001 with its own containers, network, and data; the test script refuses to write to port 8000. Stage 3B's write run there: **301 results, 294 passed, 0 failed.** The presentation database was compared before and after every run and never changed. Evidence: `presentation-evidence/isolated-test-database.md`.

**A point for the class:** the question "is this the database we are going to present from?" should be asked before the first test that writes, not after.

**Book management** (December 6, stage 3C). Write run in the test database: **325 results, 318 passed, 0 failed**, with every earlier stage's checks repeated. The presentation database never changed.

**A point for the class:** the backend's rules decide what the interface offers. A book that has been lent shows its title, authors, and ISBN locked, with the reason, because the backend keeps them for the loan history. The interface asks the backend first, and never offers what the backend would refuse.

**Final regression** (December 6, stage 4). The ordinary run and the production build both give **265 results, 258 passed, 0 failed**. The run with real changes in the test database gives **319 results, 312 passed, 0 failed**. New **database integrity checks** confirm that the backend's totals agree with each other. A **real outage**, stopping the test backend's container, was handled: "Backend unavailable", then "Cannot reach the library server" with Try again, then full recovery without reloading the page. The presentation database never changed.

**The whole testing story in one table, for a slide:**

| Date | Interface check | What changed |
|---|---|---|
| Nov 30 | 166 results, 9 failed | First run on sample data |
| Dec 4 | 225 results, 0 failed, 16 observations | Before the backend |
| Dec 6, stage 2 | 247 results, 0 failed, 7 observations | Checks ask the backend; nine observations became checks |
| Dec 6, stage 4 | 265 results (319 with real changes), 0 failed, 7 observations | Every operation, integrity, a real outage |
| Backend, Dec 6 | 223 of 223, on Windows and on Mac | Asha's tests, test for test |

---

## 6. Significant challenges, mistakes, corrections, and lessons learned

### Challenges

| Challenge | What happened | How it was handled |
|---|---|---|
| No backend for the whole build | The frontend was finished on labeled sample data. Integration is compressed into the last days. | Honest labels in the interface; a written procedure and checklist ready for the day it arrives |
| The assignment brief was not in the workspace until December 4 | The first plan guessed the scope. Later, a submission checklist could confirm only five requirements. | George corrected the scope on day one, and supplied the official instructions on December 4 |
| Stale development server | Correct code looked broken more than once. George may have reviewed an out-of-date page. | Restart before every test; confirm the newest change is being served; ask for a full refresh before a review |
| Windows PowerShell quoting | A failed commit, with a push running after it | Messages go in files; each step is checked before the next |
| A public repository | Documents had to be checked for private details and for fairness to a teammate | A review before every documentation merge |
| Docker missing | The plan said "start it with Docker" for days on a computer without Docker | Found December 4. Installed by George on December 6: WSL 2, a restart, Docker Desktop, and one error fixed by opening a new terminal (section 8) |
| Eight sample books, ten thousand real ones | The Books page shows everything and searches in the browser | Nothing built on a guess; paging and search will follow the backend's specification |

### AI mistakes and corrections

The journal records **60 numbered AI mistakes**, each with its correction: 40 through November 30 and 20 on December 4. A selection by kind:

| Kind | Example | What caught it |
|---|---|---|
| Guessing the requirements | The first plan assumed a books-only application with invented endpoints | George, reading the official brief |
| Overclaiming | "0 failed" reported in a way that hid 21 open records | George, asking about the other numbers |
| Assuming about a person | A person's pronouns assumed in documentation | George. Now a written rule: names or roles only |
| Unfair wording | The first journal draft was unfair to a teammate | Review before publishing |
| Trusting a weak check | A measuring script that could only ever report "all visible" | Measuring a second way |
| A wrong number, then repeated | "Everything fits on a 2560 x 1440 monitor" | Re-measuring against the real limit |
| Not applying its own lesson | The PowerShell quoting lesson, broken a week after it was written | The failure itself |
| Acting past the request | Trying to open the development server to the local network unasked | A permission check stopped it |
| Private detail in a public file | The memory and disk space of George's computer | The review before the merge |
| Never looking | The repository's collaborators were not checked for eleven days | The official requirements |
| Assuming incompleteness | Treating George's complete instructions as a partial summary | George |

**The point for the class is not that the AI made mistakes.** It is what caught them: a person looking at the real screen, a saved baseline, a review before every merge, and a rule that failures are written down.

### Lessons learned

The journal's running list has **64**. Twelve that travel beyond this project, with their numbers:

*Requirements and planning*
- Get the real requirements before planning. (1)
- Build against the real contract. (2)
- Do the work that has no dependencies first. (3)
- Check the tools a plan depends on when the plan is written, not when they are needed. (48)

*Testing*
- Loading a page is not the same as testing it. (16)
- Every fix needs a test of what it might break. (17)
- A failing test has three suspects: the code, the test, and the environment. (22)
- See a new test fail before trusting it. (35)

*Honest reporting*
- Report every category in a result, not only the good-looking totals. (30)
- Emulation predicts. It does not confirm. (50)

*Working with AI and with people*
- Review AI-written documentation as carefully as AI-written code. (11)
- Writing a lesson down does not mean it will be applied. (40)

---

## 7. Before-and-after visual evidence

All files are in `presentation-evidence/screenshots/`. All were taken by script in Microsoft Edge, on sample data. "Phone size" means Edge emulating a phone, **not a real phone**.

| Pair | Before | After | What it shows |
|---|---|---|---|
| Dashboard | `01-dashboard-before-redesign-nov30.png` | `02-dashboard-after-redesign-1920x940.png` | Small cards and empty space, then eight cards filling a 1080p screen |
| Books on a 320px screen | `30-books-320px-before-fixes-nov30.png` | `31-books-320px-after-fixes.png` | The narrowest phone layout before and after the fixes |
| Keyboard access | *(none taken before)* | `20-skip-link-focused.png`, `21-keyboard-focus-outline.png` | The skip link and the focus outline that did not exist before |
| High-contrast mode | `22-high-contrast-dashboard-progress-bar-missing.png`, `23-high-contrast-loans-selected-tab-unclear.png` | *(not yet taken)* | A finding caught by emulation. The Loans tab part was fixed on December 4; no "after" screenshot exists yet |

**Supporting screenshots**

| File | Use |
|---|---|
| `03` to `05`: Books, Members, Loans on a desktop | The interface, with its "sample data" and "Backend not connected" labels |
| `06-books-edit-form.png` | A form that says plainly that saving is switched off |
| `07`, `08`: page not found, empty state | States beyond the happy path |
| `10` to `15`: four pages, the menu, and a form at phone size | Responsive design |
| `16`, `17`: loading, error, empty, and delete confirmation | Prepared for integration without inventing an API |

**New on December 6** (stage 1 of the integration):

| File | What it shows |
|---|---|
| `40-backend-connected-1440.png` | The first contact: the indicator reads the backend's health check, "Backend connected · 10,000 books". The cards still say "Not loaded yet": stage 2 fills them. |
| `41-backend-unavailable-simulated-1440.png` | A simulated outage: "Backend unavailable", and the page still works |
| `42-backend-connected-375.png` | The indicator at phone size |

**The most important pairs of the presentation: sample data, then the real backend** (December 6, same window sizes, same browser)

| Page | Before (sample data) | After (Asha's backend) |
|---|---|---|
| Dashboard | `50-before-dashboard-sample-data-1920x940.png` | `54-after-dashboard-real-data-1920x940.png` |
| Books | `51-before-books-sample-data-1920x940.png` | `55-after-books-real-data-1920x940.png` |
| Members | `52-before-members-sample-data-1920x940.png` | `56-after-members-real-data-1920x940.png` |
| Loans | `53-before-loans-sample-data-1920x940.png` | `57-after-loans-real-data-1920x940.png` |
| The same four at phone size | `60` to `63` | `64` to `67` |

**Details worth a slide:** `70-books-bce-year-1440.png` ("The Epic of Gilgamesh", 1750 BCE: finding B4); `71-books-loading-1440.png`; `72-books-error-simulated-1440.png` ("Cannot reach the library server", with Try again); `73-loans-checkout-no-due-date-1440.png` (the due date is the server's: finding B8).

**The operations, on the real backend** (December 6, stage 3A)

| File | What it shows |
|---|---|
| `80-checkout-filled-real-1440.png` | The checkout form: the book and the member found by searching the backend, and the due date the server will set |
| `81-checkout-success-real-1440.png` | The loan saved: "Checked out … Due Dec 20, 2026." |
| `82-checkout-refused-at-limit-real-1440.png` | A member with 5 loans refused, in the backend's own words |
| `83-return-confirm-real-1440.png` | The return confirmation |
| `84-return-success-real-1440.png` | The return saved |
| `85-return-refused-simulated-1440.png` | A refused return (simulated in the test browser) |

**Member management** (December 6, stage 3B; 90 to 95 in the isolated test database)

| File | What it shows |
|---|---|
| `90-member-add-filled-test-db-1440.png`, `91-member-added-test-db-1440.png` | Adding a member, and the confirmation |
| `92-member-email-taken-test-db-1440.png` | An email already in use, refused beside the field in the backend's words |
| `93-member-suspend-confirm-test-db-1440.png`, `94-member-suspended-test-db-1440.png` | Suspending: the confirmation, then the card with "Suspended" and "Reactivate" |
| `95-member-remove-confirm-test-db-1440.png` | Removing a member who never borrowed |
| `96-member-cannot-be-removed-1440.png` | A member with a loan history: "cannot be removed", with "Suspend instead" |

**Book management** (December 6, stage 3C; all in the isolated test database)

| File | What it shows |
|---|---|
| `100-book-add-filled-test-db-1440.png`, `101-book-added-test-db-1440.png` | Adding a book; the message gives its number, 1,000,000 |
| `102-book-isbn-taken-test-db-1440.png` | An ISBN another book has, refused beside the field |
| `103-book-edit-locked-after-loan-test-db-1440.png` | Editing a book that has been lent: only the year is open, and the form says why |
| `104-book-cannot-be-deleted-test-db-1440.png` | A lent book cannot be deleted, with the reason |
| `105-book-delete-confirm-test-db-1440.png` | Deleting a book never lent |

**Final: before and after** (December 6, stage 4; all at 1920 by 940 unless noted)

| Page | Sample data (before integration) | Before clean-up | **Final** |
|---|---|---|---|
| Dashboard | `50` | `110` | **`120`** |
| Books | `51` | `111` | **`121`** |
| Members | `52` | `112` | **`122`** |
| Loans | `53` | `113` | **`123`** |
| Phone size | `60` to `63` | — | **`124` to `127`** |

`130` and `131`: the test backend stopped and back, during the real outage test.

*Still to take:* a recording of the working demonstration.

---

## 8. Docker and cross-platform installation experiences

**George's Windows computer: DONE, December 6.** Docker installed, Asha's backend running, all tests passing. **Asha's Mac account: received December 7,** at the end of this section. The professor asks specifically about Mac versus Windows, Docker, and shortcomings in the README.

**Before** (checked December 4): Windows 11 Home, 64-bit; virtualization on; WSL 2 not installed; no Docker.

**What George did on Windows** (reported by George; installed by hand)

| Step | What happened |
|---|---|
| 1 | Installed WSL from an administrator terminal (`wsl --install --no-distribution`). Version 3.0.5. |
| 2 | **Restarted Windows.** One restart, required. |
| 3 | Confirmed the default WSL version is 2 and checked for updates. |
| 4 | Installed Docker Desktop 4.101.0 with `winget`. |
| 5 | **Error:** PowerShell said the `docker` command was not recognized. |
| 6 | **Resolution:** closed PowerShell and opened it again. |
| 7 | `docker run --rm hello-world` succeeded. |
| 8 | Docker Desktop showed the engine running. |

**The error, explained for the class.** Docker was installed correctly. The installer adds Docker's folder to the list of places Windows looks for commands, but a terminal reads that list only once, when it opens. The window that was open during the installation never saw the change. A new window did. It cost a few minutes and looks like a failed installation to anyone who has not met it before.

**It happened twice.** When the installation was verified from the AI-assisted development session, which had also been open since before the installation, the first check failed with the same message. Reloading the list fixed it. The same lesson, reproduced by a different route on the same day.

**Independently verified after the installation** (December 6)

| Check | Result |
|---|---|
| Docker | 29.10.1, client and engine |
| Docker Compose | v5.8.1 |
| Engine | Running Linux containers on the WSL 2 kernel |
| `hello-world` | Ran and printed "Hello from Docker!" |
| WSL | 3.0.5; default version 2 |
| Ports the project needs (8000, 5432, 5173) | Free |

**Windows versus Mac.** On Windows, Docker needed a second system installed first (WSL 2), administrator rights, and a restart. **On the Mac, nothing:** Docker Desktop was already installed and includes its own Linux virtual machine (Asha's account, below). The comparison is the point the professor asks for.

**To record on each computer**

| Record | George (Windows) | Asha |
|---|---|---|
| Operating system and version | Windows 11 Home | macOS 27.2.1, Apple silicon (Asha) |
| Steps actually taken to install Docker | Eight steps, above | None for this project: Docker Desktop was already installed and running (Asha) |
| How long it took, start to "hello-world" | *Not recorded.* | Not applicable |
| Restarts needed | One | None recorded |
| Anything that failed, with the exact message | `docker` "is not recognized as the name of a cmdlet, function, script file, or operable program". Fixed by a new terminal. | None recorded (Asha) |
| Time from `git clone` to the backend answering | **About 50 seconds** (clone under 1 s; `docker compose up --build` 30 s; healthy at 32 s) | Fresh clone in a separate project: healthy in 11 s (Asha) |
| Time for the first `docker compose` start (image download, build, loading `books.csv`) | **30 seconds,** including downloading the base images | 17 s with images already downloaded (from the backend's records) |

**Running Asha's backend on Windows** (December 6, times from the clock)

| Time | Step | Result |
|---|---|---|
| 14:59:03 | `git clone` into the sister folder | Under one second |
| 14:59:21 | `docker compose up --build -d` | 30 seconds |
| 14:59:53 | Health check | `"status":"ok"`, `"books":10000` |
| 15:00:21 | 164 Module 6 tests | All passed, 30.54 s |
| 15:00:54 | 59 Module 4 tests, typed into Git Bash | **Failed to start** (see below) |
| 15:01:07 | The same command in PowerShell, as the README says | All passed, 5.97 s |

**Two minutes from nothing to a verified backend, on a computer and operating system the backend had never run on.**

| | Asha's Mac | George's Windows computer |
|---|---|---|
| Processor type | Apple silicon (arm64) | Intel-compatible (amd64) |
| What Docker needed first | Nothing extra | WSL 2, administrator rights, one restart |
| Docker Desktop, Engine | 4.90.0, 29.7.2 | 4.101.0, 29.10.1 |
| Tests | 223 passed | 223 passed |

**Why it was this smooth: decisions in Asha's backend** (from the repository; told by Asha below, under "Reproducibility and portability by design")

- No shell scripts start the container, so Windows line endings cannot break it.
- Git is told to keep line endings the same on every computer.
- No environment file, no Python, and no dataset download are needed. Docker and Git are enough.
- The images exist for both processor types.

**The one failure, and whose it was.** The README says to use PowerShell on Windows. The AI assistant typed the second test command into Git Bash, which rewrote the folder name `/app/module4` into a Windows path, and Docker refused it. Typed into PowerShell, as written, it passed. The backend was not at fault; the instruction had not been followed.

**README shortcomings: what can honestly be said**

The Windows instructions worked exactly as written, with nothing guessed. Three additions would help the next Windows user:

- [x] Followed exactly as written, the Windows instructions worked. *December 6.*
- [x] The status table said "Tested on Windows: Not yet". *Fixed in backend pull request #3 (merged December 6, 10:20 PM).*
- [x] The troubleshooting table did not mention opening a new terminal after installing Docker, the error George met. *Added in backend pull request #3.*
- [x] Nothing warned that the test command fails in Git Bash. *Added in backend pull request #3.*
- [x] A fourth point was withdrawn: a question about 23 source columns and 22 fields turned out to be answered in the backend's own `docs/API_CONTRACT.md`. *A lesson for section 6: read all of a teammate's documents before reporting a problem with them.*
- [x] Each point reported to Asha, and the README improved: all three added in backend pull request #3, credited to George. *Verified on GitHub, December 7: the backend README now has the Windows status line, the new-terminal fix, and the PowerShell warning.*
- [x] The Mac instructions: Asha's own account, below.

**Windows problems that were on the watch list, and what happened:** Docker Desktop not running (did not happen); a port already in use (did not happen: both were free); scripts failing because Git changed their line endings (did not happen: designed out); the API starting before the database is ready (did not happen: the API waits for the database).

### Asha's Mac account (final; written December 6, received December 7)

*Reproduced as Asha wrote it.*

#### Verified Mac environment

| Item | Value | Source |
|---|---|---|
| Computer | macOS 27.2.1 on Apple silicon (arm64) | `sw_vers` |
| Docker Desktop, Engine, Compose | 4.90.0, 29.7.2, v5.5.1 | `docs/TEST_RESULTS.md` |
| Prerequisite | Docker Desktop, already installed and running before the project began. Docker Desktop for Mac includes its own Linux virtual machine, so nothing else was installed. | `docs/DEVELOPMENT_LOG.md`, Step 1B |

#### Docker Compose architecture

- `db`: PostgreSQL 17, with data in the named volume `week6-library_pgdata`, not published to the host.
- `api`: FastAPI, published on `127.0.0.1:8000`. It starts only after the database's health check passes.
- Initialization is automatic and idempotent. Restarts keep the data, and `docker compose down -v` is the only way to delete it.

#### Isolation of environments

| Environment | Compose project | Port | Use |
|---|---|---|---|
| Working database | `week6-library` | 8000 | Read-only during all testing; never reset |
| Disposable test database | `week6-library-int` (Mac); `week6-library-test` (George's Windows computer) | 8001 | Every write test, reset, and outage test |
| Demonstration database | Separate project, to be agreed | To be agreed | Fresh loan dates for the 2026-12-10 demonstration |

#### Mac observations

These are single observations, not benchmarks.

| Step | Observed on the Mac |
|---|---|
| Build, base images cached | 9 s |
| First start to healthy (new volume) | 17 s; data load 0.93 s |
| Fresh clone in a separate project | Healthy in 11 s |
| Restart | Healthy in 5 to 6 s; all counts identical |
| Database outage | 503 at once; recovered within 1.3 s of the database restarting, with no API restart |
| Tests | 164 + 59 = 223 passed |

#### Mac versus Windows

| | Asha's Mac | George's Windows computer (George's record) |
|---|---|---|
| Processor | Apple silicon (arm64) | Intel-compatible (amd64), WSL 2 |
| Before Docker could run | Nothing extra | WSL 2, administrator rights, one restart |
| Docker Desktop, Engine | 4.90.0, 29.7.2 | 4.101.0, 29.10.1 |
| Backend tests | 223 passed | 223 passed, identical test names |
| Problems met | None recorded | `docker` "not recognized" in a terminal opened before installation; the Module 4 test command failed in Git Bash. Both are now documented. |

#### Reproducibility and portability by design

- No shell scripts start the container (`python -m app.main`), so Windows line endings cannot break it.
- `.gitattributes` forces LF line endings. George's checkout passed all nine Module 4 checksums.
- Pinned base images exist for both arm64 and amd64.
- Only Docker and Git are needed: no `.env`, no local Python, no dataset download.

#### What the README missed, and what changed

George followed my Windows instructions exactly and they worked, but they lacked three things. All three were added and merged in backend PR #3 on 2026-12-06, credited to George:
1. The status line still said "Tested on Windows: Not yet".
2. Troubleshooting did not cover `docker` "not recognized" right after installing Docker Desktop (fix: open a new terminal).
3. Nothing warned that the Module 4 test command fails in Git Bash (use PowerShell).

A fourth point, 23 source columns versus 22 stored fields, was withdrawn by George after reading `docs/API_CONTRACT.md`. No change was needed.

---

## 9. Backend integration and live demonstration

**The integration is complete (December 6, stages 0 to 4).** All six code commits are on `feature/backend-integration`, each reviewed by George. Merging into `main` is stage 5, after George's review and Asha's.

**What the specification settles, before any code** (read December 6 from the running backend)

- 17 operations: lists, details, add, edit, and delete for books and members; list, detail, checkout, and return for loans; a dashboard; a list of ingestion runs; a health check.
- Lists come in pages of up to 100, with totals, and the backend does the searching and sorting. This answers the ten-thousand-book question.
- The backend decides loan status, availability, and due dates. The browser does not compute them.
- Every error has one shape, with a plain-language message.
- The frontend's address is allowed directly. No development proxy is needed.
- One name changes: the interface's "inactive" member is "suspended" in the backend.
- **For the demonstration:** the sample loans' statuses move day by day, so Thursday's counts will differ from today's. Rehearse on the day.

**The plan:** `INTEGRATION_PLAN.md`, written December 6 from the actual specification and waiting for George's approval. In short: a connection check; real data on all four pages with paging and search (milestone "submittable"); then checkout and return, member operations, and book operations (milestone "complete"); then removal of the sample data, testing, and submission. `BACKEND_INTEGRATION_PROCEDURE.md` remains the record of how the backend was brought up.

**A point for the presentation.** The plan maps each of the backend's 17 operations to the frontend piece that uses it. It could be written in one sitting because the frontend's placeholder names and the backend's real names had already been set side by side in Asha's guide.

**To record during integration**

- [x] The first request from the frontend to the backend in a browser: December 6, about 15:18, `GET /api/health`, 200, 10,000 books (screenshot 40).
- [x] The date and time the frontend first showed a real book from the backend: December 6, about 15:37, "1,000 Places to See Before You Die" (screenshot 55).
- [ ] Every difference between the sample data's placeholder field names and the real ones.
- [ ] Which operations the API provides, and which the interface supports.
- [x] How ten thousand books are paged and searched, and how fast: 25 per page, searched by the backend, 14 to 34 milliseconds in the browser.
- [x] Whether the browser could reach the backend directly, or a development proxy was needed. *Directly, confirmed in the browser on December 6. No proxy.*
- [x] Each of the four findings that waited on the backend (B4, B5, B6, B8), and how it was settled. *All four resolved on December 6 and checked by the interface test against the running backend.*
- [ ] Every problem, with the exact error, who fixed it, and in which repository.
- [x] The test results before and after: 225 / 209 / 0 / 16 before integration; 247 / 240 / 0 / 7 after stage 2.

**Live demonstration: a draft to adjust once it works**

The professor asks for a *short* demonstration of the frontend running against the actual backend on localhost. Suggested length: three minutes.

1. Show two terminals: the backend running through Docker Compose, the frontend running with `npm run dev`.
2. Open the backend's documentation page (FastAPI's default address is `http://localhost:8000/docs`; confirm it): this is Asha's API. *(Asha speaks.)*
3. Open `http://localhost:5173`: the Dashboard shows real counts, and the indicator says connected. *(George speaks.)*
4. Books: real Goodbooks-10k records. Search for one title. Move to the next page.
5. One operation that changes data, chosen from what the API provides. Then show the same change in Asha's documentation page.
6. Stop the backend. The frontend says it cannot reach the server instead of going blank. Start it again.

**Protect the demonstration**

- [ ] Rehearse it on the computer that will present, the day before.
- [ ] Start Docker and both halves **before** the presentation, not during it.
- [ ] Record a short video of the working demonstration as soon as it works. If the live one fails, show the recording and say so.
- [ ] Have the "after" screenshots from section 7 in the slides either way.
- [ ] Decide in advance which computer presents, and confirm the backend runs on it.

---

## 10. Recommended speaking points

Arranged by the professor's five requirements. Names in brackets are suggestions so that **every team member takes part**; the team decides.

**Opening (30 seconds)** [George]
- Two people, two repositories, one application: a library with books, members, and loans, on the Goodbooks-10k dataset.
- George built the frontend in React and Vite. Asha built the backend in FastAPI with PostgreSQL in Docker.

**1. Demonstration** [George and Asha together]
- *Pending.* Follow section 9. Keep it short. Let the application do the talking.

**2. Who did what, and how the separation helped** [Asha, then George]
- Asha: *pending, from section 2.*
- George: the one thing both sides agreed on was the contract, the backend's `openapi.json`. George's rule from the first day was to build only from the real one: no invented endpoints, no mock backend.
- That let the frontend be designed, built, tested, and merged before the backend existed.
- Say the cost as well as the benefit: independent schedules moved all the risk to the moment the two halves met. *Then tell the class what happened at that moment.*
- The interface never pretended: "Backend not connected", labeled sample data, switched-off actions with a reason.

**3. Getting the backend running on each computer** [Asha, then George]
- *Pending, from section 8.* Mac or Windows for each; what Docker needed; how long it took; what failed.
- George, on Windows: WSL 2 had to be installed first, with a restart. Then Docker Desktop. Then the one error: "docker is not recognized", in a terminal that had been open the whole time. The fix was to open a new one. Docker was fine.
- README shortcomings: say them plainly, and say which were fixed. A README is tested by someone who did not write it.
- One finding to tell now: the plan said "start it with Docker" for days on a computer that had no Docker. Check the tools when the plan is written.

**4. GitHub collaboration, branches, pull requests, conflicts** [George, then Asha]
- Branch for every change; code and documents in separate pull requests; nothing merged without review. Seven pull requests on the frontend merged by December 4, an eighth for these notes; no branch deleted. *Use the final numbers.*
- Three documentation pull requests were corrected by review before merging. Once it was a private detail about a computer in a public file.
- Conflicts: none in the frontend repository, and why. Then the near misses, which taught more.
- The invitation that expired unnoticed. Collaboration tools only help if someone looks.
- Asha: *pending.* The backend's branches and pull requests, and anything that came up across the two repositories.

**5. What we learned** [both]
- Testing: lint and build passed for a week over two serious bugs. Interacting with the page found twenty findings in one session.
- Working with AI: sixty recorded mistakes, each with what caught it. The safeguards were a person looking at the real screen, a baseline, a review, and writing failures down.
- One lesson each. George's might be: get the real requirements before planning. *Asha's: pending.*

**Closing (20 seconds)** [whoever did not open]
- What we would do differently: agree the contract earlier, run each other's half sooner, and check the tools on day one. *Revise after integration.*

**Timing guide,** if the slot is about ten minutes: opening 0:30; demonstration 3:00; who did what 1:30; backend on each computer 1:30; GitHub 1:30; lessons 1:30; closing 0:20. *Confirm the allowed length.*

---

## Still to gather before December 10

- [ ] Everything marked PENDING above.
- [ ] Asha's review of what these notes say about the backend and about Asha.
- [ ] Docker installation notes from both computers, written as it happens.
- [ ] The first-real-data screenshot, and the full "after" set.
- [ ] A recording of the working demonstration.
- [x] iPhone results (`INTEGRATION_TESTING_CHECKLIST.md`, section 11). *December 6: visual checks, B7 and B12 found, fixed, and verified on the device. The interaction and accessibility checks are **not yet performed**.*
- [x] A demonstration script, speaking split, and backup recording plan: `MODULE8_PRESENTATION_PLAN.md`. *December 6.*
- [x] The final numbers (December 7): **frontend** 19 pull requests (#1 to #18 merged; #19, the final documentation record, merged with George's authorization), 20 branches, none deleted; **backend** 3 pull requests, all merged; tests from a fresh clone 266 / 260 / 0 / 6, and 320 / 314 / 0 / 6 with writes; backend 223 / 223. Open findings: B10, B11, A9, A10, A11 (need a device, a person, or a real contrast theme) and B13, B14 (known, non-blocking). *The deck's slides 13 and 14 still say "not yet merged" and "16 merged (2 open)": to update.*
- [ ] The allowed length of the presentation.
- [ ] Each team member's upload to Canvas before 5:30 PM on December 10.
