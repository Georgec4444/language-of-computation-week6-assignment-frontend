# The isolated test database (from December 6, 2026, stage 3B)

## Why it exists

Stage 3A's real checkouts and returns were made in the database that will be used for Thursday's demonstration. The test records it left there are listed in `stage-3a-real-transactions.md`. On December 6 George asked whether that database was isolated (it was not) and decided that **all further write testing uses an isolated test database, to protect the presentation data.**

## How it was made, without changing Asha's repository

A second, separate copy of Asha's backend, started from the same folder with a different Docker project name and port. Only command-line options are used; no file in the backend repository changes.

PowerShell, in the backend folder:

```
$env:API_PORT = '8001'
docker compose -p week6-library-test up --build -d
Remove-Item Env:API_PORT
```

It was healthy 9 seconds after starting, with a fresh copy of the Goodbooks-10k data and Asha's demonstration members and loans.

## What is separate

| | Presentation | Test |
|---|---|---|
| API address | `127.0.0.1:8000` | `127.0.0.1:8001` |
| Containers | `week6-library-api-1`, `week6-library-db-1` | `week6-library-test-api-1`, `week6-library-test-db-1` |
| Docker network | `week6-library_default` | `week6-library-test_default` |
| Data volume | `week6-library_pgdata` | `week6-library-test_pgdata` |

The two databases cannot reach each other: each runs on its own private network, and neither database port is published to the computer.

## How the tests use it

- The ordinary interface check (`npm run test:ui`) runs against the presentation backend and changes nothing. Every request that would change data is answered inside the test browser, and the backend's counts are compared before and after.
- Write mode refuses the presentation backend. `npm run test:ui -- --write` stops at once if the backend address is port 8000.
- For write tests, the app is served on port 4173 (an address the backend allows) and pointed at the test backend:

```
VITE_API_BASE_URL=http://localhost:8001 npx vite --port 4173 --strictPort
UI_BASE_URL=http://localhost:4173 UI_API_URL=http://localhost:8001 npm run test:ui -- --write
```

## Records in the test database

### Stage 3B (December 6, write run 1, 16:23)

| Record | State |
|---|---|
| Member 7, UI Check Test Member (`ui-check.test-member@example.edu`) | Active. Created by the test script for checkout tests. |
| Loan 11, book 10000 to member 7 | Returned |
| Member 8, UI Check Member 1206222409 | Added, edited, suspended, reactivated, and **removed** through the interface |

**The presentation database was compared before and after the run, and was unchanged:** 7 members, 13 loans, 8 out, 9,992 copies on the shelf.

### Stage 3C (December 6, two write runs, 16:40 and 16:45)

| Record | State |
|---|---|
| Loans 12 and 14, book 10000 to member 7 | Returned (stage 3A's checks, repeated) |
| Members 9 and 10 | Added and removed through the interface (stage 3B's checks, repeated) |
| Books 1,000,000 and 1,000,002, "UI Check Book …" | Added and edited through the interface, then lent once and returned (loans 13 and 15). **Kept:** a lent book cannot be deleted. |
| Books 1,000,001 and 1,000,003, "UI Check Book … To Delete" | Added and **deleted** through the interface |

The test database afterwards: 10,002 books, 7 members, 15 loans, 8 out. **The presentation database was unchanged by both runs.**

### Stage 4 (December 6, write runs at 17:02 and 17:11)

| Record | State |
|---|---|
| Loans 16 and 18 | Returned |
| Members 11 and 12 | Added and removed through the interface |
| Books 1,000,004 and 1,000,006 | Added, edited, lent once and returned (loans 17 and 19); kept |
| Books 1,000,005 and 1,000,007 | Added and deleted through the interface |

At 17:05 the test backend's API container was also stopped and started again, to test recovery (5 of 5 checks passed).

The test database afterwards: 10,004 books, 7 members, 19 loans, 8 out. **The presentation database was unchanged.**

## Stopping it, and what not to do

- `docker compose -p week6-library-test down` stops the test backend and keeps its data.
- `docker compose -p week6-library-test down -v` would delete the test data. Even though this is only the test copy, it is not run without George's approval.
- **Never run either command without `-p week6-library-test`.** Without it, the command acts on the presentation backend.

## A third copy: the demonstration database (December 7)

Approved by George on December 7, following Asha's suggestion in the review of pull request #18. It gives the live demonstration fresh loan dates without touching the other two databases.

| | Presentation database | Test database | **Demonstration database** |
|---|---|---|---|
| Docker project | `week6-library` | `week6-library-test` | **`week6-library-demo`** |
| Port | 8000 | 8001 | **8002** |
| Data volume | `week6-library_pgdata` | `week6-library-test_pgdata` | **`week6-library-demo_pgdata`** |
| Used for | Read-only checks | Every write test | **The live demonstration on December 10** |

**Started** from the backend folder (PowerShell), from the local clone at `473c12f`. Backend `main` is now `f1e48d0`, but its only later pull request (#3) changed documentation, not code.

```powershell
$env:API_PORT='8002'; docker compose -p week6-library-demo up --build -d; Remove-Item Env:API_PORT
```

**Result, December 7:**
- Healthy 10 seconds after the start.
- 10,000 books, 6 members (5 active, 1 suspended), and 10 loans: 4 on loan, 2 due soon, 2 overdue, 2 returned.
- Loans dated from November 28 to December 5, relative to December 7. No test records.
- The frontend's origin (port 5173) is allowed.

**Checked unchanged, before and after:**
- the presentation database: 10,000 books, 7 members, 13 loans;
- the test database: 10,005 books, 7 members, 21 loans.

The backend clone showed no changes.

**To use it:**
- Start the frontend with `VITE_API_BASE_URL=http://localhost:8002`.
- Stop it with `docker compose -p week6-library-demo down`.
- **`down -v` deletes its data.** Recreating it on Thursday morning for fresher dates is done only with George's approval, and only with `-p week6-library-demo`.
