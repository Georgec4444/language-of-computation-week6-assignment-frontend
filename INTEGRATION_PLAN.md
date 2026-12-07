# Frontend and Backend Integration Plan

**Course:** MSAI-5523, Language of Computation, Lipscomb University
**Project:** Module 6 library application (books, members, loans)
**Written:** December 6, 2026, for George's approval. **No application code has been written from this plan yet.**
**Due:** Module 6 on Wednesday, December 9, 11:59 PM. Module 8 presentation on Thursday, December 10, 5:30 PM.

## What this plan is built on

| Source | State |
|---|---|
| The backend's running specification, `http://localhost:8000/openapi.json` | Read December 6 from the backend running on George's Windows computer: OpenAPI 3.1.0, 17 operations, 24 schemas. Identical to `docs/openapi.json` in the backend repository at commit `473c12f`. |
| The backend's `docs/FRONTEND_INTEGRATION.md`, `docs/API_CONTRACT.md`, and `docs/BUSINESS_RULES.md` | Read December 6. Where a statement was checked against the running backend, the third part of the December 6 journal entry says so. |
| The frontend on `main` | Baseline 225 results: 209 passed, 0 failed, 16 observations. |

**Rules that do not change.** Every request in this plan exists in the specification. Nothing is invented. Asha's repository is not modified. If the specification and this plan ever disagree, the specification wins and the plan is corrected. Work happens on a feature branch, George reviews each stage in a real browser before it is committed, and code and documentation go in separate pull requests.

**Read first, then write.** Until stage 3, the frontend only reads. The first request that changes data is sent only after George approves stage 3, because the database is also the demonstration database (see "Decisions for George").

---

## 1. Endpoints and the frontend pieces that use them

All 17 operations in the specification. Base address `http://localhost:8000`.

| # | Operation | Used by | Stage | Priority |
|---|---|---|---|---|
| 1 | `GET /api/health` | `BackendStatus` (the connection indicator in the layout) | 1 | Required |
| 2 | `GET /api/dashboard` | `DashboardPage`: the four stat cards | 2 | Required |
| 3 | `GET /api/books` | `BooksPage`: list, search, paging. Also the book picker in the checkout form (`available=true`). | 2, 3 | Required |
| 4 | `GET /api/books/{book_id}` | `BooksPage`: opened when Edit is chosen, to read `editable_fields` and `deletable` | 3 | Operations |
| 5 | `POST /api/books` | `BookForm` (add) | 3 | Operations |
| 6 | `PATCH /api/books/{book_id}` | `BookForm` (edit) | 3 | Operations |
| 7 | `DELETE /api/books/{book_id}` | `BooksPage` with `ConfirmDialog` | 3 | Operations |
| 8 | `GET /api/members` | `MembersPage`: list, search, paging. Also the member picker in the checkout form (`status=active`). | 2, 3 | Required |
| 9 | `GET /api/members/{member_id}` | `MembersPage`: opened when Edit or Remove is chosen, to read `deletable` | 3 | Operations |
| 10 | `POST /api/members` | `MemberForm` (add) | 3 | Operations |
| 11 | `PATCH /api/members/{member_id}` | `MemberForm` (edit), and Suspend / Reactivate | 3 | Operations |
| 12 | `DELETE /api/members/{member_id}` | `MembersPage` with `ConfirmDialog` | 3 | Operations |
| 13 | `GET /api/loans` | `LoansPage`: list, tabs with counts, search, paging | 2 | Required |
| 14 | `GET /api/loans/{loan_id}` | Not needed: the list and the responses to checkout and return carry everything shown | — | Not used |
| 15 | `POST /api/loans` | `CheckoutForm` | 3 | Operations |
| 16 | `POST /api/loans/{loan_id}/return` | `LoansPage`: "Mark returned" with `ConfirmDialog` | 3 | Operations |
| 17 | `GET /api/ingestion/runs` | Optional: one line on the Dashboard about the data load | 6 | Optional |

**"Required" and "Operations".** The official instructions require a library application with books, members, and loans on the Goodbooks-10k data, integrated from the actual specification. They name no required operations. So stage 2, real data on all four pages with paging and search, is what must exist. The team's goal is to support the operations the API provides, so stage 3 follows directly and is expected to be completed; it is the part to trim if time runs out.

**New code, all in the frontend**

| New piece | Purpose |
|---|---|
| `.env.example` with `VITE_API_BASE_URL=http://localhost:8000` | The address is configuration, not typed into the code. The real `.env` is not committed. |
| `src/api/client.js` | One function that sends a request, reads JSON, and turns every failure into one error shape: the backend's `{"error": {"code", "message", "details"}}`, or "cannot reach the server" when the request never arrives. |
| `src/api/books.js`, `members.js`, `loans.js`, `dashboard.js` | One small function per operation in the table above, and nothing else. |
| `src/hooks/useApi.js` (or similar) | Loading, error, and data for a request; cancels a request that has been overtaken by a newer one. |
| `src/components/Pagination.jsx` | Previous, Next, "Page 3 of 400", and the total. |
| `docs/openapi-473c12f.json` | The specification the integration was built from, with the backend commit in its name. |

No new packages are needed. The browser's own `fetch` is enough.

---

## 2. Field mappings and terminology corrections

Placeholder names come from `src/data/sampleData.js`. Real names come from the specification.

**Books**

| Interface today | Real field | Change needed |
|---|---|---|
| `id` | `book_id` | Row keys and button names use `book_id` |
| `title` | `title` | None. Titles are long and often carry the series; the table already wraps |
| `author` | `authors` | One text field that may hold several names. The form label becomes "Authors" |
| `isbn` | `isbn_13`, `isbn_10` | Show `isbn_13`, or `isbn_10` when there is no ISBN-13, or a dash when there is neither. The form sends one field, `isbn` |
| `year` | `publication_year` | Whole number, negative for BCE, empty for unknown. **`formatYear` changes "BC" to "BCE"** and shows "Unknown" for empty (finding B4) |
| `available`, `total` | `available_copies`, `total_copies` | Names only. Computed by the backend |
| — | `source` | `"csv"` books are read-only: no Edit or Delete is offered for them |
| — | `language_code`, `average_rating`, `small_image_url` | Not shown in the required stages. Cover images are optional (stage 6) |

**Members**

| Interface today | Real field | Change needed |
|---|---|---|
| `id` | `member_id` | |
| `name` | `full_name` to show; `first_name`, `last_name` in the form | **The form's single "Full name" field becomes two fields** |
| `email` | `email` | Stored in lower case by the backend |
| `memberSince` | `member_since` | |
| `activeLoans` | `active_loans`, plus `overdue_loans` | Show overdue beside active when it is above zero |
| `status`: `active` / `inactive` | `status`: `active` / **`suspended`** | **"Inactive" becomes "Suspended" everywhere:** label, badge, any filter |
| — | `phone` | Optional field added to the form and the card |

**Loans**

| Interface today | Real field | Change needed |
|---|---|---|
| `id` | `loan_id` | |
| `bookTitle` | `book.title` (also `book.authors`, `book.book_id`) | |
| `memberName` | `member.full_name` (also `member.email`) | |
| `checkedOut`, `due`, `returned` | `checked_out_on`, `due_on`, `returned_on` | |
| `status` | `status`: `on_loan`, `due_soon`, `overdue`, `returned` | None: the same four values |
| — | `days_overdue` | Shown beside an overdue due date |

**Other corrections**

- **"Today" is the server's.** The loans list, members list, and dashboard return `as_of`. Anything that mentions today uses it, not the browser's clock.
- **Loan status and availability are never worked out in the browser.** `matchesFilter` and the status logic in `LoansPage` are removed.
- **The checkout form loses its due-date field.** It shows "Due in 14 days" as read-only text (finding B8).
- **The development proxy plan is retired.** The backend allows `http://localhost:5173` and `http://localhost:4173` directly. `vite.config.js` is not changed.

---

## 3. Paging and search for ten thousand books

**How the backend does it** (from the specification): `page` starts at 1; `page_size` is 1 to 100, default 25; the response carries `items`, `page`, `page_size`, `total`, `total_pages`. `q` searches on the server, up to 200 characters, every word must match. `sort` and `order` are available.

**How the Books page will use it**

| Behavior | Design |
|---|---|
| Page size | 25, the backend's default. One request per page; the browser never holds ten thousand books |
| Moving between pages | `Pagination` under the table: Previous, Next, "Page 3 of 400", "10,000 books" |
| Search | The existing search box sends `q` to the backend. The request waits about 300 milliseconds after the last keystroke, and a newer search cancels an older one, so answers cannot arrive out of order |
| A new search | Returns to page 1 |
| Result count | "Showing 26 to 50 of 10,000 books", announced politely to screen readers when it changes |
| No results | The existing "No matching books" empty state, with the search text |
| Sorting | The backend's default, by title. Column sorting is optional (stage 6) |
| After a change to the data | The current page is requested again, so the list always shows what the backend holds |

Members and Loans use the same `Pagination` and the same search behavior. With 6 members and 10 loans they fit on one page today, but the code does not assume that.

**Findings this settles:** B5 (search limits) is resolved by the backend's search: hyphenated ISBNs, words from different fields, and years all work. The interface's own `matchesQuery` is removed from these pages. One limit remains and is stated in the interface's search hint only if it causes confusion: accents must be typed ("Brontë").

---

## 4. Stages, in priority order

Each stage ends with the same four checks: lint, build, the interface check, and George looking at the result in a real browser. Nothing is committed until George has reviewed the stage.

### Stage 0. Preparation (about 30 minutes)

- [x] George approves this plan. *December 6, by merging pull request #11.*
- [x] Confirm the backend is running and healthy; confirm the frontend baseline (225 / 209 / 0 / 16). *December 6.*
- [x] Create `feature/backend-integration` from `main`. *December 6, at `412a530`.*
- [x] Save the specification as `docs/openapi-473c12f.json`. *Done; not yet committed.*
- [x] Add `.env.example`; confirm `.env` is ignored by Git. *Done; not yet committed.*

### Stage 1. The connection (about 1 hour) — Required

- [x] `src/api/client.js`, with the one error shape. *Built December 6; not yet committed.*
- [x] `BackendStatus` asks `GET /api/health` and shows one of three states: connected (with the number of books), cannot reach the server, or checking. `BACKEND_CONNECTED` stops being a fixed value in a file.
- [x] First proof in a real browser: one request from `http://localhost:5173` succeeds with no security error in the console. *This is the check that could only be done from the command line on December 6.*
- [x] With the backend stopped, the indicator says so and the pages do not go blank. *Tested with a simulated outage inside the test browser, so the containers were not stopped. A real stop is in George's manual checks.*

### Stage 2. Real data on every page (about 4 hours) — Required

*Built and tested December 6 (about 30 minutes including testing). Waiting for George's review before commit.*

Order: Dashboard (smallest, proves the pattern), Books (the hardest), Loans, Members.

- [x] **Dashboard:** the four cards from `GET /api/dashboard`: `books.titles`, `members.total`, `loans.active`, `loans.overdue`. The project checklist on the page is updated to the real state.
- [x] **Books:** list, paging, and search as in section 3. BCE and unknown years shown correctly.
- [x] **Loans:** list from `GET /api/loans`; the four tabs send `status=all`, `active`, `overdue`, `returned`; the tab counts come from the response's `counts`, which follow the search text (finding B6).
- [x] **Members:** cards from `GET /api/members`; "Suspended" label; phone and overdue count.
- [x] Every page shows `LoadingIndicator` while waiting, `ErrorMessage` with "Try again" on failure, and `EmptyState` when the backend returns nothing.
- [x] The sample-data banner and the "Sample data / Empty state" switch are removed from these pages.
- [x] Actions that change data stay switched off, with their visible reason, until stage 3.

**Milestone A, "submittable".** At the end of stage 2 the application shows the real Goodbooks-10k data on all four pages, from the actual specification, with paging and search. Requirements R6 and R9 are met. **This is committed, pushed, and could be merged and submitted as it stands.** Target: end of Monday, December 7.

### Stage 3. Operations that change data (about 4.5 hours) — Operations

Needs George's go-ahead on the data question below. In this order, most central to a library first, so that trimming removes the least important:

**3a. Loans: check out and return (about 1.5 hours)**

*Built and tested December 6 (about 20 minutes, including three test runs that made real transactions). Waiting for George's review before commit. Records created by testing: member 7 and loans 11 to 13, all returned (`presentation-evidence/stage-3a-real-transactions.md`).*
- [x] Checkout form: a search box for the book (`GET /api/books?q=…&available=true&page_size=10`) and one for the member (`GET /api/members?q=…&status=active`), replacing the two drop-down lists that cannot hold ten thousand books. Sends `book_id` and `member_id` only.
- [x] The four refusals the backend can give (member not active, limit of five reached, already borrowing this book, no copy available) are shown in the form, in the backend's own words.
- [x] "Mark returned" asks for confirmation, sends the return, and refreshes the list and counts.

**3b. Members: add, edit, suspend, remove (about 1.5 hours)**

*Built and tested December 6 (about 10 minutes of building, 15 of testing). Real changes tested only in the isolated test database (`presentation-evidence/isolated-test-database.md`). Waiting for George's review before commit.*
- [x] Add and edit with `first_name`, `last_name`, `email`, `phone`.
- [x] Suspend and Reactivate through `PATCH` with `status`.
- [x] Remove is offered only when the member's detail says `deletable`. When the backend refuses because of loan history, the message offers "Suspend instead".

**3c. Books: add, edit, delete (about 1.5 hours)**

*Built and tested December 6 (about 2 minutes of building, 15 of testing and correcting). Real changes tested only in the isolated test database. Waiting for George's review before commit.*
- [x] Add: `title`, `authors`, optional `isbn` and `publication_year`.
- [x] Imported books show no Edit or Delete, with one visible sentence saying that imported catalog records are read-only.
- [x] For books added through the application: Edit opens the detail and enables only the fields in `editable_fields`; Delete is offered only when `deletable` is true.

**In all three:** the form stays open with what was typed when the backend refuses; each 422 message is placed beside the field it names; the submit button shows it is working and cannot be pressed twice; after success the list is refreshed and focus returns to a sensible place.

**Milestone B, "complete".** Target: end of Tuesday, December 8.

### Stage 4. Clean-up and testing (about 3 hours) — Required

*Done December 6 (16:56 to 17:16, about 20 minutes). Committed as `c319f11`. See the tenth part of the December 6 journal entry and the final readiness report in `SUBMISSION_READINESS.md`.*

See sections 6 and 7.

### Stage 5. Documents, merge, submission (about 1.5 hours) — Required

See section 9.

### Stage 6. Optional enhancements — only if stages 0 to 5 are finished

None of these is required by the official instructions. In order of value: book cover images; column sorting; a filter for available books; the ingestion-run line on the Dashboard; 16-pixel form text for iPhone (finding B11); the remaining high-contrast items (A11).

---

## 5. Loading, errors, validation, and accessibility

**Loading.** Every request shows `LoadingIndicator` in the place the data will appear, with words as well as a spinner. While a list is being refreshed its region is marked busy. A list that is already on screen stays visible, dimmed, while the next page loads, so the page does not jump.

**Errors.** The backend's errors always have one shape, so one piece of code reads them all.

| What happened | What the interface does |
|---|---|
| The request never arrived (backend stopped) | `ErrorMessage`: "Cannot reach the library server", with "Try again". The indicator in the layout changes too |
| 503 | The same message. The backend recovers by itself |
| 404 | "This record no longer exists", and the list is refreshed |
| 409 | The backend's own `message`, in the form or beside the action. For a member with loan history: "Suspend instead" |
| 422 | Each entry of `details` is shown beside the field it names. The form stays open with what was typed |
| 500 | A general failure message. No technical text is shown |

**Validation.** The backend is the authority. The interface adds only what prevents an obviously pointless request: required fields marked and checked before sending; the email field typed as email; the year field accepting a whole number. It does not re-implement the ISBN rules or the loan rules; it shows what the backend says.

**Accessibility.** Everything fixed in findings A1 to A8 must still hold. New work:

- [x] Errors are announced (`role="alert"`); a field's error is tied to the field so a screen reader reads it with the label. *Checked.*
- [x] After a failed submission, focus moves to the first field with an error. *Checked for every form.*
- [x] The result count is announced politely when a search or page changes. *Checked.*
- [x] `Pagination` is a named navigation region; Previous and Next are real buttons, switched off at the ends, and reachable by keyboard. *Checked.*
- [ ] The search-backed pickers in the checkout form work with the keyboard alone and announce how many matches there are.
- [ ] Row buttons stay named for their row ("Edit: The Hobbit"), now with real titles. Long real titles must not break the layout at 320 pixels.
- [x] Every confirmation uses `ConfirmDialog`: focus starts on Cancel; Escape cancels. *Checked.*
- [x] Color is never the only signal: statuses keep their words. *Statuses keep their words.*

---

## 6. Removing the temporary pieces

Done in stage 4, after the real data is working, so there is always something on screen.

| Piece | Action |
|---|---|
| `src/data/sampleData.js` | Deleted. A search of the code must find no remaining import |
| `SampleDataBanner` and `PreviewToggle` (`PreviewControls.jsx`) | Deleted |
| `DisabledAction` and `DisabledActionsNote` | Deleted once every action it stands in for is real. If stage 3 is trimmed, it stays for exactly the actions not yet built, with a truthful reason |
| `BACKEND_CONNECTED`, `BACKEND_STATUS`, `DISABLED_REASON` in `src/config/backend.js` | Replaced by the live health check |
| "Awaiting backend" wording in `FormPanel` and on the Dashboard | Removed |
| `src/pages/ComponentPreviewPage.jsx` and its route | Deleted: the pieces it previews are now used on real pages |
| `matchesQuery` and `matchesFilter` | Removed where the backend now does the work |
| The Dashboard's project checklist | Updated to the real state, or removed. *George to choose.* |
| "Vite proxy plan" in `BACKEND_INTEGRATION_PROCEDURE.md` | Marked as not needed, with the reason |

---

## 7. Testing

### Automated

**The existing interface check (`npm run test:ui`).** It was rewritten on December 4 to read records from the page, so most of it should survive real data. What must change:

| Area | Change |
|---|---|
| Needs the backend running | The script first asks `GET /api/health` and stops with a clear message if the backend is not there |
| Sample-data checks | Removed: the banner, the preview switch, "Showing 8 of 8 sample books" |
| Preview-page checks (12) | Removed with the page; the same pieces are checked where they are really used |
| Search checks | Expectations come from the backend: the script asks the API the same question and compares the total with what the page shows |
| New: paging | Next and Previous change the rows; the last page has no Next; a search returns to page 1 |
| New: loans tabs | Each tab's count equals the backend's `counts`, with and without search text |
| New: Dashboard | The four numbers equal `GET /api/dashboard` |
| New: backend stopped | *Not automated:* the script must not stop George's containers. Done by hand |
| The nine observations tagged "needs the backend" | Each becomes a real check or is closed with its finding (B4, B5, B6, B8) |

**Read-only by default.** The automated check sends no request that changes data, so it can be run at any time without touching the demonstration database. Checks of add, edit, delete, checkout, and return run only when asked for (`--write`), create their own clearly named records, and remove them again. **One limit:** a loan can never be deleted, so a checkout test leaves a returned loan behind. That mode is used only before a database reset.

**Also:** lint and build after every stage; the production build (`npm run preview`, port 4173, which the backend also allows); and the backend's own 223 tests once more at the end, to show the backend was not disturbed.

### Manual, by George, in a real browser

- [x] Each page loads real data; nothing says "sample". *Automated, December 6.*
- [ ] Books: page forward and back; search a title, an author, a year, an ISBN with hyphens; a search with no results.
- [x] The Epic of Gilgamesh shows "1750 BCE"; a book with no year shows "Unknown". *Automated.*
- [ ] Loans: each tab; counts change with the search text.
- [ ] Check out a book; see availability fall; return it; see it rise.
- [ ] Try each refusal: a suspended member; a sixth loan; the same book twice.
- [ ] Add a member with an email already in use; see the message beside the email field.
- [ ] Add a book, edit it, delete it. Confirm an imported book offers neither Edit nor Delete.
- [x] Stop the backend (`docker compose stop api`): the interface says it cannot reach the server. Start it again: "Try again" recovers. *Done on the test backend, December 6: recovered without reloading.*
- [ ] Keyboard only: reach and use every new control.
- [ ] Phone-width window: paging and the checkout pickers fit.
- [x] No errors in the browser console throughout. *0 in every automated run.*

### With Asha

- [ ] Asha runs the frontend on the Mac against the backend, from the frontend README, and reports what did not work as written. *The same test George gave Asha's README, in the other direction.*

---

## 8. Time

| Stage | Work | Estimate | Priority |
|---|---|---|---|
| 0 | Preparation | 0.5 h | Required |
| 1 | The connection | 1 h | Required |
| 2 | Real data on four pages, paging, search | 4 h | Required |
| | **Milestone A: submittable** | **5.5 h** | |
| 3a | Loans: checkout and return | 1.5 h | Operations |
| 3b | Members: add, edit, suspend, remove | 1.5 h | Operations |
| 3c | Books: add, edit, delete | 1.5 h | Operations |
| | **Milestone B: complete** | **10 h** | |
| 4 | Clean-up; interface check updated; manual testing | 3 h | Required |
| 5 | Documents, pull request, merge, Canvas | 1.5 h | Required |
| | **Module 6 total** | **About 14.5 hours** | |
| F | Presentation evidence, rehearsal with Asha | 1.5 h | Module 8 |
| 6 | Optional enhancements | Only if time remains | Optional |

These are estimates. The actual times go in the journal beside them. The last estimate, for getting the backend running, was 30 to 60 minutes, and the work took two. That does not make these estimates generous: that phase ran other people's finished work, and these stages write new code.

**Suggested days**

| Day | Work | Hours |
|---|---|---|
| Monday, December 7 | Stages 0, 1, 2. Milestone A committed and pushed | 5.5 |
| Tuesday, December 8 | Stage 3. Stage 4 begun | 6 |
| Wednesday, December 9 | Stage 4 finished. Stage 5. **Submitted by early evening, not at 11:59 PM** | 3 to 4 |
| Thursday, December 10 | Rehearsal on the day; upload before 5:30 PM | 1.5 |

**If time runs short, cut in this order:** stage 6 (all of it); 3c books add, edit, delete; 3b member remove; 3b member add and edit. Checkout and return are cut last. Stages 2, 4, and 5 are not cut. Anything cut stays visibly switched off with a truthful reason, and is listed in the README.

---

## 9. GitHub, Canvas, and presentation readiness

**GitHub**

- [x] All integration work on `feature/backend-integration`, in reviewed commits, one per stage at least. *Six commits, stages 0 to 4.*
- [ ] Code pull request, reviewed by George. Asha invited to review it: *the first review by a second person in this repository.*
- [ ] Documentation in its own pull request, reviewed for accuracy, completeness, and privacy.
- [ ] Both merged into `main`. No branch deleted.
- [ ] `main` on GitHub runs from a fresh clone: `npm install`, `npm run dev`, with the backend running. *Tested from a second folder, not assumed.*
- [x] README rewritten for a reader arriving from Canvas: what it is, how to start the backend (pointing to Asha's README), how to start the frontend, what works, what does not. *In documentation pull request #17.*
- [ ] Both collaborator invitations accepted (requirement R7). *Both were still pending when this plan was written.*
- [ ] No `.env`, no private details, and nothing copied from the backend repository except the dated specification file.

**Canvas (due Wednesday, December 9, 11:59 PM)**

- [ ] Both repository links, one per line:
  - `https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend`
  - `https://github.com/AshaAbdulkadir/language-of-computation-week6-assignment-backend`
- [ ] Both open in a private browser window, proving they are public.
- [ ] `SUBMISSION_READINESS.md`: every requirement R1 to R12 marked met, with its evidence.
- [ ] George and Asha each confirm what the other is submitting.

**Presentation (Thursday, December 10, 5:30 PM)**

- [x] "After" screenshots of all four pages on real data, at the same window size as the "before" set (1920 by 940). *Screenshots 120 to 127.*
- [x] The moment of the first real book on screen: time and screenshot. *December 6, about 15:37.*
- [ ] A short recording of the working demonstration, as soon as it works.
- [ ] Sections 2, 8, and 9 of `MODULE8_PRESENTATION_NOTES.md` completed; Asha's own account added.
- [ ] Final numbers: tests on both sides, findings fixed and open, pull requests in both repositories.
- [ ] A rehearsal with Asha on the computer that will present, on the day, with the database in the state it will be shown in.
- [ ] Each team member uploads the file to Canvas before 5:30 PM.

---

## Decisions for George

*George's answers, December 6: 1, approved. 2, use the existing database; never delete or reset it without George's explicit approval. 3, hide Edit and Delete for imported books, with an explanation. 4, remove the project checklist at clean-up. 5, Asha reviews the integration pull request before the final merge. 6, decided after joint testing.*

| # | Decision | Recommendation |
|---|---|---|
| 1 | **Approve this plan,** or change it. | |
| 2 | **Test data.** The backend's database is also what will be shown on Thursday. Anything added while building stays in it, and loans can never be deleted. Also, by Asha's own note, the sample loans' statuses drift each day. | Build and test freely on the current database. **Reset it once, on the morning of the presentation,** with `docker compose down -v` and `docker compose up`, which gives a clean set with fresh dates. That command deletes all data, so it is run only by George or on George's explicit instruction, never as a side effect. Confirm with Asha that the reset is the intended way. |
| 3 | **Edit and Delete for imported books.** The backend makes the ten thousand imported books read-only. | Hide Edit and Delete for them and say why in one sentence, instead of showing buttons that always fail. |
| 4 | **The Dashboard's project checklist** (the "2 of 5 steps" card). | Remove it at clean-up: it describes the project, not the library, and it will read oddly in the demonstration. |
| 5 | **Asha's review of the code pull request.** | Ask for it. It is collaboration evidence the professor asks about, and Asha knows the API best. |
| 6 | **Who presents from which computer.** | Decide by Tuesday, so the rehearsal can be on that computer. |
