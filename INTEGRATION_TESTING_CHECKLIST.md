# Frontend Testing Checklist for Backend Integration

**Project:** Module 6 library application (books, members, loans), MSAI-5523, Lipscomb University
**Created:** November 30, 2026
**Status:** Not started. Waiting on the backend repository.

## How to use this checklist

Work through it from top to bottom when the frontend is connected to the real backend. Tick a box only after the check has actually been run, and write the date and result next to anything that fails.

This checklist names **no endpoints, field names, or status codes of its own**. Wherever a check depends on how the backend behaves, it says "per `openapi.json`". The backend's own specification is the source of truth, and the blanks get filled in from it.

Record every run in `DEVELOPMENT_LOG.md`.

---

## 1. Before connecting

- [ ] The backend repository is cloned into a sister folder next to this one.
- [ ] The backend starts with Docker by following its own README.
- [ ] The backend's interactive documentation page opens in a browser.
- [ ] A copy of `openapi.json` has been saved, with the date and the backend commit it came from.
- [ ] Every endpoint the frontend needs is listed in the table in section 2, copied from `openapi.json`.
- [ ] The real field names for books, members, and loans are written down and compared with the placeholder names in `src/data/sampleData.js`. Every difference is listed.
- [ ] The team has agreed how the browser reaches the backend in development (a backend CORS setting or a Vite dev proxy), and it works: a request from `http://localhost:5173` gets a response without a browser security error.
- [ ] The backend address is read from an environment variable, not typed into the code. A `.env.example` file documents it, and the real `.env` file is not committed.
- [ ] George and Asha have agreed how to reset or reload the database to a known set of test data.

## 2. Endpoint inventory (fill in from `openapi.json`)

| What the frontend needs to do | Endpoint and method (per `openapi.json`) | Exists? | Notes |
|---|---|---|---|
| List books | | | |
| Add a book | | | |
| Edit a book | | | |
| Delete a book | | | |
| List members | | | |
| Add a member | | | |
| Edit a member | | | |
| Remove a member | | | |
| List loans | | | |
| Check out a book | | | |
| Mark a loan returned | | | |
| Dashboard counts | | | |
| Search or filtering done by the backend, if any | | | |

- [ ] Anything the interface offers that the backend does not support is listed, with a decision for each: remove it from the interface, or ask for it in the backend.
- [ ] Anything the backend supports that the interface does not show is listed, with a decision for each.

## 3. Questions to answer from the specification (do not assume)

- [ ] Does the backend return list results in pages? If so, how does the interface ask for the next page?
- [ ] Is search done by the backend or in the browser?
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
- [ ] A large number of records (per the page size in `openapi.json`) still displays and scrolls acceptably.
- [ ] The Dashboard counts match the real numbers of books, members, active loans, and overdue loans.

## 5. Changing data

For each action: do it in the interface, then confirm the change in the backend's own documentation page or database, then refresh the browser and confirm it is still there.

**Books**
- [ ] Add a book with valid details. It appears in the list.
- [ ] Edit a book. The change shows in the list.
- [ ] Delete a book. The interface asks for confirmation first, then the book is gone.

**Members**
- [ ] Add a member with valid details.
- [ ] Edit a member.
- [ ] Remove a member, with confirmation.

**Loans**
- [ ] Check out a book to a member. The loan appears, and the book's availability changes.
- [ ] Mark a loan returned. Its status changes, and the book's availability changes back.

**All forms**
- [ ] The Save button is disabled or shows progress while a request is in flight, so a double click cannot create two records.
- [ ] After a successful save, the form closes and a success message is shown.
- [ ] After a failed save, the form stays open with everything the user typed still in it.
- [ ] Cancel discards the changes and sends nothing to the backend.

## 6. Validation and errors

- [ ] Each required field left blank shows a clear message next to that field.
- [ ] Each invalid value (per the rules in `openapi.json`) shows the backend's reason in plain words, not raw technical output.
- [ ] A duplicate that the backend rejects (per `openapi.json`) shows a clear message.
- [ ] Editing or deleting a record that no longer exists shows a clear message, and the list refreshes.
- [ ] Each business rule found in section 3 is tested, both the allowed case and the refused case.
- [ ] With the backend stopped, every page shows a clear "cannot reach the server" message and a way to retry. No page is blank and none spins forever.
- [ ] With a slow connection (browser developer tools, network throttling), loading indicators show and nothing can be submitted twice.
- [ ] A server error shows a clear message and does not break the page.
- [ ] The browser console shows no errors during normal use.

## 7. Backend connection indicator and clean-up

- [ ] `BACKEND_CONNECTED` in `src/config/backend.js` reflects the real connection, not a hand-set value.
- [ ] The indicator shows "connected" when the backend is reachable and "not connected" when it is stopped.
- [ ] `src/data/sampleData.js` is deleted, and nothing imports it.
- [ ] The "Sample data / Empty state" preview switch is removed from all three pages.
- [ ] The gold "Sample data for visual preview only" notices are removed.
- [ ] The "Saving is disabled" notes are removed from the forms.
- [ ] Every action that was disabled (Delete, Remove, Mark returned, and the form Save buttons) now works.
- [ ] The Dashboard "Awaiting backend" placeholders are replaced with real counts.
- [ ] The Dashboard "Integration progress" checklist is updated or removed.
- [ ] Every form field has a `name` attribute that matches the field name in `openapi.json`.

## 8. Known issues to fix or re-test

These were found in the interface test on November 30, 2026, before any backend existed. Each should be fixed and re-tested, or consciously accepted, before integration is called done. Details are in `DEVELOPMENT_LOG.md`.

Eight were fixed and re-tested the same day, in two rounds: B1, B2, A1, A2, then B3, A3, A4, A5. They stay on this list, ticked, so they are re-checked after integration. Twelve remain open.

**Bugs and usability**
- [x] **B1.** The add/edit form opens out of view when the screen is 1520px wide or narrower and the page is scrolled down. *Fixed November 30: the form now scrolls into view and takes keyboard focus. Re-tested on all three pages at 1280px and on two at 375px.*
- [x] **B2.** Moving to another page keeps the previous page's scroll position. *Fixed November 30: a newly opened page starts at the top.*
- [x] **B3.** The Books table scrolls sideways inside its frame at some tablet and small-laptop widths. The Loans table does the same in a narrower range. *Fixed November 30: tables switch to cards based on the width of the table's own frame. Re-tested at 13 window widths from 721px to 1366px. Trade-off: with the sidebar visible, windows between about 901px and 1093px wide show cards, not a table. Re-check with real data, because longer real titles or extra columns change how much width a table needs.*
- [ ] **B4.** A book's year displays differently in the table and in the edit form for years before year 1.
- [ ] **B5.** Search limits: an ISBN typed with hyphens finds nothing; words from two different fields cannot be combined; years and dates are not searchable.
- [ ] **B6.** The Loans tab counts ignore the search text.
- [ ] **B7.** On small phones the "Returned" tab is off-screen with no visual hint that the tabs can be swiped.
- [ ] **B8.** The checkout form allows a due date in the past.
- [ ] **B9.** The browser tab title is the same on every page.
- [ ] **B10.** Truncated member emails rely on a hover tooltip. Behavior on a touch screen has not been tested.

**Accessibility**
- [x] **A1.** On small screens, the Tab key reaches the menu links while the menu is closed and invisible. *Fixed November 30: the closed menu is hidden from the keyboard and from screen readers.*
- [x] **A2.** Opening a form does not move keyboard focus into it; closing it loses focus. Escape closes neither the form nor the mobile menu. *Fixed November 30: focus moves into the form and the menu when they open and returns to the button that opened them. Escape closes both.*
- [x] **A3.** Row buttons share one name ("Edit", "Delete", "Remove", "Mark returned"), so a screen reader cannot tell which row each belongs to. *Fixed November 30: each button is named for its row, such as "Edit: Pride and Prejudice". Verified by inspecting the page, not with a screen reader. Re-check with real data: the names are built from the book title and member name, so they depend on the real field names.*
- [x] **A4.** Two text colors are below the 4.5:1 contrast guideline. *Fixed November 30: "Awaiting backend" now measures 5.06:1 and switched-off row actions 5.46:1.*
- [x] **A5.** The reason an action is disabled is only shown in a hover tooltip. *Fixed November 30: a visible sentence under each list explains it, and each switched-off action is linked to that sentence. Both the sentence and the switched-off state are removed in section 7 once the backend is connected.*
- [ ] **A6.** The Dashboard checklist shows done and not-done by icon and color only.
- [ ] **A7.** Heading levels: the Members page skips a level, and the "Page not found" screen has no main heading.
- [ ] **A8.** The keyboard focus ring is faint and would disappear in Windows high-contrast mode. There is no "skip to content" link and no reduced-motion setting.
- [ ] **A9.** Member email tooltips add six extra Tab stops with no described role.
- [ ] **A10.** Some touch targets are 30 to 32px tall (above the 24px minimum, below the 44px often recommended).

## 9. Regression: what already works must still work

The November 30 interface test is now part of the project. With the app running (`npm run dev`), run it with `npm run test:ui`. The baseline on sample data, after eight fixes, is **193 results: 159 passed, 0 failed, 34 observations**.

**Reading the result.** The 34 observations are measurements recorded without a pass or fail verdict. They are not skipped tests and not failures.

| Group | Count |
|---|---|
| Records of the 12 findings still open | 21 |
| Records of fixed findings (the value is now correct) | 5 |
| Neutral information | 7 |
| A known bad measurement, to be removed | 1 |

"0 failed" therefore does **not** mean no known issues remain. The 12 open findings in section 8 are recorded as observations, and an observation cannot fail.

- [ ] Turn the 21 observations that record open findings into pass/fail checks, so the failure count shows them.
- [ ] Remove the one known bad measurement.
- [ ] Before connecting the backend, save a copy of `test-results/ui-check-results.json` as the "before" record.
- [ ] After connecting, run `npm run test:ui -- --compare` against that copy. The "newly failing" list must be empty, or every entry in it must be explained.
- [ ] Checks that depend on the eight sample books, six sample members, and seven sample loans are rewritten to use the agreed test data from section 1. They will fail once the sample data is removed, and that is expected.

These all passed on sample data and must still pass on real data.

- [ ] Every page loads directly from its address and after a browser refresh.
- [ ] Sidebar links, Dashboard cards, and the browser Back and Forward buttons work.
- [ ] An unknown address shows "Page not found".
- [ ] No page scrolls sideways at 1920, 1440, 1280, 1024, 900, 768, 414, 375, or 320px wide.
- [ ] No table scrolls sideways inside its frame at any window width, with or without a form open.
- [ ] Tables become labelled cards whenever their frame is too narrow, and the phone menu opens, closes, and navigates.
- [ ] Every row button has a name that identifies its row.
- [ ] All text meets the 4.5:1 contrast guideline, including any new colors added for real data (status labels, error messages).
- [ ] Add, Edit, and New checkout forms open in view, pre-fill correctly, and close with Cancel, with X, and with Escape.
- [ ] Keyboard focus moves into a form or the phone menu when it opens and returns to the button that opened it.
- [ ] Search and the Loans filter tabs show a clear message when nothing matches.
- [ ] `npm run lint` and `npm run build` pass.

## 10. Wider checks before the Module 8 presentation

- [ ] Decided which browsers the application must support. The table layout uses container queries, which browsers released before about 2023 do not support. In such a browser a table would not switch to cards and could overflow.
- [ ] Tested in at least one browser besides Microsoft Edge. Safari in particular: it does not give a button keyboard focus when it is clicked, so returning focus after a form closes may behave differently there.
- [ ] Browser Back and Forward return to the earlier scroll position. This was left to the browser and has not been tested.
- [ ] Pressing Escape while a dropdown or the date picker is open closes only that control, not the whole form. Not yet tested.
- [ ] Tested on a real phone, not only a resized desktop window.
- [ ] Tested with keyboard only: every action can be reached and used without a mouse.
- [ ] Tested with a screen reader on at least one page. Listen for: each row button announcing its row, each switched-off action announcing why, and focus moving into a form when it opens.
- [ ] The production build (`npm run build`, then `npm run preview`) works against the backend, including refreshing on a page other than the Dashboard.
- [ ] Automated tests exist for the API layer and at least one form.
- [ ] `README.md` explains how to run the frontend and backend together.
- [ ] `DEVELOPMENT_LOG.md` records the integration results, including what failed.
