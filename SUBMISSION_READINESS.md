# Module 6 Submission Readiness Checklist

**Project:** Module 6 library application (books, members, loans), MSAI-5523, Lipscomb University
**Written:** December 4, 2026. **Rewritten the same day** against the official requirements.
**Due:** Wednesday, December 9, 2026, at 11:59 PM. Presented in Module 8.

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
| R7 | GitHub collaborator invitations | **Half done** | George accepted Asha's backend invitation (write access verified December 6, 17:41). Asha must still accept the frontend invitation before **December 13**. |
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

### Outstanding issues

| Issue | Owner | Blocks submission? |
|---|---|---|
| Merge the integration into `main` (stage 5), after George's review and Asha's | George, Asha | **Yes:** `main` still has the pre-integration interface |
| Merge the documentation pull request right after the code | George | Yes, for the README |
| Collaborator invitations (R7) | George, Asha | **Yes** |
| Submit both links in Canvas (R11) | George, Asha | **Yes** |
| **iPhone 17 Pro, December 6:** B7 ("Returned" tab) and B12 ("Actions" heading, overdue dates) **fixed** in pull request #18 (`007b9c0`) and **both verified on the device by George.** The other physical tests (forms, checkout, return, keyboard, accessibility) are not yet performed. | George | No |
| Open findings after the iPhone tests: three need the real phone's interaction tests (B10, A10, B11), one a decision (A9), one a real Windows contrast theme (A11). B7 and B12 are fixed and verified on the device. | George | No |
| Test records in the presentation database from stage 3A: member 7, loans 11 to 13 (all returned) | George to decide | No; they show in the member list and loan history |
| Demonstration loans change status with the date (by the backend's design) | Team | No; rehearse on the day |
| Asha has not yet run the frontend on the Mac | Asha | No |

### Risks

| Risk | Likelihood | Mitigation |
|---|---|---|
| The integration is merged late and the submission is rushed | Low | Stage 5 is about an hour; the plan targets an early-evening submission on December 9 |
| An invitation is not accepted before the deadline | Medium | Ask both now. The frontend invitation expires December 13. |
| The live demonstration fails on Thursday (Docker, ports, a computer) | Medium | Start everything before the presentation; rehearse on the presenting computer; record the working demonstration in advance; screenshots 120 to 131 as a fallback |
| The presentation database shows test records | Certain, unless George decides otherwise | Mention them, or (with George's approval only) reset it on the morning of the presentation, which also refreshes the loan dates. Resetting deletes all data and is never done without approval. |
| Something works on Windows but not on the Mac | Low | Asha to run the frontend from the README before the merge |
| An untested browser (not Edge) behaves differently | Low | Standard React and CSS; check in a second browser if one is available |

### Final submission checklist (December 6, 2026)

In order. Nothing is merged without George's approval.

**1. Review**
- [x] Code pull request opened: [#18](https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend/pull/18), mergeable and clean. *December 6, 17:37.*
- [ ] Asha accepts the frontend invitation (`AshaAbdulkadir`; it expires **December 13**). *Owner: Asha.*
- [ ] The formal review request is made once Asha is a collaborator. *Asha is named in the pull request meanwhile.*
- [ ] Asha reviews pull request #18 and answers its four questions. *Owner: Asha.*
- [ ] Asha runs the frontend on the Mac from the README in pull request #17. *Owner: Asha. Optional but recommended.*
- [ ] Anything Asha finds is fixed on `feature/backend-integration`, tested, and reviewed by George.

**2. Merge (only with George's final approval)**
- [ ] Merge pull request #18 into `main` with a merge commit (keeping all six stage commits). Keep the branch.
- [ ] Merge pull request #17 right after. Keep the branch.
- [ ] Bring the local `main` up to date.
- [ ] **Test `main` from a fresh clone** in a separate folder: `npm install`, `npm run dev`, with the backend running; then `npm run test:ui`.
- [ ] Confirm all branches are still on GitHub (19, plus none deleted).

**3. Access (R7)**
- [x] George accepts Asha's invitation to the backend repository. *Done December 6: write access verified.*
- [ ] Asha accepts George's invitation to the frontend repository. *Owner: Asha.*
- [ ] Each repository lists the other partner as a collaborator.

**4. Canvas (R11), by Wednesday, December 9, 11:59 PM**
- [ ] Both links, one per line (draft at the end of this document).
- [ ] Both open in a private browser window, proving they are public.
- [ ] George and Asha each confirm what the other is submitting.

**4b. Physical iPhone checks (not required; settles four findings)**
- [x] Tailnet-only link set up, using the isolated test database. *December 6.*
- [ ] George runs the 20 checks in `INTEGRATION_TESTING_CHECKLIST.md`, section 11, and records the results. *Started December 6, 5:47 PM on an iPhone 17 Pro over 5G: connection, all four pages upright, Loans sideways, and the numbers checked; B7 confirmed, B12 found. Still to do: every interaction (checkout, return, forms, validation, keyboard, menu, search and paging) and the accessibility checks.* *6:13 PM: both fixes rechecked on the phone (B7 passed; B12's "Actions" column passed; the overdue-date layout still to check).* *After 6:13 PM: B12's overdue-date layout passed on the phone too; **B7 and B12 both verified on the device.** Remaining: the interaction and accessibility checks listed in section 11.*
- [ ] Afterwards: stop the phone server and remove the Tailscale entry (`tailscale serve --https=8445 off`).

**5. Module 8 presentation, Thursday, December 10**
- [ ] Decide which computer presents (after joint testing).
- [ ] Decide what to do about the stage 3A test records in the presentation database (member 7, loans 11 to 13). Any reset only with George's explicit approval.
- [ ] Record a short video of the working demonstration.
- [ ] Rehearse with Asha on the presenting computer, on the day; start Docker and both halves before the presentation.
- [ ] Asha's own sections of `MODULE8_PRESENTATION_NOTES.md` (2 and 8).
- [ ] Each team member uploads the PowerPoint or PDF to Canvas before 5:30 PM.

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
| R7 | **GitHub collaborator invitations** | Both | **Sent, both ways, December 6. Not yet accepted.** Asha invited George to the backend. George invited Asha's academic account, `AshaAbdulkadir`, to the frontend. The November 23 invitation had gone to a different account of Asha's and expired. See below. |
| R8 | The backend is **cloned into a sister folder, never inside the frontend repository** | George | **Met December 6:** cloned into `week6-assignment-backend`, beside the frontend folder. The frontend repository contains no backend files. |
| R9 | Frontend integration is **based on the actual backend specification at `http://localhost:8000/openapi.json`** | George | **Met on `feature/backend-integration` (December 6):** every request follows `docs/openapi-473c12f.json`; no invented endpoints, no mock backend. |
| R10 | **Development on separate feature branches, followed by merging into `main`** | Both | **Met for the work so far.** All frontend work was done on feature branches. Pull request #1 (the interface) was merged into `main` on December 4 with George's approval, after a final verification. Integration will be done on a new feature branch created from `main`, and merged the same way. |
| R11 | **Both repository links submitted in Canvas, one per line** | George and Asha | Not yet. Draft text is at the end of this document. |
| R12 | Submitted by **Wednesday, December 9, 11:59 PM** | Both | Five days away. |

### R7 needs attention

- [x] Confirm **Asha's GitHub username.** *Done December 6: Asha confirmed the academic account, `AshaAbdulkadir`.*
- [x] Send a fresh invitation to the frontend repository. *Sent December 6. It expires on December 13 if not accepted.*
- [x] Accept Asha's invitation to the backend repository. *Done December 6: George has write access.*
- [ ] Verify afterward that each repository lists the other partner as a collaborator.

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

Two links, one per line, as the instructions require. The second line cannot be completed until the backend repository exists.

```
https://github.com/Georgec4444/language-of-computation-week6-assignment-frontend
https://github.com/<backend owner>/language-of-computation-week6-assignment-backend
```

Before submitting:

- [ ] Both links open in a private browser window (proves both are public).
- [ ] `main` in both repositories holds the finished work.
- [ ] Following both READMEs from a fresh clone produces a working application.
