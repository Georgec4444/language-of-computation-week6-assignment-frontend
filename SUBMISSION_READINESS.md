# Module 6 Submission Readiness Checklist

**Project:** Module 6 library application (books, members, loans), MSAI-5523, Lipscomb University
**Written:** December 4, 2026. **Rewritten the same day** against the official requirements.
**Due:** Wednesday, December 9, 2026, at 11:59 PM. Presented in Module 8.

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
| R6 | A library application with **books, members, and loans**, using the **Goodbooks-10k `books.csv`** dataset | Both | **Not met yet.** The interface for all three exists, but it shows labeled sample data, not the dataset. Met only when the frontend shows the backend's real data. |
| R7 | **GitHub collaborator invitations** | Both | **Sent, both ways, December 6. Not yet accepted.** Asha invited George to the backend. George invited Asha's academic account, `AshaAbdulkadir`, to the frontend. The November 23 invitation had gone to a different account of Asha's and expired. See below. |
| R8 | The backend is **cloned into a sister folder, never inside the frontend repository** | George | **Met December 6:** cloned into `week6-assignment-backend`, beside the frontend folder. The frontend repository contains no backend files. |
| R9 | Frontend integration is **based on the actual backend specification at `http://localhost:8000/openapi.json`** | George | Not started, by design. The specification was read from the running backend on December 6 (17 operations). The frontend still contains no API code, no invented endpoints, and no mock backend. |
| R10 | **Development on separate feature branches, followed by merging into `main`** | Both | **Met for the work so far.** All frontend work was done on feature branches. Pull request #1 (the interface) was merged into `main` on December 4 with George's approval, after a final verification. Integration will be done on a new feature branch created from `main`, and merged the same way. |
| R11 | **Both repository links submitted in Canvas, one per line** | George and Asha | Not yet. Draft text is at the end of this document. |
| R12 | Submitted by **Wednesday, December 9, 11:59 PM** | Both | Five days away. |

### R7 needs attention

- [x] Confirm **Asha's GitHub username.** *Done December 6: Asha confirmed the academic account, `AshaAbdulkadir`.*
- [x] Send a fresh invitation to the frontend repository. *Sent December 6. It expires on December 13 if not accepted.*
- [ ] Accept Asha's invitation to the backend repository. *It arrived December 6. George to accept.*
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

- [ ] The backend is cloned into a sister folder beside the frontend.
- [x] The backend runs through Docker Compose on George's computer. *December 6.*
- [ ] `http://localhost:8000/openapi.json` is read and saved, and the frontend's requests are built from it.
- [ ] Books, members, and loans come from the backend, and the books are the Goodbooks-10k books.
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
