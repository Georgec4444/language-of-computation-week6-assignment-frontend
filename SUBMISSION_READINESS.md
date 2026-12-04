# Module 6 Submission Readiness Checklist

**Project:** Module 6 library application (books, members, loans), MSAI-5523, Lipscomb University
**Written:** December 4, 2026
**Deadline:** December 9, 2026

## Read this first

**The official Module 6 assignment brief is not in this repository, and it was not available when this checklist was written.** This checklist therefore cannot say what the assignment requires beyond what George has stated in recorded development sessions.

It is in three parts, and they should not be confused:

- **Part A. Confirmed.** Stated by George in a recorded session. Each item gives its source.
- **Part B. Not confirmed.** Things an assignment like this often asks for. **Each one must be checked against the official brief.** They are questions, not requirements.
- **Part C. Recommendations.** Good practice chosen by the team or suggested by the AI assistant. Not requirements.

**First action: George reads the official brief and the grading rubric, then corrects parts A and B.**

---

## Part A. Confirmed requirements

| # | Requirement | Source | State on December 4 |
|---|---|---|---|
| A1 | The application manages books, members, and loans. | George, November 23, after reading the official brief | Interface built for all three. No real data yet. |
| A2 | George builds the frontend with React and Vite, in JavaScript. | George, November 23 | Done. |
| A3 | Asha builds the backend with Python, FastAPI, and PostgreSQL in Docker, in a separate repository. | George, November 23 | In progress. Not yet received. |
| A4 | The frontend uses the real backend. No invented endpoints and no mock backend. | George's rule, November 23, repeated in every session since | Kept. The frontend contains no API code. |
| A5 | The deadline is December 9, 2026. | George, December 4 | Five days away. |

Whether A4 is an assignment requirement or a team rule is not recorded. It is kept either way.

- [ ] A1 works on real data: books, members, and loans can each be listed.
- [ ] A3 is received, runs in Docker on George's computer, and the frontend is connected to it.
- [ ] Everything is submitted before the deadline.

## Part B. Not confirmed: check each against the official brief

- [ ] **What exactly is submitted?** A repository link, a file upload, a written report, a video, a live demonstration, or several of these?
- [ ] **One submission or two?** Does each partner submit, and is the frontend submitted separately from the backend?
- [ ] **Which operations must work?** Listing only, or also adding, editing, and deleting? Checking out and returning loans?
- [ ] **Which branch is graded?** If `main`, pull request #1 must be merged first: `main` currently holds no application.
- [ ] **Must the frontend and backend live in one repository,** or are two acceptable?
- [ ] **Is a README required, and what must it contain?** Run instructions, screenshots, team roles?
- [ ] **Are tests required?** Of what kind, and how many?
- [ ] **Is a reflection or a written summary required?** Of what length?
- [ ] **Must AI use be disclosed, and in what form?** The development journal records it in detail, but the brief may ask for a specific statement.
- [ ] **Is deployment required,** or is running on a local computer enough?
- [ ] **Are there rules about the interface,** such as accessibility, responsive design, or specific pages?
- [ ] **How is partner work assessed?** Is a statement of who did what required?
- [ ] **Is there a late policy,** and what should the team do if one half is late?
- [ ] **Does Module 6 feed the Module 8 presentation directly?** If so, what must be kept?

## Part C. Recommendations (not requirements)

**Before the backend arrives**

- [ ] Install Docker Desktop on George's computer and confirm `docker run --rm hello-world` works. *Not installed as of December 4.*
- [x] Approve or reject the Dashboard redesign. *Approved by George and committed December 4.*
- [ ] Decide whether to merge pull request #1. *George, December 4: not until the official Canvas instructions have been reviewed.*
- [ ] Send Asha the eight questions in `BACKEND_INTEGRATION_PROCEDURE.md`, phase 0.
- [ ] Run the iPhone checks in `INTEGRATION_TESTING_CHECKLIST.md`, section 11. They need no backend.

**The application**

- [ ] Every page shows real data, with loading, empty, and error states.
- [ ] With the backend stopped, every page says so clearly. No blank pages.
- [ ] No sample data, preview switches, or "Backend not connected" placeholders remain.
- [ ] The browser console shows no errors in normal use.
- [ ] `npm run lint`, `npm run build`, and `npm run test:ui` pass. Every changed result is explained.

**The repository**

- [ ] `README.md` explains how to start the backend and the frontend together, from a fresh clone, and its status list is up to date. *The status list on `main` is out of date today.*
- [ ] A person who has never seen the project can follow the README and reach a working application. Test this from a fresh clone in an empty folder.
- [ ] `.env` is not committed. `.env.example` is.
- [ ] No passwords, keys, private addresses, or personal details are in either repository. *The frontend repository is public.*
- [ ] `main` holds the finished work, and no pull request is left open by accident.
- [ ] `DEVELOPMENT_LOG.md` covers every session, including what failed.

**The partnership**

- [ ] George and Asha have run the finished application together at least once.
- [ ] George and Asha agree on what will be said about who did what.
- [ ] Asha has read what the frontend journal says about the backend and about Asha, and agrees it is fair.

**Known limits to state openly in the submission**

- Tested by script in Microsoft Edge only. No other desktop browser is installed on the development computer.
- Not tested with a screen reader.
- Eight findings from November 30 are still open, and two were added on December 4, one of which is partly fixed (`INTEGRATION_TESTING_CHECKLIST.md`, section 8).
- The purple and gold are approximations of Lipscomb's colors, not confirmed official values.
