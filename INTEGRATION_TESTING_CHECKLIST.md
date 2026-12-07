# Frontend Testing Checklist for Backend Integration

**Project:** Module 6 library application (books, members, loans), MSAI-5523, Lipscomb University
**Created:** November 30, 2026
**Status:** Integration not started. The frontend is at a checkpoint, waiting on the backend repository and its `openapi.json`.

## How to use this checklist

Work through it from top to bottom when the frontend is connected to the real backend. Tick a box only after the check has actually been run, and write the date and result next to anything that fails.

This checklist names **no endpoints, field names, or status codes of its own**. Wherever a check depends on how the backend behaves, it says "per `openapi.json`". The backend's own specification is the source of truth, and the blanks get filled in from it.

Record every run in `DEVELOPMENT_LOG.md`.

---

## Start here: the frontend checkpoint and the order of work

**Checkpoint, November 30, 2026.** Frontend development is paused. Everything that can be built and verified without the backend is done.

| | State at the checkpoint |
|---|---|
| Test baseline | **205 results: 189 passed, 0 failed, 16 observations** |
| Observations still to verify | 9 need the backend, 6 need a real device, 1 needs human judgment |
| Findings from the November 30 test | 12 of 20 fixed, 8 open (section 8) |
| Code | Pull request #1, head commit `ad08969`, not merged. *Merged into `main` on December 4 (`7ceed30`).* |
| Backend connection | None. No API code, no endpoints, no mock backend. |

**Update, December 4, 2026 (pre-integration readiness).** The backend is expected December 5 or 6. The deadline is December 9.

| | State on December 4 |
|---|---|
| Test baseline, with the Dashboard redesign only | 212 results: 196 passed, 0 failed, 16 observations |
| Test baseline, with the later December 4 changes (also in pull request #1) | **225 results: 209 passed, 0 failed, 16 observations** on the development server. On the production build: 213 results, 197 passed, 0 failed, 16 observations, because the 12 checks of the development-only preview page are skipped there on purpose. |
| Findings | 12 fixed, 8 open, and **2 new** (A11, B11 in section 8). The Loans tab part of A11 was fixed the same day. |
| Checks that depend on particular sample records | Rewritten December 4 to read the records from the page. See section 9. |
| Loading, error, and delete-confirmation pieces | Built December 4, in pull request #1, not yet used on a page. Reviewed at `/preview/components` on the development server. |
| Wider checks done without the backend | Phone-size emulation, reduced motion, high-contrast emulation, keyboard reach, Back and Forward, browser zoom, production build (section 10) |
| Docker on the frontend computer | **Installed and verified December 6:** Docker 29.10.1, Docker Compose v5.8.1, on WSL 2. Ports 8000, 5432, and 5173 free. |
| Backend | **Running on the frontend computer since December 6**, cloned into the sister folder at commit `473c12f`. 223 of 223 of its tests pass on Windows. 17 operations. Integration guide read and compared with sections 3 and 8. |
| Collaborator invitations | Asha's to George (backend) and George's to Asha (frontend) both sent December 6. Both pending acceptance. |
| Baseline before integration | December 6, `main` at `19b088d`: 225 results, 209 passed, 0 failed, 16 observations. |
| Step-by-step procedure with commands and a time plan | `BACKEND_INTEGRATION_PROCEDURE.md` |
| iPhone checks George can run now | Section 11 |

**The order of work when the backend arrives.** Each step points to the section that holds its detailed checks. Do not skip ahead: every later step depends on the ones before it.

*Priority 1. Before changing any code*
- [x] **1.** Decide whether to merge the open pull requests, so `main` holds the interface and the checkpoint record. *Done December 4: pull request #1 merged. Integration starts on a new feature branch from `main`.*
- [x] **2.** Get the backend repository link from Asha. Clone it into a sister folder and start it with Docker, following its own README. *(Section 1)* *Done December 6: about two minutes, no Windows problem. Use PowerShell, as the README says; one command fails in Git Bash.*
- [ ] **3.** Save a copy of `openapi.json`, with the date and the backend commit it came from. *(Section 1)* *December 6: the running specification is identical to `docs/openapi.json` in the backend repository at `473c12f`. The copy goes into this repository with the first integration commit.*
- [ ] **4.** On the frontend, run `npm install`, `npm run dev`, and `npm run test:ui`. Confirm the baseline above still holds. Save `test-results/ui-check-results.json` as the "before integration" record. *(Section 9)*

*Priority 2. Understand the real API before writing to it*
- [ ] **5.** Fill in the endpoint inventory from `openapi.json`. Add nothing that is not in the specification. *(Section 2)*
- [ ] **6.** Compare the real field names with the placeholder names in `src/data/sampleData.js`. List every difference. *(Section 1)*
- [ ] **7.** Answer the open questions about paging, search, dates, loan status, availability, error format, and validation rules. *(Section 3)*
- [ ] **8.** Settle the 9 "needs the backend" observations with Asha: findings B4, B5, B6, B8, and form field names. *(Sections 8 and 9)*
- [ ] **9.** Agree how the browser reaches the backend in development. Keep the backend address in an environment variable. *(Section 1)*

*Priority 3. Connect, reading first*
- [ ] **10.** Build the API layer to match the specification exactly. Make the "Backend not connected" indicator reflect the real connection. *(Section 7)*
- [ ] **11.** Show real data on Books, then Members, then Loans, then the Dashboard counts, each with loading, empty, and error states. *(Sections 4 and 6)*

*Priority 4. Turn on changes*
- [ ] **12.** Add, edit, and delete books. Add, edit, and remove members. Check out and return loans. Show the backend's validation errors in plain words. *(Sections 5 and 6)*

*Priority 5. Clean up and verify*
- [ ] **13.** Remove the sample data, the preview switch, the sample-data notices, and the switched-off states. *(Section 7)*
- [ ] **14.** Rewrite the checks that depend on sample records to use agreed test data. Run `npm run test:ui -- --compare` against the "before integration" record. Add automated tests for the API layer. *(Section 9)*
- [ ] **15.** Judge the 6 "needs a real device" observations on a phone, and decide the 1 "needs human judgment" observation. Test in a second browser, with a screen reader, with reduced motion, and in high-contrast mode. *(Sections 8 and 10)*
- [ ] **16.** Update `README.md` and `DEVELOPMENT_LOG.md`, including what failed.

**Why reading comes before writing.** A list page that shows real records proves the connection, the field names, and the error handling all work. Turning on add, edit, and delete before that is proven would make any failure much harder to trace.

---

## 1. Before connecting

- [x] The backend repository is cloned into a sister folder next to this one. *December 6, `week6-assignment-backend`.*
- [x] Docker and Docker Compose are installed and answer on the frontend computer. *December 6.*
- [x] The backend starts with Docker by following its own README. *December 6: 30 seconds for the first start, healthy with 10,000 books.*
- [x] The backend's own tests are run on the frontend computer, and the result is recorded beside the 223 Asha reported. *December 6: 164 + 59 = 223 passed on Windows.*
- [x] Asha's integration guide is compared with sections 3 and 8 of this checklist before any code is written. *December 6: all 13 questions in section 3 are answered in the guide's section 8, and findings B4, B5, B6, and B8 in its section 7. The answers still have to be written into section 3 and the interface changed.*
- [x] The backend's interactive documentation page opens in a browser. *December 6: `http://localhost:8000/docs` answers. George to look at it.*
- [ ] A copy of `openapi.json` has been saved, with the date and the backend commit it came from.
- [ ] Every endpoint the frontend needs is listed in the table in section 2, copied from `openapi.json`.
- [ ] The real field names for books, members, and loans are written down and compared with the placeholder names in `src/data/sampleData.js`. Every difference is listed.
- [ ] The team has agreed how the browser reaches the backend in development (a backend CORS setting or a Vite dev proxy), and it works: a request from `http://localhost:5173` gets a response without a browser security error.
- [ ] The backend address is read from an environment variable, not typed into the code. A `.env.example` file documents it, and the real `.env` file is not committed.
- [ ] George and Asha have agreed how to reset or reload the database to a known set of test data.

## 2. Endpoint inventory (fill in from `openapi.json`)

*Filled in December 6 from the running specification (backend commit `473c12f`). Five more operations exist: health, book detail, member detail, loan detail, and ingestion runs. `INTEGRATION_PLAN.md` section 1 maps all 17 to the frontend.*

| What the frontend needs to do | Endpoint and method (per `openapi.json`) | Exists? | Notes |
|---|---|---|---|
| List books | `GET /api/books` | Yes | Paged (`page`, `page_size` up to 100) and searched (`q`) by the backend |
| Add a book | `POST /api/books` | Yes | Creates one copy |
| Edit a book | `PATCH /api/books/{book_id}` | Yes | Only the fields in the book's `editable_fields`; imported books are read-only |
| Delete a book | `DELETE /api/books/{book_id}` | Yes | Only when `deletable` is true |
| List members | `GET /api/members` | Yes | Paged and searched by the backend |
| Add a member | `POST /api/members` | Yes |  |
| Edit a member | `PATCH /api/members/{member_id}` | Yes | Also sets `status`: `active` or `suspended` |
| Remove a member | `DELETE /api/members/{member_id}` | Yes | Only when `deletable` is true; otherwise suspend |
| List loans | `GET /api/loans` | Yes | Returns `counts` for the tabs |
| Check out a book | `POST /api/loans` | Yes | Sends `book_id` and `member_id` only; the server sets the dates |
| Mark a loan returned | `POST /api/loans/{loan_id}/return` | Yes |  |
| Dashboard counts | `GET /api/dashboard` | Yes |  |
| Search or filtering done by the backend, if any | `q` on every list; also `year`, `available`, `status`, `member_id`, `book_id` | Yes |  |

- [ ] Anything the interface offers that the backend does not support is listed, with a decision for each: remove it from the interface, or ask for it in the backend.
- [ ] Anything the backend supports that the interface does not show is listed, with a decision for each.

## 3. Questions to answer from the specification (do not assume)

*December 6: every question below is answered in section 8 of the backend's `docs/FRONTEND_INTEGRATION.md`, and the answers on paging, search, operations, statuses, errors, and login were confirmed against the running specification. They are ticked here when the integration plan writes each answer down beside its question.*

- [ ] Does the backend return list results in pages? If so, how does the interface ask for the next page, and is a total count given? *The assignment uses the Goodbooks-10k dataset, about ten thousand books, so this decides how the Books page works. The interface must page and search through the backend in whatever way the specification provides. (Added December 4.)*
- [ ] Is search done by the backend or in the browser? *With ten thousand books, searching in the browser is only possible if every book is loaded first, which would be slow. (Added December 4.)*
- [ ] Which of the dataset's columns does the backend return for a book, and how are missing values returned? *(Added December 4.)*
- [ ] Which operations does the specification provide for books, members, and loans? *The instructions do not name required operations. The goal is to support the ones the actual API provides. (Added December 4.)*
- [ ] What format are dates in, and do they include a time zone?
- [ ] How is a loan's status decided (on loan, due soon, overdue, returned)? Does the backend send it, or does the frontend work it out from dates?
- [ ] How is a book's availability decided? Does the backend send the number of copies available?
- [ ] What does an error response look like, for each kind of error?
- [ ] Which fields are required, and what are the rules for each (length, format, allowed values)?
- [ ] What happens when deleting a book or removing a member that has loans?
- [ ] What happens when checking out a book with no copies available?
- [ ] Which ISBN forms does the backend accept and return (10 or 13 digits, with or without hyphens)?
- [ ] Does anything need a login or a key?

## 4. Reading data

Run each check on Books, Members, and Loans.

- [ ] The page shows real records from the backend.
- [ ] Every column or card field shows the right value, compared against the backend's own documentation page for the same record.
- [ ] A loading indicator shows while data is being fetched.
- [ ] With an empty database, the page shows its empty state and no error.
- [ ] Search finds the expected records.
- [ ] Loans: each filter tab shows the right records, and the counts on the tabs are right.
- [ ] Dates display correctly and are not off by one day.
- [ ] Long titles, long names, and long email addresses display without breaking the layout.
- [ ] Accented and non-English characters display correctly.
- [ ] A large number of records (per the page size in `openapi.json`) still displays and scrolls acceptably. *With about ten thousand books: the Books page opens quickly, moving between pages works, and a search returns promptly. Record the times.*
- [ ] The Dashboard counts match the real numbers of books, members, active loans, and overdue loans.

## 5. Changing data

For each action: do it in the interface, then confirm the change in the backend's own documentation page or database, then refresh the browser and confirm it is still there.

**Books**
- [x] Add a book with valid details. It appears in the list. *December 6, stage 3C, in the isolated test database; "Show this book" finds it.*
- [x] Edit a book. The change shows in the list. *December 6, stage 3C: a book never lent (all fields) and a lent one (year only).*
- [x] Delete a book. The interface asks for confirmation first, then the book is gone. *December 6, stage 3C: offered only for a book never lent; a lent book explains why it cannot be deleted.*

**Members**
- [x] Add a member with valid details. *December 6, stage 3B, in the isolated test database; confirmed in the backend's records.*
- [x] Edit a member. *December 6, stage 3B: surname changed and phone removed; confirmed in the backend's records.*
- [x] Remove a member, with confirmation. *December 6, stage 3B: removal is offered only when the backend says the member can be deleted; otherwise "Suspend instead".*

**Loans**
- [x] Check out a book to a member. The loan appears, and the book's availability changes. *December 6, stage 3A: through the interface, confirmed by the backend's records and counts, and on the Books page.*
- [x] Mark a loan returned. Its status changes, and the book's availability changes back. *December 6, stage 3A.*

**All forms**
- [x] The Save button is disabled or shows progress while a request is in flight, so a double click cannot create two records. *Checkout form and return confirmation, December 6.*
- [x] After a successful save, the form closes and a success message is shown. *Checkout and return, December 6.*
- [x] After a failed save, the form stays open with everything the user typed still in it. *Checkout form, December 6; member and book forms in stages 3B and 3C.*
- [x] Cancel discards the changes and sends nothing to the backend. *Checked for the return confirmation by comparing the backend's counts, December 6.*

## 6. Validation and errors

- [x] Each required field left blank shows a clear message next to that field. *Every form, December 6.*
- [x] Each invalid value (per the rules in `openapi.json`) shows the backend's reason in plain words, not raw technical output. *Invalid ISBN, year 0, invalid email, December 6.*
- [x] A duplicate that the backend rejects (per `openapi.json`) shows a clear message. *ISBN in use, email in use, December 6.*
- [ ] Editing or deleting a record that no longer exists shows a clear message, and the list refreshes.
- [x] Each business rule found in section 3 is tested, both the allowed case and the refused case. *Stages 3A to 3C, in the isolated test database.*
- [x] With the backend stopped, every page shows a clear "cannot reach the server" message and a way to retry. No page is blank and none spins forever. *A real stop of the test backend, December 6.*
- [ ] With a slow connection (browser developer tools, network throttling), loading indicators show and nothing can be submitted twice.
- [ ] A server error shows a clear message and does not break the page.
- [x] The browser console shows no errors during normal use. *0 in every automated run.*

## 7. Backend connection indicator and clean-up

- [x] `BACKEND_CONNECTED` in `src/config/backend.js` reflects the real connection, not a hand-set value. *Replaced by the live health check (stage 1); the file is deleted (stage 4).*
- [x] The indicator shows "connected" when the backend is reachable and "not connected" when it is stopped. *Stage 1.*
- [x] `src/data/sampleData.js` is deleted, and nothing imports it. *Stage 4.*
- [x] The "Sample data / Empty state" preview switch is removed from all three pages. *Stage 2; the component deleted in stage 4.*
- [x] The gold "Sample data for visual preview only" notices are removed. *Stage 2.*
- [x] The "Saving is disabled" notes are removed from the forms. *Stages 3A to 3C.*
- [x] Every action that was disabled (Delete, Remove, Mark returned, and the form Save buttons) now works. *Stages 3A to 3C.*
- [x] The Dashboard "Awaiting backend" placeholders are replaced with real counts. *Stage 2.*
- [x] The Dashboard "Integration progress" checklist is updated or removed. *Removed in stage 4, by George's decision.*
- [x] Every form field has a `name` attribute that matches the field name in `openapi.json`. *Checked against the specification by the test.*
- [x] The development-only preview page is deleted once its pieces are in use on real pages: `src/pages/ComponentPreviewPage.jsx`, its route in `src/App.jsx`, the `.preview-*` styles, and the "components" section of `tests/ui-check.mjs`. *(Added December 4.)* *Stage 4.*
- [x] The placeholder wording passed to the loading, error, and confirmation pieces is replaced with real wording, written from the backend's actual behavior. *(Added December 4.)* *Stages 2 to 3C.*

## 8. Known issues to fix or re-test

These were found in the interface test on November 30, 2026, before any backend existed. Each should be fixed and re-tested, or consciously accepted, before integration is called done. Details are in `DEVELOPMENT_LOG.md`.

Twelve were fixed and re-tested the same day, in three rounds: B1, B2, A1, A2, then B3, A3, A4, A5, then A6, A7, A8, B9. They stay on this list, ticked, so they are re-checked after integration.

Eight remained open on November 30. **On December 6 the four that needed the backend (B4, B5, B6, B8) were resolved and checked.** Six remain open, counting the two found on December 4; none of them needs the backend.

**Bugs and usability**
- [x] **B1.** The add/edit form opens out of view when the screen is 1520px wide or narrower and the page is scrolled down. *Fixed November 30: the form now scrolls into view and takes keyboard focus. Re-tested on all three pages at 1280px and on two at 375px.*
- [x] **B2.** Moving to another page keeps the previous page's scroll position. *Fixed November 30: a newly opened page starts at the top.*
- [x] **B3.** The Books table scrolls sideways inside its frame at some tablet and small-laptop widths. The Loans table does the same in a narrower range. *Fixed November 30: tables switch to cards based on the width of the table's own frame. Re-tested at 13 window widths from 721px to 1366px. Trade-off: with the sidebar visible, windows between about 901px and 1093px wide show cards, not a table. Re-check with real data, because longer real titles or extra columns change how much width a table needs.*
- [x] **B4.** A book's year displays differently in the table and in the edit form for years before year 1. *Resolved December 6 (stage 2): the backend sends a whole number, negative for BCE; the table shows "1750 BCE" and "Unknown". Checked against the running backend. The edit form's year applies only to books added through the library (stage 3).*
- [x] **B5.** Search limits. *Resolved December 6 (stage 2): the backend searches. ISBNs with hyphens, years, and words from two fields all find what the backend finds; checked. Dates are not searchable, by the backend's design.*
- [x] **B6.** The Loans tab counts ignore the search text. *Resolved December 6 (stage 2): the counts are the backend's, which follow the search; checked for three searches.*
- [x] **B7.** *(Needs a real device.)* On small phones the "Returned" tab is off-screen with no visual hint that the tabs can be swiped. **Confirmed on a real iPhone 17 Pro, December 6:** the tab is partly hidden upright. Emulated at the same size, 6 of its 112 pixels show. *Fix proposed (the four tabs on two rows on narrow screens), not yet made: it waits for George's approval.* **Fixed December 6 (`007b9c0`):** below 560 pixels the four tabs are shown in two rows of two; a check confirms all four are visible at 320 to 560 pixels (it failed on the old layout). *Still to verify on the iPhone.* **Verified on the iPhone 17 Pro by George, December 6, 6:13 PM:** all four tabs visible in two rows, no swiping.
- [x] **B8.** The checkout form allows a due date in the past. *Resolved December 6 (stage 2): the form has no due-date field; the server sets 14 days.*
- [x] **B9.** The browser tab title is the same on every page. *Fixed November 30: each page sets its own title, such as "Books · Library Application". Any page added during integration must set one too.*
- [ ] **B10.** *(Needs a real device.)* Truncated member emails rely on a hover tooltip. Behavior on a touch screen has not been tested. *December 6, iPhone 17 Pro: every email in George's screenshots was readable in full. Tapping a shortened address was not tried, so the tooltip on touch is still untested; narrower phones (375 points) still shorten some addresses.*

**Accessibility**
- [x] **A1.** On small screens, the Tab key reaches the menu links while the menu is closed and invisible. *Fixed November 30: the closed menu is hidden from the keyboard and from screen readers.*
- [x] **A2.** Opening a form does not move keyboard focus into it; closing it loses focus. Escape closes neither the form nor the mobile menu. *Fixed November 30: focus moves into the form and the menu when they open and returns to the button that opened them. Escape closes both.*
- [x] **A3.** Row buttons share one name ("Edit", "Delete", "Remove", "Mark returned"), so a screen reader cannot tell which row each belongs to. *Fixed November 30: each button is named for its row, such as "Edit: Pride and Prejudice". Verified by inspecting the page, not with a screen reader. Re-check with real data: the names are built from the book title and member name, so they depend on the real field names.*
- [x] **A4.** Two text colors are below the 4.5:1 contrast guideline. *Fixed November 30: "Awaiting backend" now measures 5.06:1 and switched-off row actions 5.46:1.*
- [x] **A5.** The reason an action is disabled is only shown in a hover tooltip. *Fixed November 30: a visible sentence under each list explains it, and each switched-off action is linked to that sentence. Both the sentence and the switched-off state are removed in section 7 once the backend is connected.*
- [x] **A6.** The Dashboard checklist shows done and not-done by icon and color only. *Fixed November 30: each item says "Done:" or "Not done yet:" in text for screen readers.*
- [x] **A7.** Heading levels: the Members page skips a level, and the "Page not found" screen has no main heading. *Fixed November 30. Re-check after integration: any new page or section must keep one main heading and not skip a level.*
- [x] **A8.** The keyboard focus ring is faint and would disappear in Windows high-contrast mode. There is no "skip to content" link and no reduced-motion setting. *Fixed November 30: a solid outline, a skip link as the first Tab stop, and a reduced-motion rule. Verified by inspecting the styles. High-contrast mode and the reduced-motion setting were not switched on; see section 10.*
- [ ] **A9.** *(Needs human judgment.)* Member email tooltips add six extra Tab stops with no described role.
- [ ] **A10.** *(Needs a real device.)* Some touch targets are 30 to 40px tall. All meet the 24px minimum, which is now checked automatically. Whether they are comfortable to tap is judged on a phone. *December 4: in phone-size emulation, every button and field on Books, Members, and Loans is under Apple's 44px guideline in at least one direction. The shortest are the preview switch (30px) and the row buttons (32px).* *Not yet tried on the iPhone (December 6).*

**Added December 7, 2026.** From Asha's review of pull request #18 (December 6). Asha called them R1 and R2; they are numbered B13 and B14 here, because R1 and R2 are already the names of two assignment requirements in `SUBMISSION_READINESS.md`. **Known and non-blocking, kept for future improvement** (George's decision, December 7). Neither is fixed in the submitted code.

- [ ] **B13** *(Asha's R1; found by reading the code, not yet seen on a phone).* The year field in the book form uses `inputMode="numeric"`. On an iPhone that opens the number pad, which has no minus key, yet the field's hint says to type a minus sign for BCE years. Effect: a BCE year cannot be typed on an iPhone; desktop browsers are not affected. Asha's suggested fix: remove `inputMode`, or use a text keyboard.
- [ ] **B14** *(Asha's R2; found on a Mac, Chrome).* At 320 pixels wide with macOS fonts, the page controls ("Page 1 of 401" and both buttons) do not wrap, and run 9 pixels past the screen, so Books scrolls sideways. This causes the two 320-pixel failures in Asha's Mac run. Not seen on Windows, where the suite passes. Asha's suggested fix: `flex-wrap: wrap` on `.pagination`.

**Added December 6, 2026.** Found on a real iPhone 17 Pro.

- [x] **B12.** *(Found on a real device.)* In landscape on the iPhone, the Loans table's "Actions" heading appears clipped. **Not reproduced in Edge emulation** at the same size (the table fits with room to spare). Likely cause: less usable width in Safari's landscape view and slightly wider text, so the table scrolls inside its frame. *Fix proposed (let the due-date note wrap so the table needs less width), not yet made; George's landscape screenshot would confirm the cause.* **Fixed December 6 (`007b9c0`):** the "days overdue" note is on its own line; the table now has 14.7% room to spare at 874 points (was 9.5%), and a check requires at least 10% at four landscape sizes (it failed on the old layout). *Still to verify on the iPhone.* **Partly verified on the iPhone 17 Pro by George, December 6, 6:13 PM:** the "Actions" column is fully visible sideways. The overdue date's new layout (the note on its own line) is not yet verified on the device. **Passed through physical device testing, December 6 (George, iPhone 17 Pro):** the overdue dates and red overdue notes display correctly sideways, and the "Actions" column is fully visible without clipping.

**Added December 4, 2026.** Found by emulation in Microsoft Edge. Neither has been seen on a real device or a real Windows contrast theme, and neither has been fixed.

- [ ] **A11.** *(Needs a real Windows contrast theme to confirm.)* In emulated high-contrast mode, three things lost their meaning: the Dashboard progress bar, the selected Loans tab, and the selected "Sample data / Empty state" option. *December 6: the Loans tab was fixed (December 4); the progress bar and the switch no longer exist (stage 4). Nothing known remains; confirmation on a real contrast theme is still to do.*
- [ ] **B11.** *(Needs a real iPhone to confirm.)* Every form field and the search box use 15px text. Safari on iPhone zooms the page in when a field with text smaller than 16px is tapped. This is a prediction from Safari's known behavior, not an observation. Test 3 in section 11 settles it. *Not yet tried on the iPhone (December 6).*

## 9. Regression: what already works must still work

**Final regression, December 7, from a fresh clone of `main` (`7bdf0d2`), after both merges.** Automated, in Microsoft Edge on Windows 11. These are not physical-device results.

| Run (fresh clone of `main` at `7bdf0d2`, Windows 11, Microsoft Edge 158) | Backend | Results | Passed | Failed | Observations | Console errors |
|---|---|---|---|---|---|---|
| 1. Development server, read-only | Presentation database, port 8000 | 266 | 260 | 0 | 6 | 0 |
| 2. Production build (`npm run preview`), read-only | Presentation database, port 8000 | 266 | 260 | 0 | 6 | 0 |
| 3. With real changes (`--write`) | Test database, port 8001 | 320 | 314 | 0 | 6 | 0 |
| 4. Development build, read-only | **Demonstration database, port 8002** | 266 | 260 | 0 | 6 | 0 |

No check that passed before fails now. The four pages loaded by address in every run, with "Backend connected". The real outage check and the backend's own tests were not repeated today (5 of 5 and 223 of 223 on December 6). Result files: `presentation-evidence/final-check-2026-12-07/`.

The November 30 interface test is now part of the project. With the app running (`npm run dev`), run it with `npm run test:ui`. The baseline on sample data, after twelve fixes, is **205 results: 189 passed, 0 failed, 16 observations**.

**Reading the result.** A *check* has a right answer the script can judge, so it passes or fails. An *observation* is a measurement the script cannot judge. It is not a skipped test and not a failure. Every observation carries a tag saying what it is waiting for.

| Tag | Count | Covers |
|---|---|---|
| Needs the backend | 9 | Findings B4, B5, B6, B8, and form fields that have no name attribute yet |
| Needs a real device | 6 | Findings B7, B10, A10 |
| Needs human judgment | 1 | Finding A9 |

Everything a script can judge is now a pass/fail check, and all of those pass. "0 failed" still does **not** mean no known issues remain: the 8 open findings in section 8 are the 16 observations.

- [x] Turn every observation a script can judge into a pass/fail check. *Done November 30: 14 observations became 30 checks. Five duplicates and one wrong measurement were removed.*
- [ ] Settle each of the 9 "needs the backend" observations once the API is available. For each, either fix the interface or agree with Asha that the current behavior is right, then turn it into a pass/fail check.
- [ ] Judge each of the 6 "needs a real device" observations on a phone.
- [ ] Decide the 1 "needs human judgment" observation.
- [ ] Before connecting the backend, save a copy of `test-results/ui-check-results.json` as the "before" record.
- [ ] After connecting, run `npm run test:ui -- --compare` against that copy. The "newly failing" list must be empty, or every entry in it must be explained.
- [x] Checks that depended on the eight sample books, six sample members, and seven sample loans no longer name particular records. *Done December 4: 33 results were rewritten. Each check now reads the records the page shows, works out the expected answer from them, and compares. Proven able to fail: with search deliberately broken for one run, 14 search checks failed.*
- [ ] What still depends on the preview state, and must be rewritten at integration because the interface itself changes: the "Backend not connected" label, the Dashboard placeholders and progress checklist, the sample-data notice, the "Sample data / Empty state" switch, the switched-off actions and form buttons, and the words "sample books" under each list.
- [ ] The search checks assume search works the way the browser-side search does today: any one field contains the typed text, ignoring capitals. If the backend does the searching differently (finding B5), those expectations change with it.
- [ ] The color-contrast check looks for each kind of status label (for example overdue, due soon, all on loan). If the real data has no record of some kind, that line reports "element not found". Agree test data that includes each kind (section 1).

These all passed on sample data and must still pass on real data.

- [ ] Every page loads directly from its address and after a browser refresh.
- [ ] Sidebar links, Dashboard cards, and the browser Back and Forward buttons work.
- [ ] An unknown address shows "Page not found".
- [ ] No page scrolls sideways at 1920, 1440, 1280, 1024, 900, 768, 414, 375, or 320px wide.
- [ ] No table scrolls sideways inside its frame at any window width, with or without a form open.
- [ ] Tables become labelled cards whenever their frame is too narrow, and the phone menu opens, closes, and navigates.
- [ ] Every row button has a name that identifies its row.
- [ ] Every page has its own browser tab title, exactly one main heading, and heading levels that do not skip.
- [ ] The first Tab stop on every page is the "Skip to main content" link, and it moves focus to the main content.
- [ ] Keyboard focus is shown by a solid outline on every control, including any added for real data.
- [ ] All text meets the 4.5:1 contrast guideline, including any new colors added for real data (status labels, error messages).
- [ ] Add, Edit, and New checkout forms open in view, pre-fill correctly, and close with Cancel, with X, and with Escape.
- [ ] Keyboard focus moves into a form or the phone menu when it opens and returns to the button that opened it.
- [ ] Search and the Loans filter tabs show a clear message when nothing matches.
- [ ] `npm run lint` and `npm run build` pass.

## 10. Wider checks before the Module 8 presentation

Items marked *December 4* were checked by script in Microsoft Edge on sample data. A box is ticked only where the check is complete. "Emulated" means Edge was told to behave as if a setting were on; it is not the same as the real setting or a real device.

- [ ] Decided which browsers the application must support. The table layout uses container queries, which browsers released before about 2023 do not support. In such a browser a table would not switch to cards and could overflow.
- [ ] Tested in at least one browser besides Microsoft Edge. Safari in particular: it does not give a button keyboard focus when it is clicked, so returning focus after a form closes may behave differently there. *December 4: no other desktop browser is installed on the development computer. Safari on George's iPhone is the nearest second browser (section 11).*
- [x] Browser Back and Forward return to the earlier scroll position. *December 4: scrolled Books to 260px, opened Members (starts at the top), pressed Back (Books returns at 260px), pressed Forward (Members at the top).*
- [ ] Pressing Escape while a dropdown or the date picker is open closes only that control, not the whole form. *December 4: tried by script, and the result cannot be trusted. A browser with no visible window does not show these pop-ups the way a real one does. George can settle it in under a minute: on Loans, open New checkout, open the Book dropdown with the mouse, press Escape. The form should stay open.*
- [ ] Tested on a real phone, not only a resized desktop window. Work through section 11.
- [ ] Tested with the system's "reduce motion" setting switched on: menus and forms appear without sliding or fading. *December 4, emulated: with the setting on, the phone menu is fully open within 40 milliseconds (without it, the menu is still sliding at that point), and card and progress-bar animations are off. The real Windows or iPhone setting has not been switched on.*
- [ ] Tested in Windows high-contrast mode: every control is visible and keyboard focus can be followed. *December 4, emulated: text, borders, and the focus outline are visible on the Dashboard, Books, and Loans. Three things are not: see finding A11. A real Windows contrast theme has not been switched on.*
- [x] Tested with keyboard only: every visible link, button, and field can be reached with the Tab key. *December 4: Dashboard 8 of 8, Books 25 of 25, Members 27 of 27, Loans 18 of 18. Nothing hidden receives focus. Opening and closing forms and the menu by keyboard is already covered by `npm run test:ui`.*
- [x] The page still works when the browser is zoomed to 200% and 400%. *December 4: no page scrolls sideways at 640px or 320px wide, which is what a 1280px window gives at those zoom levels.*
- [ ] Tested with a screen reader on at least one page. Listen for: each row button announcing its row, each switched-off action announcing why, and focus moving into a form when it opens.
- [ ] The production build (`npm run build`, then `npm run preview`) works against the backend, including refreshing on a page other than the Dashboard. *December 4, without the backend: the full interface test gives the same 212 results on the production build as on the development server, including loading each page directly from its address.*
- [ ] Automated tests exist for the API layer and at least one form.
- [ ] `README.md` explains how to run the frontend and backend together.
- [ ] `DEVELOPMENT_LOG.md` records the integration results, including what failed.

## 11. Physical iPhone checks (George, by hand, over Tailscale)

**Rewritten December 6, 2026**, for the integrated application. The earlier set-up (opening the development server to the Wi-Fi network) is replaced by a private Tailscale address. These checks settle the four findings that need a real phone (B7, B10, A10, B11) and the decision A9. They are also the project's first test in a second browser engine: every browser on an iPhone uses Safari's. About 30 minutes.

**Emulation already showed** (Microsoft Edge pretending to be an iPhone, 390 by 844, through the Tailscale address, December 6): all four pages load the test database's data, nothing scrolls sideways, and there are no console errors.

### How the iPhone reaches the application

| Part | Setting | Why |
|---|---|---|
| A separate copy of the app's development server | Listens on `127.0.0.1:5180` only, with a temporary configuration file kept **outside the repository** | No application code changes. Nothing on the computer's network ports. |
| Tailscale serve | `https://<this computer>.<tailnet>.ts.net:8445` → `127.0.0.1:5180`, **tailnet only** | Reachable only from devices signed in to George's tailnet. Tailscale Funnel (public exposure) is not used. HTTPS comes from Tailscale. |
| API requests from the phone | Sent to the page's own address and passed by the server to the **isolated test backend on port 8001** | On the phone, "localhost" would mean the phone. **Every change made from the iPhone goes to the test database, never to the presentation database.** |
| George's other Tailscale services | The two existing tailnet-only entries (ports 443 and 8443) | Not changed. Compared before and after; both still answer. |

The connection indicator on the phone shows the **test** database's book count (10,004 on December 6), which is how to tell it apart from the presentation data (10,000).

**Start** (both backends already running; the frontend folder; Git Bash):

```
LIBRARY_PROJECT_DIR="$(pwd -W)" LIBRARY_TAILNET_HOST="<this computer>.<tailnet>.ts.net" \
VITE_API_BASE_URL="https://<this computer>.<tailnet>.ts.net:8445" \
npx vite --config <scratch folder>/vite.iphone.config.mjs
```

The Tailscale entry, once (PowerShell): `tailscale serve --bg --https=8445 http://127.0.0.1:5180`

**Stop:** stop the server (Ctrl+C), then `tailscale serve --https=8445 off`. That removes only this entry. *Do not run `tailscale serve reset`: it would remove George's other services too.*

The exact address is George's tailnet name and is kept out of this public repository.

### The checks

**Record first:** iPhone model, iOS version, Safari version (Settings, Apps, Safari), date and time.

| # | Do this | Look for | Settles |
|---|---|---|---|
| 1 | Open the address. Look at the top bar. | "Backend connected". Tap and hold the indicator: is there any way to see the book count on a phone? (On phones the count is in a tooltip, which touch screens may not show.) | Connection on iOS |
| 2 | Open Dashboard, Books, Members, Loans, upright and then sideways. | Nothing cut off at the right; no sideways scrolling; in landscape, nothing hidden behind the notch or the Dynamic Island. | Responsive layout |
| 3 | Tap the menu button, tap a page, open the menu again and tap outside it. | It opens, navigates, and closes. | Phone menu |
| 4 | On Books, tap **Add book**, then tap the Title field. Then the Year field. | **Does the page zoom in when a field is tapped?** Does it zoom back out? | **B11** |
| 5 | On Loans, look at the filter tabs. | Can "Returned" be seen? If not, is it obvious that the tabs can be swiped? Swipe them. | **B7** |
| 6 | On Members, find an email address shown with "…". Tap it, then tap elsewhere. | Does the full address appear? Does it go away? | **B10** |
| 7 | Tap Edit, Suspend, Remove, Previous, Next, the tabs, and the menu button, several times each. | Any missed taps, or the wrong button? Most are 32 to 40 points tall; Apple suggests 44. | **A10** |
| 8 | On Members, tap through with VoiceOver *(optional)*, or just note: each email is a separate stop when using a keyboard. | Is the extra stop per member helpful (it shows the full address) or a nuisance? | **A9** (a decision) |
| 9 | On Books, search "gilgamesh", then "978-0-439-02348-1", then "rowling". Page forward and back. | Search answers within a second; "1750 BCE"; paging works with taps. | Search and paging on iOS |
| 10 | **Check out a book** (Loans, New checkout): search a book, choose it; search "UI Check", choose the test member; Check out book. | The keyboard does not hide the results list; the choice shows "Change"; the confirmation appears. *This changes the test database only.* | Checkout on iOS |
| 11 | **Return it:** Mark returned, then the confirmation's button. | The dialog fits the screen; the buttons are easy to tap; the row says "Returned". | Return on iOS |
| 12 | **Add a member**, edit the phone number, Suspend, Reactivate, Remove. Use a name starting "UI Check". | The email keyboard has "@"; the phone field shows the phone keypad; every dialog fits. | Members on iOS |
| 13 | **Add a book** with an ISBN typed with hyphens; then Delete it. | The new book's message; "Show this book" works; the delete confirmation fits. | Books on iOS |
| 14 | Open a form, then close it with Cancel, then with X. Open a confirmation and close it with Cancel. | Each closes; the page does not jump to the top. | Forms and dialogs |
| 15 | On Books, scroll to the bottom and back. | The top bar stays; nothing jumps as Safari's address bar hides and returns. | iOS layout |
| 16 | In Safari's **aA** menu, set the text to 150 %. Look at all four pages. | Nothing overlaps or is cut off. | Text size |
| 17 | Turn on Dark Mode and reload. | The page stays light and readable. | Appearance |
| 18 | Settings, Accessibility, Motion: turn on Reduce Motion. Open the menu. | The menu appears without sliding. | A8 on iOS |
| 19 | *Optional:* VoiceOver on. On Books, swipe through one row. On Loans, swipe to "Mark returned". | "Read-only" for imported books; "Mark returned: *title*, *member*" for loans. | First screen-reader test |
| 20 | Take a screenshot of each page and of the checkout confirmation. | Save them for the Module 8 presentation. | Evidence |

### Results of the first physical test (December 6, 2026)

**Device and conditions:** iPhone 17 Pro, Safari, through Tailscale over a **5G cellular connection** (not Wi-Fi). About 5:47 to 5:48 PM Central. Tested by George; reported by George.

**What George verified (visual checks only):**

| # | Check | Result |
|---|---|---|
| 1 | Connection | **Passed.** "Backend connected". |
| 2 | Layout, upright | **Passed** for Dashboard, Books, Members, and Loans: readable, responsive cards. |
| 2 | Layout, sideways | **Loans only**: the page adapts to landscape, with one finding (B12, below). The other three pages were not reported in landscape. |
| — | Numbers on screen | Dashboard: 10,004 books, 9,996 copies available, 7 members, 8 loans out. Loans: 19 in total, 11 returned, 2 overdue. **They match the test backend exactly** (checked at 17:50), and agree with each other: 10,004 − 9,996 = 8 copies out = 8 loans out. |
| 5 | B7, the "Returned" tab | **Finding confirmed on the real phone:** the tab is partly hidden upright. |
| 6 | B10, member emails | **Observation:** every email address in George's screenshots is readable in full on this phone. Tapping a shortened address was not tried, so the touch behavior of the tooltip is **not tested**. |
| 20 | Screenshots | Taken by George on the phone |

**Second physical test** (iPhone 17 Pro, 5G, about 6:13 PM, by George):

| Check | On the device |
|---|---|
| A. Loans upright: all four tabs visible without swiping (B7) | **Passed** |
| B. Loans sideways: "Actions" fully visible (B12) | **Passed** |
| B. Loans sideways: an overdue loan's date with "N days overdue" on its own line (B12) | **Passed** (checked just after 6:13 PM) |
| Connection over cellular | **Passed** |
| Numbers: 10,005 books; 21 loans, 8 out, 2 overdue, 13 returned | **Match the test backend** |

*Automated browser checks* (Edge emulation) passed for both fixes at 18:00 to 18:07; they are recorded in `DEVELOPMENT_LOG.md` and are not counted here as device results.

**Both mobile fixes verified on the device:** B7 and B12 pass on the iPhone 17 Pro.

**Asha's Mac run, for comparison (December 6, Chrome on macOS, automated, not a physical-phone test):** 257 read-only checks and 311 write checks passed. Three failures: two at 320 pixels (the page controls do not wrap with macOS fonts: finding B14, section 8) and one landscape margin under 10 % with nothing cut off. Asha also noted from the code that the iPhone year field opens a number keypad with no minus key (finding B13, section 8); **not yet checked on a phone.**

**Remaining physical tests (not yet performed):**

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

**Fixes made after this test** (December 6, `007b9c0`): B7 (tabs in two rows) and B12 (the due-date note on its own line). **To verify on the phone:** Loans upright (all four tabs visible) and sideways ("Actions" not clipped). *Both verified on the device, at 6:13 PM and just after (the second test, above).*

**Not tested yet, and not marked as passed:** the menu (3), B11 zoom on tapping a field (4), A10 tap targets (7), A9 (8), search and paging (9), checkout (10), return (11), member and book changes and form validation (12, 13), closing forms and dialogs (14), scrolling (15), text size (16), Dark Mode (17), Reduce Motion (18), VoiceOver (19), and landscape for Dashboard, Books, and Members.

**The two findings, measured in emulation at this phone's size** (Microsoft Edge, 402 by 874 points upright, 874 by 402 sideways, through the same Tailscale address):

- **B7, the "Returned" tab, is confirmed.**
  - At 402 points, only 6 of the tab's 112 pixels show: 106 pixels of the tab strip are out of sight, and nothing shows that the strip can be swiped.
  - At 375 points none of the tab shows; at 440 points, 44 pixels show.
  - The page itself does not scroll sideways at any of these widths. Screenshot `140`.
- **B12, the "Actions" heading sideways, is not reproduced in Edge.**
  - At 874 points the Loans table is shown as a table, in a frame 798 pixels wide. It needs at least 722, so it fits, and the heading is not clipped. Screenshot `141`.
  - The likely cause on the iPhone: Safari keeps page content out of the camera areas in landscape, so the page gets less width than 874. Apple's text is also slightly wider than Edge's. With less room than the table needs, the table scrolls sideways inside its own frame, and its last column is cut off.
  - This is the likeliest explanation, not a confirmed one: Safari cannot be measured from this computer.

**After testing:** write each result in `DEVELOPMENT_LOG.md`, describing what was seen, not only pass or fail. Mark B7, B10, A10, and B11 in section 8 as confirmed, fixed, or accepted. Then stop the phone server and remove the Tailscale entry, as described above.
