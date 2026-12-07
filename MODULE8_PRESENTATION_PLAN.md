# Module 8 Presentation Plan

**Course:** MSAI-5523, Language of Computation, Lipscomb University
**Team:** George (frontend) and Asha Abdulkadir (backend)
**Presentation:** Thursday, December 10, 2026. Each team member uploads the team's PowerPoint (`Module 8 - Library Application - Carlson & Abdulkadir.pptx`) or a PDF of it to Canvas **before 5:30 PM**.
**Written:** December 6, 2026, evening, after the iPhone fixes were verified and while Asha's review of pull request #18 is awaited.

**How this relates to the other documents**

- `MODULE8_PRESENTATION_NOTES.md` holds the source material and the evidence, section by section.
- **This plan turns it into the presentation:**
  - what to change in the draft slides;
  - a one-page summary;
  - the demonstration script;
  - who presents what;
  - a backup recording;
  - a readiness checklist;
  - the decisions still waiting for George.
- **The master presentation is `Module 8 - Library Application - Carlson & Abdulkadir.pptx`**, the team's shared deck in George's OneDrive. George and Asha edit it in PowerPoint. It is not renamed, overwritten, or copied, and this plan does not edit it.

**Every figure here** comes from the Git history, GitHub, a saved test result, a screenshot in `presentation-evidence/screenshots/`, or a dated entry in `DEVELOPMENT_LOG.md`. Anything not yet done is marked **not yet**, and no physical test that has not been performed is counted as passed.

---

## 0. December 7 update: the team deck

**The master deck is Asha's revision.** Asha delivered `02_Module8_Team_Presentation_Asha_Revision.pptx` (17 slides) on December 7. It became the master, as George decided.

**Files, in George's OneDrive `Documents` folder:**
- **`02_Module8_Team_Presentation_Asha_Revision.pptx`:** Asha's original, never opened for writing. Unchanged: same checksum before and after.
- **`02_Module8_Team_Presentation_Asha_Revision_BACKUP_2026-12-07.pptx`:** a byte-for-byte backup copy.
- **The new team-review deck, 18 slides**, saved first as `03_Module8_Team_Presentation_Team_Review.pptx`. **George renamed it on December 7 to `Module 8 - Library Application - Carlson & Abdulkadir.pptx`: the official, shared master.** Every reference below to "the team-review deck" means that file.

**What changed in the team-review deck:**

| Slide | Change |
|---|---|
| 1 | Label: "TEAM REVIEW DRAFT / DECEMBER 7" |
| 2 | George's column: adds integration from the contract, the iPhone testing, and the Windows verification of the backend |
| 7 | The "Redesign in progress" image is replaced by screenshot `120`, the final integrated dashboard. The stale "integration progress indicator" claim is removed. |
| 8 | "Prepared for real library data" becomes "four pages on real library data", with every operation that works |
| 9 | George's Windows column confirmed against the journal, and the Git Bash point added |
| 11 | Final results: 260 / 0 / 6 of 266. With writes: 320 / 314 / 0 / 6. Outage: 5 / 5. December 4 shown as "before". |
| **12** | **New: "Beyond the Desktop: Physical iPhone Testing."** B7 and B12, before and after, the timeline from finding to fix to verification, and three labeled kinds of evidence: automated, physical device, and not yet performed |
| 13 | Integration step 02 in George's words. Step 04: "Asha approved PR #18 on December 6. Not yet merged." |
| 14 | Frontend: 18 pull requests and 19 branches, none deleted |
| 16 | Three current AI-assisted examples, the record counts, and the lesson |
| 17 | The backup is now a recorded run, with screenshot 120 behind it |
| 18 | George's four takeaways |

**Also changed:**
- Section numbers and page numbers after slide 11 moved up by one.
- Every bracketed "[George to …]" speaker note is completed: Windows troubleshooting, the frontend integration, mobile testing, and the demonstration narration.

**Asha's work is untouched:**
- Asha's five backend slides render pixel-identical to Asha's file.
- Every line of Asha's speaker notes is present, word for word.

**Checked:** every slide was rendered in PowerPoint and inspected. No clipping, no overflow, and no leftover placeholders. No private details: no tailnet address and no email.

**The iPhone images are emulated** (Edge, at the iPhone 17 Pro's size), and the slide says so. George's own screenshots from the phone are not on this computer; adding them is optional (section 8, D9).

**Asha's demonstration proposal** (in Asha's review of pull request #18) settles D1 and D2 differently from section 4 below:
- Use a **third, separate demonstration database**: `week6-library-demo` on port 8002, with fresh loan dates.
- The presentation database and the test database are both left untouched.
- The deck's slide 17 already says "Use the isolated demonstration database". Section 8 records the decision.

---

## 1. Review of the draft deck

**The draft reviewed:** George's *Module 8 Library Application Team Presentation, Draft 2*, a 13-slide PowerPoint kept outside this repository. It was read but not changed. It was written on **December 4, before the backend existed**, so most of its status statements are now out of date.

| # | Draft slide | State | What to change |
|---|---|---|---|
| 1 | Title | Keep | Remove "WORKING DRAFT / DECEMBER 4". |
| 2 | Project objective: two tracks | Keep | Asha confirms the backend list. It can now say "built", not "planned". |
| 3 | Intended architecture | **Update** | Change "Intended" to **"Actual"**. Ports and the contract are confirmed: frontend 5173, API 8000, `openapi.json` with 17 operations. Add: **"Read the real specification, December 6"** (`docs/openapi-473c12f.json`). |
| 4 | Dashboard design, before and after | **Replace the right image** | Use screenshot `120-final-dashboard-1920x940.png`. The draft's right image is a November 30 intermediate design with sample data. |
| 5 | George's contribution | **Rewrite** | "Counts remain unavailable until connected" and "Do not claim CRUD" are no longer true. Every page now reads the real backend. Checkout and return; add, edit, suspend, and remove members; add, edit, and delete library books. Imported books are read-only by design. See section 2 below. |
| 6 | Asha's contribution | **Asha fills in** | The facts known from the repository: FastAPI, PostgreSQL 17 in Docker Compose, 10,000 books imported, 17 operations, 223 backend tests. The backend URL is `github.com/AshaAbdulkadir/language-of-computation-week6-assignment-backend`. Asha adds the schema, the import, the validation rules, and one challenge. |
| 7 | Docker on both computers | **Update George's half; Asha fills in the Mac half** | **Windows (George, December 6):** WSL 2 with a restart, then Docker Desktop. One error: "docker is not recognized", fixed by opening a new terminal. The backend started and 223 of 223 tests passed. The README worked as written, with three small additions suggested. **Mac (Asha):** 223 of 223 tests pass; Asha describes the setup. |
| 8 | Branches and pull requests | **Update the numbers** | **18 pull requests** in the frontend repository: 16 merged, 2 open (#18 code, #17 documents). **19 branches**, none deleted. Separate code and documentation pull requests. Collaborators: both invitations accepted (George's on December 6 at 17:41; Asha's at 18:15). Asha adds the backend's history. |
| 9 | Evidence and validation | **Replace the numbers** | The December 4 figures (225 / 209 / 0 / 16) are the "before". "After" (December 6): **266 / 260 / 0 / 6** on the development server and on the production build. **320 / 314 / 0 / 6** with real changes in the isolated test database. **5 / 5** real outage-and-recovery checks. **223 / 223** backend tests on Windows and Mac. Then add the iPhone (slide 9b below). |
| 9b | **New: testing on a real iPhone** | **Add** | See section 3 below. Screenshots `140`, `141` (before) and `142`, `143` (after), plus George's own phone screenshots if wanted. |
| 10 | Challenges and lessons | **Update** | Keep one of the old examples. Add the strongest new one: **the stage 3A writes went to the presentation database**, and the isolated test database that followed. See section 2. "64 lessons" is now **94**. |
| 11 | Joint implementation | **Rewrite as what happened** | Planned on December 4; done on December 6, stages 0 to 4, each reviewed by George. One mismatch resolved: the interface's "inactive" member is the backend's "suspended". The four findings that waited on the backend (B4, B5, B6, B8) were settled against it. |
| 12 | Live demonstration | **Update** | Use section 4's script. Backup: screenshots `120` to `131` and the recording in section 6. |
| 13 | Conclusions and repositories | **Fill in** | Insert the backend URL (above). Asha's takeaways. The final outcome, once pull request #18 is merged. |

**Also check across the deck:**
- Every "TO COMPLETE" label is gone.
- No slide shows a private detail: the tailnet address, a computer's hardware, or an email address.
- Both names are spelled as on the title slide.

---

## 2. Summary for the slides

### What was built

| | George, frontend | Asha, backend |
|---|---|---|
| Technology | React 19, Vite, react-router | Python FastAPI, PostgreSQL 17, Docker Compose |
| Delivered | Four pages (Dashboard, Books, Members, Loans): responsive from a phone to a 1920-pixel screen; keyboard-accessible; with a live connection indicator | 17 API operations; the Goodbooks-10k import (10,000 books); business rules for loans and members; one error format |
| Operations in the interface | Checkout and return. Add, edit, suspend, reactivate, and remove members. Add, edit, and delete library books (imported books are read-only). Paging and search over 10,000 books, done by the backend. | The same operations, as the API |
| Tests | An interface check of 266 results, plus 54 more with real changes in a test database | 223 tests, passing on Windows and on Mac |

### How the separation helped

**The contract was the backend's own `openapi.json`.** The frontend was designed, built, tested, and merged by December 4 on clearly labeled sample data, with no invented endpoints. That let both halves be built at the same time.

**The cost:** all the risk moved to the day the halves met. When the backend arrived on December 6, the integration was planned from the real specification. It went through five reviewed stages and was finished the same day.

### Collaboration

- **Two public repositories,** cloned side by side, never nested.
- **Every change on a feature branch,** with code and documents in separate pull requests and nothing merged without George's review. Frontend: 18 pull requests and 19 branches, none deleted. **The final merge waits for Asha's review.**
- **The invitations.** The first frontend invitation went to the wrong account of Asha's and expired unnoticed. It was found on December 4 and re-sent to `AshaAbdulkadir`. **Both invitations were accepted on December 6:** George's to the backend at 17:41, Asha's to the frontend at 18:15.
- **Communication.** Asha's backend guide and report (December 6); George's project status email to Asha (December 6), asking Asha to accept the invitation and review pull request #18.
- **Each side tested the other's work on its own computer:**
  - George ran the backend on Windows (223 of 223), and its README worked as written.
  - **Still to do:** Asha runs the frontend on the Mac. *Recommended before the merge.*

### AI mistakes and corrections

**The record.** The journal records each AI mistake with its correction: 60 through December 4, and about 30 more on December 5 and 6. **The lesson for the class is what caught them**, not that they happened.

| Mistake | What caught it | What changed |
|---|---|---|
| The first plan assumed the requirements | George, reading the official brief | Requirements first, from the source |
| "0 failed" reported while hiding 21 open findings | George, asking about the other numbers | Every category is reported, every time |
| **Stage 3A's real checkouts went to the presentation database,** described only as "the local development database" | George asked which database had been used | An **isolated test database** (a second copy of the backend on port 8001) takes every write. The ordinary test cannot write at all. The record names the database every time. |
| A test found its row by a title that repeated between runs, and left a loan open | The next run's numbers | Tests find their own records by something unique, and clean up first |
| A private detail about a computer in a public document | The review before the merge | A review of every document before it is merged |
| A layout bug on a real iPhone (B12) that the emulator did not show | George, on the phone | Emulation predicts; the device decides |

### Testing results

| Stage | Total | Passed | Failed | Observations |
|---|---|---|---|---|
| December 4, before the backend | 225 | 209 | 0 | 16 |
| December 6, final, development server | 266 | 260 | 0 | 6 |
| December 6, final, production build | 266 | 260 | 0 | 6 |
| December 6, with real changes (isolated test database) | 320 | 314 | 0 | 6 |
| Real backend outage and recovery | 5 | 5 | 0 | — |
| Backend's own tests, Windows and Mac | 223 | 223 | 0 | — |
| **Physical iPhone 17 Pro** (George, by hand) | The visual checks of all four pages upright and of Loans sideways passed; **B7 and B12 found, fixed, and verified on the device.** Interaction and accessibility checks **not yet performed** (section 7). |

### Lessons (pick three for the slides)

1. Get the real requirements before planning. *(lesson 1)*
2. Build against the real contract, not a guess. *(2)*
3. Isolate test data from demonstration data before the first write.
4. Emulation predicts; a real device decides. *(50, and the iPhone)*
5. Say who verified what, and how. *(93)*
6. A fix is finished when the person who found the problem has seen it gone, on the device where it appeared. *(94)*

---

## 3. The iPhone story (one slide)

**The setup.** On December 6, George tested the integrated application on a **real iPhone 17 Pro** (Safari, over 5G). It reached the application through George's private Tailscale network, which is not public. Every change it could make went to the isolated test database.

| Time (Central) | What happened | Who, and how |
|---|---|---|
| 5:47 PM | All four pages load with numbers matching the test database. **B7** confirmed: the "Returned" tab is hidden upright. **B12** found: the "Actions" column is clipped sideways. | George, on the phone |
| 5:50 to 6:07 PM | Each finding was given a check that **failed on the old layout**. Fixes: the tabs in two rows on narrow screens, and the overdue note on its own line. All checks pass (266 / 260 / 0 / 6; 320 / 314 / 0 / 6). | The AI, in Edge emulating the phone, approved by George |
| 6:13 PM | B7 passes on the phone; "Actions" visible sideways | George, on the phone |
| about 6:20 PM | B12's overdue dates and red notes pass sideways. **Both fixes verified on the device.** | George, on the phone |

**Before and after:**
- `140-emulated-iphone17pro-portrait-loans-tabs.png` → `142-fixed-iphone17pro-portrait-loans-tabs.png`
- `141-emulated-iphone17pro-landscape-loans.png` → `143-fixed-iphone17pro-landscape-loans.png`

These are emulated at the phone's size. George's own phone screenshots are on the phone and can be added.

**The point for the class:**
- The emulator predicted B7 two days early.
- The emulator **missed** B12.
- The real device found it, and the fix was verified on the same device about half an hour later.

---

## 4. Live demonstration script

**Target:** 3 minutes. The professor asks for a short demonstration of the frontend running against the actual backend on localhost.

**Which database (decided December 7, D1).** The demonstration runs against the **separate demonstration database**: Docker project `week6-library-demo`, port 8002, created December 7 with fresh loan dates. Step 7's checkout and return change only that database. The presentation database (port 8000) and the test database (port 8001) are not used on stage.

### Before class (about 30 minutes ahead, on the presenting computer)

1. Start Docker Desktop and wait for "Engine running".
2. In the backend folder (PowerShell): `$env:API_PORT='8002'; docker compose -p week6-library-demo up -d; Remove-Item Env:API_PORT`. Check `http://localhost:8002/api/health` answers. **Always include `-p week6-library-demo`.**
3. In the frontend folder, on an up-to-date `main`: `$env:VITE_API_BASE_URL='http://localhost:8002'; npm run dev`. Open `http://localhost:5173` in the browser and check that the top bar says **Backend connected**.
4. Open these tabs in order:
   1. `http://localhost:8002/docs` (Asha's API, the demonstration copy);
   2. `http://localhost:5173` (Dashboard).
5. Write down the Dashboard numbers. They change by date: the sample loans' due dates move day by day.
6. Close other applications and notifications. Set the browser zoom to 125 % so the room can read it.
7. Have the backup recording open in a paused video player, and the screenshot slides ready.

### On stage

| # | Time | Who | Do | Say |
|---|---|---|---|---|
| 1 | 0:00 | Asha | Show the terminal with the backend running, then the `/docs` tab. Expand one operation, such as `GET /api/books`. | "This is the backend: FastAPI and PostgreSQL in Docker. Its specification is the contract the frontend was built from." |
| 2 | 0:25 | George | Switch to the Dashboard. Point at the indicator and the counts. | "The frontend, on localhost. Every number comes from Asha's API: 10,000 books, the members, the loans out today." |
| 3 | 0:45 | George | Books. Search `gilgamesh` (shows "1750 BCE"), then `rowling`. Go to the next page. | "Ten thousand books. The backend does the searching and paging; the browser asks for 25 at a time." |
| 4 | 1:15 | George | Point at an imported book's "Read-only" label. | "Imported books are read-only by design. Library-added books can be edited or deleted." |
| 5 | 1:30 | Asha | Members. Search for a member. Point at the suspended member's status. | "Members: active or suspended. A suspended member cannot borrow; the backend enforces it." |
| 6 | 1:50 | George | Loans. Click the tabs (Checked out, Overdue, Returned). Point at a red "days overdue" note. | "Due dates and overdue status come from the backend, not the browser." |
| 7 | 2:10 | George | On the demonstration database (D1, approved December 7). New checkout. Choose a book and a member, then Check out book. The confirmation appears. Then Mark returned and confirm. | "A real change, through the API. The book is on loan, and returned." |
| 8 | 2:45 | Asha | Optional, if time allows: in `/docs`, run `GET /api/loans` to show the same loan. | "The same record, straight from the API." |
| 9 | 3:00 | George | Back to the slides. | |

**Leave out on stage:**
- stopping the backend to show the recovery message (screenshots `130` and `131` cover it);
- the iPhone (its link uses the test database and George's tailnet; screenshots `140` to `143` cover it).

### If something goes wrong

| Symptom | Do |
|---|---|
| The indicator says the backend is unreachable | Check Docker Desktop is running. Run the step 2 command again in the backend folder. Check the frontend was started with port 8002. Reload. |
| The page is blank or out of date | Stop `npm run dev` with Ctrl+C, start it again, and reload with Ctrl+F5. |
| A checkout is refused | Read the message aloud. It is the backend's rule working (for example, a member at the limit). Choose another member. |
| Anything takes longer than 30 seconds to fix | **Switch to the recording** (section 6). Say so plainly: "Here is the same demonstration, recorded on December 8." |

---

## 5. Who presents what (recommended)

Every team member must speak. Suggested length about 10 minutes; **confirm the allowed length with the instructor**.

| Part | Time | Lead | Why |
|---|---|---|---|
| Opening and objective (slides 1 to 2) | 0:45 | George | Sets up the two tracks |
| Architecture and the contract (3) | 0:45 | Asha | It is Asha's API |
| Backend: schema, import, rules, tests (6) | 1:30 | Asha | Asha's own work |
| Frontend and the before-and-after design (4 to 5) | 1:15 | George | George's own work |
| Docker on Windows and Mac (7) | 1:00 | Asha (Mac), then George (Windows) | Each describes their own computer |
| **Live demonstration** (12) | 3:00 | **George drives; Asha narrates the API** | The script's "Who" column |
| GitHub collaboration (8) | 0:45 | George, then Asha | Each repository's owner |
| Testing, and the iPhone (9, 9b) | 1:00 | George | George ran the device tests |
| AI mistakes and lessons (10) | 0:45 | George | Taken from George's journal |
| Integration and conclusions (11, 13) | 0:45 | Both: one takeaway each | Ends with both voices |

**Recommended:**
- **The presenting computer is George's Windows computer.** The integration was tested there and both backends already run on it.
- **Asha's Mac is the fallback,** but only if Asha has run the frontend on it before Thursday (the optional checklist item).

---

## 6. Backup demonstration recording

**Why.** Docker, a port, or the network may fail in class. A recording made beforehand from the merged `main` shows the same thing honestly.

| Item | Plan |
|---|---|
| **When** | After pull request #18 is merged (planned December 7 or 8), from a fresh clone of `main`. Re-record if anything visible changes. |
| **What** | Section 4's steps 1 to 8, about 3 minutes, in one take. Then a separate 30-second clip of the recovery: stop the backend, show the message, start it again. **Record it on the isolated test database (port 8001), so that no rehearsal changes the presentation data.** |
| **Tool** | Windows' own **Snipping Tool** (record a screen region), or **Xbox Game Bar** (Win + Alt + R). Both come with Windows 11: **nothing to install**. Record at 1920 × 1080, with the browser zoom at 125 %. |
| **Audio** | Optional. If recorded, follow the "Say" column. Otherwise, play it silent and narrate live. |
| **Check** | Watch the whole file once. Confirm: the indicator says connected; no private detail is visible (tailnet address, email, other browser tabs, notifications); the text is readable. |
| **Where** | **Not in this repository** (video files are large and the repository is public). Keep it on the presenting computer **and** in George's OneDrive, and give Asha a copy. Record the file name and length in the journal. |
| **In the deck** | Optional: a hidden slide after slide 12 with the video embedded, so switching takes one click. |
| **Third fallback** | The screenshots already in the repository: `120` to `127` (final pages, desktop and phone), `80` to `84` (checkout and return), `130` and `131` (recovery). |

**Fallback order:**
1. the live demonstration;
2. the recording;
3. the screenshots.

Say which one is being shown.

---

## 7. Tests still not performed (do not present as passed)

**Physical iPhone 17 Pro**, from `INTEGRATION_TESTING_CHECKLIST.md`, section 11:
- landscape view of Dashboard, Books, and Members;
- the menu;
- **B11** (does Safari zoom in when a field is tapped);
- **B10** (tapping a shortened email);
- **A10** (tap targets);
- **A9** (a decision);
- search and paging;
- checkout and return;
- member and book forms with validation;
- closing forms and dialogs;
- scrolling;
- text size 150 %, Dark Mode, Reduce Motion;
- VoiceOver (optional).

**Other:**
- **A11:** a real Windows contrast theme.
- **Asha running the frontend on the Mac.**
- **Testing `main` from a fresh clone** (after the merge).
- **The demonstration rehearsed on the presenting computer.**

**On slides, say exactly this:** "Verified on the iPhone: the layout of all four pages upright, Loans sideways, and both mobile fixes. Interaction and accessibility checks on the phone are not yet done."

---

## 8. Decisions waiting for George

| # | Decision | Options | Recommendation |
|---|---|---|---|
| D1 | **Decided December 7: (b), approved by George; created the same day.** Which database the live demonstration writes to | (a) the presentation database (port 8000); (b) **Asha's proposal: a new demonstration database**, `week6-library-demo` on port 8002, with fresh dates; (c) no write live, the recording instead | **(b)**, Asha's proposal (December 7 update). Nothing existing is touched, and the loan dates are fresh. Creating it is a new Docker project, which needs George's approval. Start the frontend with `VITE_API_BASE_URL=http://localhost:8002`. |
| D2 | The stage 3A test records in the presentation database: member 7 ("UI Check Test Member") and loans 11 to 13, all returned | (a) leave them and mention them; (b) reset the database (deletes everything, and also refreshes the loan dates) | **(a)**, unless a reset is wanted for fresh dates. A reset only with explicit approval, on Thursday morning, followed by a check. |
| D3 | The presenting computer | George's Windows computer; Asha's Mac | **George's Windows computer**, with the Mac as fallback if Asha runs the frontend on it first |
| D4 | The split of speaking parts | Section 5, or the team's own | Agree it with Asha by December 8 |
| D5 | ~~The formal GitHub review request~~ | | **Resolved:** Asha approved pull request #18 on December 6 without it |
| D9 | George's own iPhone screenshots on slide 12 | Add them beside the emulated images; or keep the emulated images, labeled as such | Optional. The emulated images are honest as labeled. |
| D10 | **Decided December 7: documented as known, non-blocking findings B13 and B14, for future improvement.** Asha's code items R1 (iPhone year keypad) and R2 (page controls at 320 pixels on the Mac) | Fix before the merge (a new commit, then a fresh look from Asha); or merge first and fix after | **After the merge,** unless George wants them in the submission: both are small, and neither blocks anything. |
| D11 | The draft label on slide 1 | Remove it once both partners have reviewed the deck | Remove it before the Canvas upload |
| D12 | The stale Tailscale entry for the iPhone (port 8445) | Keep it for the remaining phone tests; or remove it now | Keep it until the phone tests are done, then remove it (`tailscale serve --https=8445 off`). Asha's item list asks for this too. |
| D6 | When the iPhone link is removed (`tailscale serve --https=8445 off`) | After the remaining phone tests; or now | After the remaining phone tests, and **before Thursday** |
| D7 | Whether to run the remaining iPhone checks before the presentation | Run them (about 30 minutes); or present them as not done | Run checkout, return, and B11 at least: they are the ones most likely to be asked about |
| D8 | The presentation's length | Ask the instructor | Ask now; section 5 assumes about 10 minutes |

---

## 9. Presentation readiness checklist

**Content**
- [x] The presentation notes and the draft deck reviewed against the current evidence. *December 6.*
- [x] The iPhone results and the before-and-after screenshots recorded (`140` to `143`). *December 6.*
- [x] The demonstration script, the speaking split, and the backup plan written (this document). *December 6.*
- [ ] George updates the deck from section 1. *Owner: George.*
- [ ] Asha fills in slides 6, 7 (Mac), 8 (backend history), and 13, and reviews everything said about the backend and about Asha. *Owner: Asha.*
- [ ] The final numbers re-checked after the merge (pull requests, branches, test results).
- [ ] The allowed length confirmed with the instructor (D8).

**Demonstration**
- [x] Pull request #18 merged (after Asha's review and George's approval), so the demonstration runs from `main`. *December 7, 8:20 AM; #17 right after. A fresh clone of `main` works against the demonstration database.*
- [ ] Update the deck's slides 13 and 14: "Not yet merged" becomes "Merged December 7", and "16 merged (2 open)" becomes "18 merged". Speaker notes on both say to update them on the day.
- [x] D1 decided by George: the separate demonstration database on port 8002, created December 7.
- [ ] D2 (the stage 3A records in the presentation database): no longer affects the demonstration; leave them unless George decides otherwise.
- [ ] The backup recording made, checked, and stored in two places (section 6).
- [ ] The demonstration rehearsed on the presenting computer, timed, with both speakers.
- [ ] On Thursday: Docker and both halves started 30 minutes early; the Dashboard numbers written down.

**Submission**
- [ ] The final deck saved as PowerPoint **and** PDF.
- [ ] George uploads `Module 8 - Library Application - Carlson & Abdulkadir.pptx` (or its PDF) to Canvas before 5:30 PM, December 10.
- [ ] Asha uploads the same file (or its PDF) to Canvas before 5:30 PM, December 10.
