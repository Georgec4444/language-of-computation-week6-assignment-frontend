# Module 6 Submission Readiness Checklist

**Project:** Module 6 library application (books, members, loans), MSAI-5523, Lipscomb University
**Written:** December 4, 2026. **Rewritten the same day** against the official requirements.
**Due:** Wednesday, December 9, 2026, at 11:59 PM. Presented in Module 8.

## Final submission verification (December 7, 2026, after the merge)

**The integration is in `main`.** George gave the final authorization on December 7. Both pull requests were merged with merge commits, and every branch was kept.

| | Pull request #18 (code) | Pull request #17 (documentation) |
|---|---|---|
| Before merging | Approved by Asha on `007b9c0`, which was still its head: no commit after the approval | Asha's six comments all addressed (checked one by one in `3393733`). The repository has no branch protection and no rulesets, so GitHub required no further approval. |
| Merged | **December 7, 8:20:28 AM Central**, merge commit `ec98048` | **December 7, 8:20:46 AM Central**, merge commit `7bdf0d2` |
| Branch | Kept (`feature/backend-integration`) | Kept (`docs/integration-stage-4`) |

- **`main` is `7bdf0d2`.** Its parents are `ec98048` and `3393733`.
- **No pull requests are open.**
- **The same 19 branch names** as before the merges, compared name by name.

**Tested from a fresh clone of `main`** in a separate folder outside the project:
- `npm ci`: 28 packages.
- `npm run lint`: passes.
- `npm run build`: passes (53 modules).
- Then the interface check, four times:

| Run (fresh clone of `main` at `7bdf0d2`, Windows 11, Microsoft Edge 158) | Backend | Results | Passed | Failed | Observations | Console errors |
|---|---|---|---|---|---|---|
| 1. Development server, read-only | Presentation database, port 8000 | 266 | 260 | 0 | 6 | 0 |
| 2. Production build (`npm run preview`), read-only | Presentation database, port 8000 | 266 | 260 | 0 | 6 | 0 |
| 3. With real changes (`--write`) | Test database, port 8001 | 320 | 314 | 0 | 6 | 0 |
| 4. Development build, read-only | **Demonstration database, port 8002** | 266 | 260 | 0 | 6 | 0 |

**All four pages load their own headings in every run, and the indicator says "Backend connected"** on each:
- Dashboard, Books, Members, and Loans, loaded directly by address;
- for runs 1, 2 and 4, the indicator shows the backend's own book count (10,000); in run 3, the test database's (10,005 at the start).

The six observations are the same as before: five need a real device and one needs a person's decision.

**Databases, checked before and after the runs:**
- **Presentation (8000):** unchanged, 10,000 books, 7 members, 13 loans.
- **Demonstration (8002):** unchanged, with the same fingerprint of its loans and members before and after.
- **Test (8001):** received run 3's records, as designed: now 10,006 books and 23 loans.

**Why the demonstration database shows 10,000 books, not the 10,004 seen on the iPhone.** Checked read-only, by listing each database's highest book numbers:
- The presentation database and the demonstration database each hold exactly the 10,000 imported Goodbooks-10k books, numbered 1 to 10,000, with no books added in the application.
- The **10,004 on the iPhone on December 6 came from the test database** (port 8001). At that point it held the 10,000 imported books plus four "UI Check" test books, numbered from 1,000,000, made by the write tests of stages 3C and 4.
- A fifth was added later on December 6 (10,005), and a sixth by run 3 today (10,006).
- The demonstration database is a fresh copy, so 10,000 is correct.

**Not repeated today, and not counted as passed today:**
- the real outage and recovery check (5 of 5 on December 6);
- the backend's own tests (223 of 223 on December 6, Windows and Mac);
- a fresh-clone run on a Mac;
- the physical iPhone interaction tests (`INTEGRATION_TESTING_CHECKLIST.md`, section 11).

The result files are in `presentation-evidence/final-check-2026-12-07/`.

### The two links for Canvas (each partner submits both, one per line)

```
https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend
https://github.com/AshaAbdulkadir/language-of-computation-week6-assignment-backend
```

Both answered an anonymous request on December 7 (HTTP 200), and GitHub reports both as public with `main` as the default branch.

### Module 6: final submission checklist (each partner)

- [ ] Open Module 6 in Canvas.
- [ ] Paste the two links above, **one per line, frontend first**, exactly as written.
- [ ] Before submitting, open each link in a private browser window. Each should show the repository without signing in, with `main` holding the README.
- [ ] Submit by **Wednesday, December 9, 11:59 PM**.
- [ ] Tell the other partner it is done. George and Asha each confirm both submissions are in.

**Checked on December 7, after the final merge:**
- both repositories are public and answer without signing in;
- the default branch of each is `main`;
- each `main` has its README and the finished work;
- the frontend's `main` passed the fresh-clone verification.

### Final requirement status (December 7)

| # | Requirement | State |
|---|---|---|
| R1 | Public frontend repository, exact name | **Met** |
| R2 | React and Vite | **Met** |
| R3 | Public backend repository, exact name | **Met** (Asha) |
| R4 | FastAPI, PostgreSQL in Docker through `docker-compose.yml` | **Met** (Asha); 223 of 223 tests on Windows and Mac |
| R5 | Backend README for Windows and Mac | **Met** (Asha); George's three Windows additions merged in backend pull request #3 |
| R6 | Books, members, and loans on the Goodbooks-10k data | **Met on `main`**; verified from a fresh clone |
| R7 | Collaborator invitations | **Met**, both ways |
| R8 | Backend in a sister folder | **Met** |
| R9 | Integration from the actual `openapi.json` | **Met on `main`** |
| R10 | Feature branches, then merge into `main` | **Met:** pull requests #18 and #17 merged with merge commits; 19 branches kept |
| R11 | Both links in Canvas, one per line | **Not yet. The one remaining blocker:** George and Asha each submit (checklist below) |
| R12 | By Wednesday, December 9, 11:59 PM | On schedule |

---

## Final readiness report (December 6, 2026, after stage 4)

**For George's review before stage 5.** The integration is complete on `feature/backend-integration` (`c319f11`) and tested. It is not yet merged into `main`.

### Requirements

| # | Requirement | State | Evidence |
|---|---|---|---|
| R1 | Public frontend repository, exact name | **Met** | Verified on GitHub |
| R2 | React and Vite | **Met** | `package.json` |
| R3 | Public backend repository, exact name | **Met** (Asha) | Verified on GitHub, December 6 |
| R4 | FastAPI, PostgreSQL in Docker through `docker-compose.yml` | **Met** (Asha) | Run on Windows December 6; 223 of 223 backend tests pass on Windows and on Mac, test for test |
| R5 | Backend README for Windows and Mac | **Met** (Asha) | Windows steps followed exactly and worked; three small additions suggested to Asha |
| R6 | Books, members, and loans on the Goodbooks-10k data | **Met on the feature branch** | All four pages read the backend; every operation works; final screenshots 120 to 127 |
| R7 | GitHub collaborator invitations | **Met** | Both accepted on December 6: George's to the backend (write access verified 17:41), and Asha's to the frontend (`AshaAbdulkadir` listed as a collaborator with write access from 18:15, verified on GitHub at 18:22). |
| R8 | Backend in a sister folder | **Met** | `week6-assignment-backend` beside the frontend |
| R9 | Integration from the actual `openapi.json` | **Met on the feature branch** | `docs/openapi-473c12f.json`; form field names checked against it by the test |
| R10 | Feature branches, then merge into `main` | **In progress** | Six reviewed code commits on `feature/backend-integration`; [pull request #18](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/18) open, waiting for Asha's review and George's approval |
| R11 | Both repository links in Canvas, one per line | **Not yet** | Draft at the end of this document |
| R12 | By Wednesday, December 9, 11:59 PM | **On schedule** | Three days remain |

### Test results

| Run | Total | Passed | Failed | Observations |
|---|---|---|---|---|
| Interface check, development server (presentation backend, read-only) | 265 | 258 | 0 | 7 |
| Interface check, production build (presentation backend, read-only) | 265 | 258 | 0 | 7 |
| Interface check with real changes (isolated test database) | 319 | 312 | 0 | 7 |
| Real outage and recovery of the test backend | 5 | 5 | 0 | — |
| The backend's own tests, Windows and Mac | 223 | 223 | 0 | — |
| Lint and build | pass | | | |
| *After the iPhone fixes (`007b9c0`):* development server and production build | 266 | 260 | 0 | 6 |
| *After the iPhone fixes:* with real changes (isolated test database) | 320 | 314 | 0 | 6 |
| *Asha, on a Mac in Chrome, at `007b9c0`:* with real changes | 320 | 311 | 3 | 6 |

*The rows above are from Windows and Edge, except Asha's Mac row. The Mac's three failures: two at 320 pixels (known finding B14) and a landscape margin with nothing cut off.*

### Outstanding issues

| Issue | Owner | Blocks submission? |
|---|---|---|
| Merge the integration into `main` (stage 5), after George's review and Asha's | George, Asha | **Yes:** `main` still has the pre-integration interface |
| Merge the documentation pull request right after the code | George | Yes, for the README |
| Collaborator invitations (R7) | George, Asha | **Done December 6:** both accepted |
| Submit both links in Canvas (R11) | George, Asha | **Yes** |
| **iPhone 17 Pro, December 6:** B7 ("Returned" tab) and B12 ("Actions" heading, overdue dates) **fixed** in pull request #18 (`007b9c0`) and **both verified on the device by George.** The other physical tests (forms, checkout, return, keyboard, accessibility) are not yet performed. | George | No |
| Open findings after the iPhone tests: three need the real phone's interaction tests (B10, A10, B11), one a decision (A9), one a real Windows contrast theme (A11). B7 and B12 are fixed and verified on the device. | George | No |
| Test records in the presentation database from stage 3A: member 7, loans 11 to 13 (all returned) | George to decide | No; they show in the member list and loan history |
| Demonstration loans change status with the date (by the backend's design) | Team | No. The demonstration database was created December 7, so by Thursday its loans are three days older: some "due soon" loans will be overdue. Rehearse on the day; recreating it Thursday morning (only `-p week6-library-demo`) needs George's approval. |
| Known findings B13 (iPhone year keypad) and B14 (page controls at 320 pixels on a Mac), from Asha's review: documented for future improvement | George decided December 7 | No |

### Risks

| Risk | Likelihood | Mitigation |
|---|---|---|
| The integration is merged late and the submission is rushed | Low | Stage 5 is about an hour; the plan targets an early-evening submission on December 9 |
| An invitation is not accepted before the deadline | **Resolved** | Both accepted on December 6 (Asha's at 18:15) |
| Asha's review of pull request #18 comes too late to act on | **Resolved** | Asha approved on December 6, 9:25 PM |
| The live demonstration fails on Thursday (Docker, ports, a computer) | Medium | Start everything before the presentation; rehearse on the presenting computer; record the working demonstration in advance; screenshots 120 to 131 as a fallback |
| The presentation database shows test records | Certain, unless George decides otherwise | Mention them, or (with George's approval only) reset it on the morning of the presentation, which also refreshes the loan dates. Resetting deletes all data and is never done without approval. |
| Something works on Windows but not on the Mac | Low | Asha to run the frontend from the README before the merge |
| An untested browser (not Edge) behaves differently | Low | Standard React and CSS; check in a second browser if one is available |

### Final submission checklist (December 6, 2026)

In order. Nothing is merged without George's approval.

**1. Review**
- [x] Code pull request opened: [#18](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/18), mergeable and clean. *December 6, 17:37.*
- [x] George sends Asha the project status email: the collaboration requirements, the pull request review, the mobile testing results, and the presentation preparation, asking Asha to accept the invitation and review pull request #18. *Done December 6, evening; reported by George.*
- [x] Asha accepts the frontend invitation (`AshaAbdulkadir`). *Verified on GitHub: a collaborator with write access from 18:15 on December 6 (checked 18:22).*
- [x] ~~The formal GitHub review request on pull request #18.~~ *No longer needed: Asha reviewed without it.*
- [x] Asha reviews pull request #18 and answers its four questions. *Done: **approved** on GitHub, December 6, 9:25 PM Central, after testing `007b9c0` on a Mac; all four questions answered. Verified December 7.*
- [x] Asha reviews pull request #17. *Done: six documentation comments, December 6, 9:25 PM; all six addressed on December 7 (see the journal).*
- [x] Asha runs the frontend on the Mac. *Done December 6 (Chrome, with `npm ci` and Vite rather than a literal fresh clone): 257 read-only and 311 write checks passed; a real outage recovered.*
- [x] Asha's two non-blocking code items, R1 and R2. *George decided on December 7: documented as known, non-blocking findings for future improvement, as **B13** (the iPhone year keypad has no minus key) and **B14** (page controls do not wrap at 320 pixels with macOS fonts). Not fixed in the submission, so pull request #18 stays exactly as Asha approved it.*

**2. Merge (only with George's final approval)**
- [x] Merge pull request #18 into `main` with a merge commit, keeping all seven commits. Keep the branch. *December 7, 8:20 AM, `ec98048`, with George's final authorization.*
- [x] Merge pull request #17 right after. Keep the branch. *December 7, 8:20 AM, `7bdf0d2`.*
- [x] Bring the local `main` up to date. *`7bdf0d2`.*
- [x] **Test `main` from a fresh clone** in a separate folder. *December 7: `npm ci`, lint, build; then four interface runs (presentation, production build, test database with writes, demonstration database), all with 0 failed. See the verification at the top.*
- [x] Confirm all branches are still on GitHub. *19, the same names as before the merges.*

**3. Access (R7)**
- [x] George accepts Asha's invitation to the backend repository. *Done December 6: write access verified.*
- [x] Asha accepts George's invitation to the frontend repository. *Verified December 6, 18:15 (write access).*
- [x] Each repository lists the other partner as a collaborator. *Frontend: `AshaAbdulkadir`, write. Backend: George, write. Both verified December 6.*

**4. Canvas (R11), by Wednesday, December 9, 11:59 PM**
- [ ] Both links, one per line (at the top of this document, and at the end). *Each partner submits.*
- [x] Both are public. *Checked December 7: anonymous requests answer, and GitHub reports both public. A private-window check by each partner before submitting is still recommended.*
- [ ] George and Asha each confirm what the other is submitting.

**4b. Physical iPhone checks (not required; settles four findings)**
- [x] Tailnet-only link set up, using the isolated test database. *December 6.*
- [ ] George runs the 20 checks in `INTEGRATION_TESTING_CHECKLIST.md`, section 11, and records the results. *Started December 6, 5:47 PM on an iPhone 17 Pro over 5G: connection, all four pages upright, Loans sideways, and the numbers checked; B7 confirmed, B12 found. Still to do: every interaction (checkout, return, forms, validation, keyboard, menu, search and paging) and the accessibility checks.* *6:13 PM: both fixes rechecked on the phone (B7 passed; B12's "Actions" column passed; the overdue-date layout still to check).* *After 6:13 PM: B12's overdue-date layout passed on the phone too; **B7 and B12 both verified on the device.** Remaining: the interaction and accessibility checks listed in section 11.*
- [ ] Afterwards: stop the phone server and remove the Tailscale entry (`tailscale serve --https=8445 off`).

**5. Module 8 presentation, Thursday, December 10**

- [x] A separate demonstration database with fresh loan dates. *Approved by George and created December 7: Docker project `week6-library-demo`, port 8002, healthy in 10 seconds; 10,000 books, 6 members, 10 loans dated from December 7. The presentation and test databases were unchanged.*

The full plan, with its own readiness checklist, is `MODULE8_PRESENTATION_PLAN.md`.

- [x] Presentation plan written: draft deck reviewed slide by slide, summary, demonstration script, speaking split, backup recording plan, and the decisions waiting for George (D1 to D8). *December 6.*
- [ ] George updates the deck from the plan's section 1. *Owner: George.*
- [ ] Asha fills in the backend slides and reviews what the deck says about the backend and about Asha. *Owner: Asha.*
- [ ] George decides whether the demonstration's checkout and return may change the presentation database (D1).
- [ ] Decide which computer presents (after joint testing).
- [ ] Decide what to do about the stage 3A test records in the presentation database (member 7, loans 11 to 13). Any reset only with George's explicit approval.
- [ ] Record the backup video of the working demonstration from the merged `main`, on the isolated test database (plan, section 6); keep it in two places outside the repository.
- [ ] Rehearse with Asha on the presenting computer, on the day; start Docker and both halves before the presentation.
- [ ] Asha's own sections of `MODULE8_PRESENTATION_NOTES.md` (2 and 8).
- [ ] Each team member uploads the master presentation, `Module 8 - Library Application - Carlson & Abdulkadir.pptx`, or its PDF, to Canvas before 5:30 PM.

---

## Where these requirements come from

Part A is taken from **the official Canvas assignment instructions as George provided them** on December 4, 2026. George confirmed the same day that the list is complete. Part B records what the instructions do not ask for, so that nobody later mistakes an assumption for a requirement.

The document has three parts, and they should not be confused:

- **Part A. Required deliverables.** From the official instructions.
- **Part B. Not in the instructions.** Things an assignment like this might ask for, which this one does not. They are not requirements.
- **Part C. Optional enhancements.** Work the team chose to do beyond the requirements, and further recommendations.

---

## Part A. Required deliverables

"Verified" means checked by command on December 4, 2026.

| # | Requirement | Owner | State on December 4 |
|---|---|---|---|
| R1 | A **public** frontend repository named `language-of-computation-week6-assignment-frontend` | George | **Met.** Verified: the name matches exactly and the repository is public. |
| R2 | The frontend is built with **React and Vite** | George | **Met.** |
| R3 | A **public** backend repository named `language-of-computation-week6-assignment-backend` | Asha | **Met, verified on GitHub December 6:** the repository is public, under Asha's academic account, with exactly this name. |
| R4 | The backend is **Python FastAPI** with **PostgreSQL running in Docker** through `docker-compose.yml` | Asha | **Met, verified December 6 on George's Windows computer:** FastAPI and PostgreSQL 17 start with `docker compose up --build`. 223 of 223 backend tests pass there. |
| R5 | The backend **README gives startup instructions for Windows and Mac** | Asha | **Met.** The Windows instructions were followed exactly on December 6 and worked as written. Three small additions were noted for Asha. The Mac instructions are Asha's own result. |
| R6 | A library application with **books, members, and loans**, using the **Goodbooks-10k `books.csv`** dataset | Both | **Met on `feature/backend-integration` (December 6):** all four pages read the backend's Goodbooks-10k data, and every operation the backend provides works. Met on `main` when stage 5 merges it. |
| R7 | **GitHub collaborator invitations** | Both | **Met December 6: both accepted** (George's to the backend at 17:41; Asha's to the frontend at 18:15, verified on GitHub). Asha invited George to the backend. George invited Asha's academic account, `AshaAbdulkadir`, to the frontend. The November 23 invitation had gone to a different account of Asha's and expired. See below. |
| R8 | The backend is **cloned into a sister folder, never inside the frontend repository** | George | **Met December 6:** cloned into `week6-assignment-backend`, beside the frontend folder. The frontend repository contains no backend files. |
| R9 | Frontend integration is **based on the actual backend specification at `http://localhost:8000/openapi.json`** | George | **Met on `feature/backend-integration` (December 6):** every request follows `docs/openapi-473c12f.json`; no invented endpoints, no mock backend. |
| R10 | **Development on separate feature branches, followed by merging into `main`** | Both | **Met for the work so far.** All frontend work was done on feature branches. Pull request #1 (the interface) was merged into `main` on December 4 with George's approval, after a final verification. Integration will be done on a new feature branch created from `main`, and merged the same way. |
| R11 | **Both repository links submitted in Canvas, one per line** | George and Asha | Not yet. Draft text is at the end of this document. |
| R12 | Submitted by **Wednesday, December 9, 11:59 PM** | Both | Five days away. |

### R7 needs attention

- [x] Confirm **Asha's GitHub username.** *Done December 6: Asha confirmed the academic account, `AshaAbdulkadir`.*
- [x] Send a fresh invitation to the frontend repository. *Sent December 6. It expires on December 13 if not accepted.*
- [x] Accept Asha's invitation to the backend repository. *Done December 6: George has write access.*
- [x] Verify afterward that each repository lists the other partner as a collaborator. *Done December 6: both do (George on the backend from 17:41, Asha on the frontend from 18:15).*

### R10: how the merge was verified

Pull request #1 was reviewed for merge readiness on December 4, verified once more, and then merged (`7ceed30`):

| Check | Result |
|---|---|
| Conflicts with `main` | None. `main` is fully contained in the feature branch. |
| GitHub's own verdict | Mergeable, clean |
| Tests on the branch, run immediately before the merge | Development server: 225 results, 209 passed, 0 failed, 16 observations. Production build: 213 results, 197 passed, 0 failed, 16 observations. Lint and build pass. |
| Files that should not be committed (`dist`, `test-results`, `node_modules`, `.env`) | None |
| Secrets, leftover debugging code, API calls, invented endpoints | None found |
| Reviews or automated checks on GitHub | None exist. George's review is the only review. |

`main` now holds the application. After the merge, `main` and the feature branch were confirmed to contain exactly the same files.

### Required of the frontend at integration (from R6, R8, R9)

- [x] The backend is cloned into a sister folder beside the frontend. *December 6.*
- [x] The backend runs through Docker Compose on George's computer. *December 6.*
- [x] `http://localhost:8000/openapi.json` is read and saved, and the frontend's requests are built from it. *December 6: `docs/openapi-473c12f.json`.*
- [x] Books, members, and loans come from the backend, and the books are the Goodbooks-10k books. *December 6, stages 2 to 3C.*
- [ ] The integration work is done on a feature branch and merged into `main`.

---

## Part B. Not in the instructions

George confirmed on December 4 that the instructions as provided are complete. They do not ask for any of the following. They are listed so that the team's own choices are not later mistaken for requirements.

**Which operations must work.** The instructions say "books, members, and loans" and do not name individual operations (list, add, edit, delete, check out, return). **The team's goal, set by George: support the appropriate operations that Asha's actual API provides.** In practice:

- [ ] Every operation the backend's specification offers for books, members, and loans is listed (integration checklist, section 2).
- [ ] The interface supports each of them, or the reason it does not is written down.
- [ ] Anything the interface offers today that the specification does not is removed, not faked.

**Not asked for by the instructions:** automated tests; a statement about AI use; a written reflection; deployment (the instructions use a `localhost` address); rules about accessibility or responsive design; a required layout for the frontend README. Where the team does any of these, it is an optional enhancement (Part C).

**Handling ten thousand books.** The instructions require the Goodbooks-10k dataset. They do not say how the interface should present it. The Books page must page and search through the backend, in whatever way the backend's specification provides. See `BACKEND_INTEGRATION_PROCEDURE.md`, phase 3.

---

## Part C. Optional enhancements (not required)

None of the following appears in the official instructions. They were chosen by the team or recommended by the AI assistant. If time runs short, required deliverables in Part A come first.

**Already done**

- An interface test that drives a real browser (`npm run test:ui`): 225 results.
- Twelve usability and accessibility fixes, and responsive layouts from 320px to 1920px wide.
- Keyboard access, a skip link, contrast checks, a reduced-motion rule.
- A redesigned Dashboard.
- Reusable loading, error, and delete-confirmation pieces.
- A permanent development journal, an integration checklist, an integration procedure, and an evidence index for Module 8.

**Recommended, not required**

- [ ] Run the iPhone checks (`INTEGRATION_TESTING_CHECKLIST.md`, section 11).
- [ ] Settle the open findings, or state them as known limits.
- [ ] Automated tests for the API layer.
- [ ] Loading, empty, and error states on every page; a clear message when the backend is stopped.
- [ ] Test the README from a fresh clone in an empty folder.
- [ ] George and Asha run the finished application together at least once.
- [ ] Asha reads what the frontend journal says about the backend and about Asha.
- [ ] No passwords, keys, private addresses, or personal details in either repository. Both are public.

**Known limits to state openly**

- Tested by script in Microsoft Edge only.
- Not tested with a screen reader or on a real phone.
- Ten findings are open, one of them partly fixed (`INTEGRATION_TESTING_CHECKLIST.md`, section 8).
- The purple and gold are approximations of Lipscomb's colors.

---

## Draft Canvas submission

Two links, one per line, as the instructions require. **Final, December 7.**

```
https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend
https://github.com/AshaAbdulkadir/language-of-computation-week6-assignment-backend
```

Before submitting:

- [x] Both links are public. *Checked December 7 (anonymous HTTP 200).*
- [x] `main` in both repositories holds the finished work. *Frontend `7bdf0d2`; backend `f1e48d0`.*
- [x] Following the README from a fresh clone produces a working application. *Frontend, December 7, on Windows. The backend was cloned fresh and run from its README on December 6.*
