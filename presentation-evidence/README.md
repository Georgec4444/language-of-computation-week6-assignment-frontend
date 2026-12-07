# Module 8 Presentation: Evidence Index

**Project:** Module 6 library application (books, members, loans), MSAI-5523, Lipscomb University
**Started:** December 4, 2026
**State:** Started December 4 as a first collection; extended through the integration (December 6) and the team deck (December 7, section 1b).

Everything here points to a record that can be checked: a commit, a pull request, a test result, a screenshot, or a section of `DEVELOPMENT_LOG.md`. Nothing is included from memory alone.

**This index is not a script for the presentation.** It is the material to build one from. The Module 8 requirements have not been checked against it.

---

## 1. The story in one paragraph

Two partners built one application from two repositories. George built the frontend; Asha built the backend. The backend was delayed, so the frontend was built to completion against no backend at all, under a rule set on the first day: no invented endpoints and no mock backend. That rule shaped everything after it. It forced honest labels in the interface, a testing method that did not depend on data, and a written procedure for the day the real API arrived. *The ending, integration with the real backend, has not happened yet.*

## 1b. The team deck and where its evidence comes from (December 7)

The deck is `Module 8 - Library Application - Carlson & Abdulkadir.pptx`, the team's shared master in George's OneDrive `Documents` folder (built on December 7 as the team-review deck, then renamed by George). It is built from Asha's `02_Module8_Team_Presentation_Asha_Revision.pptx`, which is unchanged and backed up beside it. The deck is not in this repository: it is a team file, and it embeds screenshots that are already here.

| Slide | Evidence in this folder or repository |
|---|---|
| 7, frontend design | `screenshots/01-dashboard-before-redesign-nov30.png` (left, as Asha placed it) and `screenshots/120-final-dashboard-1920x940.png` (right) |
| 8, frontend | Pull request #18; `DEVELOPMENT_LOG.md`, December 6, stages 2 to 4 |
| 9, Windows column | `DEVELOPMENT_LOG.md`, December 6, the Docker and backend parts; `backend-tests-mac-and-windows/` |
| 11, frontend testing | `DEVELOPMENT_LOG.md`, December 6, the regression after the iPhone fixes (266 / 260 / 0 / 6 and 320 / 314 / 0 / 6); `recovery-check-2026-12-06.json` (5 of 5) |
| 12, iPhone | `screenshots/140` to `143` (emulated before and after; the top of 140 and 142 is cropped on the slide); `INTEGRATION_TESTING_CHECKLIST.md`, section 11 (the physical results, reported by George) |
| 13, 14, GitHub | Pull requests #1 to #18 and 19 branches in the frontend repository; backend pull requests #1 to #3, all verified on GitHub on December 7 |
| 16, AI-assisted development | `DEVELOPMENT_LOG.md`: the "AI mistakes and corrections" tables and the running list of lessons (95) |
| 17, demonstration | `screenshots/120-final-dashboard-1920x940.png`; the backup recording is still to be made (`MODULE8_PRESENTATION_PLAN.md`, section 6) |

## 2. Screenshots

In `screenshots/`. All were taken by script in Microsoft Edge on sample data. "Phone-size" means Edge emulating a 390 x 844 phone, **not a real iPhone**.

| File | Shows | Useful for |
|---|---|---|
| `01-dashboard-before-redesign-nov30.png` | The Dashboard as first built | Before and after |
| `02-dashboard-after-redesign-1920x940.png` | The Dashboard after the redesign: all eight cards on one 1080p screen | Before and after |
| `03-books-desktop.png`, `04-members-desktop.png`, `05-loans-desktop.png` | The three list pages with labeled sample data and the "Backend not connected" indicator | Honest labeling |
| `06-books-edit-form.png` | The edit form with its "Saving is disabled" notice | Not pretending to work |
| `07-page-not-found.png`, `08-books-empty-state.png` | Unknown address; empty list | States beyond the happy path |
| `10` to `13-phone-size-*.png` | The four pages at phone size | Responsive design |
| `14-phone-size-menu-open.png`, `15-phone-size-checkout-form.png` | Phone menu; a form at phone size | Responsive design |
| `16-component-preview-loading-error-empty.png` | The loading, error, and empty pieces built ahead of the backend, on a page labeled for development review only | Preparing without inventing an API |
| `17-delete-confirmation-phone-size.png` | The delete confirmation at phone size, with focus on Cancel | Preparing without inventing an API |
| `20-skip-link-focused.png`, `21-keyboard-focus-outline.png` | The skip link and the keyboard focus outline | Accessibility fixes |
| `22-high-contrast-dashboard-progress-bar-missing.png` | Emulated high-contrast mode: the progress bar has vanished | A finding still open (A11) |
| `23-high-contrast-loans-selected-tab-unclear.png` | Emulated high-contrast mode: the selected tab cannot be told apart | A finding still open (A11) |
| `30-books-320px-before-fixes-nov30.png`, `31-books-320px-after-fixes.png` | Books on a 320px screen before and after the fixes | Before and after |
| `40-backend-connected-1440.png` | December 6: the first contact with the real backend. The indicator reads the health check: "Backend connected · 10,000 books" | The two halves meeting |
| `50` to `53-before-*-sample-data-1920x940.png` | December 6, stage 2: the four pages on the sample data, taken before any page was changed | **Before and after: the main pair** |
| `54` to `57-after-*-real-data-1920x940.png` | The same four pages on Asha's backend, same size, same browser | **Before and after: the main pair** |
| `60` to `63-before-*-phone.png`, `64` to `67-after-*-phone.png` | The same pair at phone size | Before and after |
| `70-books-bce-year-1440.png` | "The Epic of Gilgamesh", 1750 BCE | Finding B4 resolved |
| `71-books-loading-1440.png`, `72-books-error-simulated-1440.png` | Loading, and "Cannot reach the library server" with Try again (simulated in the test browser) | Error handling |
| `73-loans-checkout-no-due-date-1440.png` | The checkout form: the due date is the server's | Finding B8 resolved |
| `80` to `84-*-real-1440.png` | December 6, stage 3A: a real checkout (form, success), a refusal at the 5-loan limit, a real return (confirmation, success) | **The operations working** |
| `85-return-refused-simulated-1440.png` | A refused return, simulated in the test browser | Error handling |
| `90` to `95-member-*-test-db-1440.png` | December 6, stage 3B, in the isolated test database: adding, an email already in use, suspending, removing | **Member management working** |
| `96-member-cannot-be-removed-1440.png` | A member with a loan history cannot be removed: "Suspend instead" | Business rules shown to the user |
| `100` to `105-book-*-test-db-1440.png` | December 6, stage 3C, in the isolated test database: adding a book, an ISBN in use, editing a lent book (only the year open), a lent book that cannot be deleted, deleting a book never lent | **Book management working** |
| `110` to `113-before-cleanup-*-1920x940.png` | December 6, stage 4: the four pages just before clean-up | Before and after |
| `120` to `123-final-*-1920x940.png`, `124` to `127-final-*-phone.png` | **The final application**, after clean-up | **Before and after: the final set** |
| `130-recovery-test-backend-stopped-1440.png`, `131-recovery-test-backend-back-1440.png` | A real outage of the test backend, and recovery without reloading | Error handling |
| `140-emulated-iphone17pro-portrait-loans-tabs.png`, `141-emulated-iphone17pro-landscape-loans.png` | December 6: the Loans page in emulation at the iPhone 17 Pro's size, to measure the two findings from the real phone (B7 confirmed; B12 not reproduced) | Real-device findings |
| `142-fixed-iphone17pro-portrait-loans-tabs.png`, `143-fixed-iphone17pro-landscape-loans.png` | The same two views after the fixes (`007b9c0`): four tabs in two rows; the table with room to spare sideways | Before and after, real-device findings |
| `41-backend-unavailable-simulated-1440.png` | A simulated outage: "Backend unavailable", and the page still works | Error handling |
| `42-backend-connected-375.png` | The indicator at phone size | Responsive design |

`wider-checks-2026-12-04.json` holds the raw measurements from the December 4 wider checks.

`recovery-check.mjs` and `recovery-check-2026-12-06.json` are the real outage test of December 6 (stage 4) and its results: 5 of 5.

`final-check-2026-12-07/` holds the four result files of the final regression, from a fresh clone of `main` after the merge (December 7): `1-ordinary-dev-presentation.json`, `2-ordinary-prod-presentation.json`, `3-write-test-db.json`, `4-ordinary-demo-db.json`. All four: 0 failed.

`isolated-test-database.md` explains the separate test copy of the backend used for every write test from stage 3B on, and the records in it. Since December 7 it also describes the third copy, the **demonstration database** on port 8002.

`stage-3a-real-transactions.md` lists every record created by testing the checkout and return (member 7, loans 11 to 13), where the writes went, and what they tested.

`backend-tests-mac-and-windows/` holds the evidence that **the backend's 223 tests pass on both team members' computers, test for test**: the raw Windows output from December 6 and a table comparing it with Asha's Mac run.

*To capture:* each page with real data; the backend's documentation page beside the matching frontend page; a validation error from the backend shown in the interface; the "cannot reach the server" state; photographs or screenshots from George's iPhone; the two halves running together.

## 3. Technical accomplishments

| Accomplishment | Evidence |
|---|---|
| React + Vite project, four pages, shared components, design tokens | Pull request #1; `src/` |
| A complete interface built with no backend, clearly labeled as a preview | Screenshots 03 to 06; `src/config/backend.js` |
| A repeatable interface test with no added packages: it drives a real browser through clicking, typing, tabbing, and resizing | `tests/ui-check.mjs`; `npm run test:ui` |
| Twenty findings from one test session; twelve fixed the same day in three reviewed rounds | Journal, November 30; checklist section 8 |
| Tables that turn into cards based on their own width, not the window's | Finding B3; commit `bb6fe43` |
| Keyboard access: skip link, focus moved into forms and back, Escape closes | Findings A1, A2, A8; commits `b5dc36a`, `13bd019` |
| Row buttons named for their row; contrast raised to meet 4.5:1 | Findings A3, A4; commit `bb6fe43` |
| Dashboard redesign that fits eight cards on a 1080p screen, with a progress bar computed from the real checklist | Screenshots 01, 02; journal, November 30, ninth and tenth parts; commit `62f4041` |
| Loading, error, and delete-confirmation pieces built before any endpoint was known, with all wording passed in | Screenshots 16, 17; commit `8a6a6b7` |
| Interface checks that read their expected answers from the page, so they survive real data | Journal, December 4, third part; commit `fec3b50` |

*To capture:* the API layer; real data on each page; add, edit, delete, checkout, and return; error handling; automated tests for the API layer.

## 4. Testing improvements, in numbers

| Run | Total | Passed | Failed | Observations |
|---|---|---|---|---|
| November 30, first run | 166 | 123 | 9 | 34 |
| After round 1 (B1, B2, A1, A2) | 180 | 139 | 7 | 34 |
| After round 2 (B3, A3, A4, A5) | 193 | 159 | 0 | 34 |
| After round 3 and converting measurable observations to checks | 205 | 189 | 0 | 16 |
| After the Dashboard redesign and refinements | 212 | 196 | 0 | 16 |
| December 4, development server | 212 | 196 | 0 | 16 |
| December 4, production build | 212 | 196 | 0 | 16 |
| December 4, after the later changes, development server | 225 | 209 | 0 | 16 |
| December 4, after the later changes, production build | 213 | 197 | 0 | 16 |

The last two differ by 12 on purpose: the preview page for the new pieces is left out of the production build, and its 12 checks are skipped there.

Points worth making:

- **A check was proven able to fail before it was trusted.** On December 4, 33 results were rewritten so they no longer name particular sample records. Search was then broken on purpose for one run: 14 search checks failed, and the high-contrast check failed when its fix was undone. Both changes were reverted.
- **A new check failed, and the check was wrong, not the application.** The first version expected the Tab key never to leave the delete confirmation. A browser's own dialog lets Tab move on to the browser's toolbar and back, which is correct. The check now tests what matters: focus never reaches the page behind the dialog.

- **Before November 30 the project had lint and build, and both passed for a week while two serious bugs sat in the interface.** Interacting with the page found them.
- **"0 failed" was once reported in a way that hid 21 records of open problems.** George asked what the other results were. Since then every category is reported, and each observation is tagged by who can judge it: the backend, a real device, or a person.
- **A fix created a new bug** (the fix for sideways scrolling hid the form). The before-and-after comparison is what caught that kind of thing afterward.
- **On December 4 two measurements changed with no change to the code.** The cause was the test environment, not the application.

## 5. Collaboration

What the records show:

- Roles were split by repository on November 23: George the frontend, Asha the backend.
- George set the rule that the frontend uses only Asha's real API.
- The backend was expected after Thanksgiving break. On December 4 George reported that Asha is working on it, with delivery expected December 5 or 6.
- George reviewed and approved every commit, push, and merge. Pull request #1 (the interface) was merged into `main` on December 4 after a final verification; the documentation pull requests were merged as each was reviewed.
- A list of eight questions for Asha was written on December 4, before the backend was finished.

What the records do **not** show, and George should add:

- Conversations between George and Asha outside the recorded sessions.
- Asha's side of the story: what was hard in the backend, and why the schedule moved.
- How the two halves were first run together. *To capture.*
- Whether pull request #1 was ever reviewed by anyone but George. It was merged on December 4 with no reviews or comments from anyone else.

Asha should read this section, and the journal, before either is presented.

## 6. Challenges

| Challenge | What happened | Where recorded |
|---|---|---|
| No backend for the whole build | The frontend was finished as a labeled preview. Integration is compressed into the last days before the deadline. | Journal, all entries |
| The assignment brief was not in the workspace | The first plan guessed the scope and was corrected by George. On December 4 the same gap meant the submission checklist could confirm only five requirements. | Journal, November 23; `SUBMISSION_READINESS.md` |
| Stale development server | Correct code looked broken, more than once. George may have reviewed an out-of-date page. | Journal, November 30 |
| Windows PowerShell quoting | A commit failed while the push after it ran anyway. | Journal, November 23 and 30 |
| A public repository | Documents had to be checked for private details and for fairness to a teammate. | Journal, November 30 |
| Docker missing | The README has said "start it with Docker" since November 23. Nobody checked that Docker was installed until December 4. | Journal, December 4 |

## 7. AI mistakes and corrections

The journal records 40 numbered AI mistakes through November 30 and more on December 4, each with its correction. A selection that shows different kinds:

| Kind | Example | Correction |
|---|---|---|
| Guessing | The first plan assumed a books-only application with invented endpoints. | George read the brief and set the rules. |
| Overclaiming | "0 failed" reported in a way that hid 21 records of open problems. | Every category reported and explained. |
| Assuming about a person | The AI assumed a person's pronouns in documentation. | Names and roles only. A written rule. |
| Unfair wording | The first journal draft contained an overstatement and wording that was unfair to a teammate. | Rewritten after review. |
| Trusting a weak test | A measuring script reported "all visible" when it could not have reported anything else. | The script was rewritten to measure the lowest card. |
| A wrong number, repeated | "Everything fits at 2560 x 1440" was wrong, then misquoted again as "140px". | Both corrected in the journal, with the original left in place. |
| Not applying its own lesson | The PowerShell quoting lesson was broken a week after it was written. | Recorded as lesson 40. |
| Acting past the request | On December 4 the AI tried to open the development server to the local network without asking. A permission check stopped it. | Started for the one computer only. The step is now George's to take. |

The point for the presentation is not that the AI made mistakes. It is what caught them: George's review, a real browser, a baseline to compare against, and a rule that failures get written down.

## 8. Lessons learned

The journal's running list has more than fifty. Ten that carry beyond this project:

1. Get the real requirements before planning. (1)
2. Build against the real contract. (2)
3. Do the work that has no dependencies first. (3)
4. Loading a page is not the same as testing it. (16)
5. Every fix needs a test of what it might break. (17)
6. Report every category in a result, not only the good-looking totals. (30)
7. A failing test has three suspects: the code, the test, and the environment. (22)
8. Review AI-written documentation as carefully as AI-written code. (11)
9. Writing a lesson down does not mean it will be applied. (40)
10. Check the tools a plan depends on when the plan is written. (48)

## 9. Still to gather

- [ ] Everything marked *to capture* above.
- [ ] iPhone results and screenshots (`INTEGRATION_TESTING_CHECKLIST.md`, section 11).
- [ ] Asha's account of the backend work.
- [ ] The Module 8 presentation requirements: length, format, and what must be shown.
- [ ] A short recording of the finished application, in case a live demonstration fails.
- [ ] The final numbers: tests, findings fixed, findings left open and why.
