# Stage 3A: real checkouts and returns, December 6, 2026

The first time the frontend changed data in Asha's backend. Every record created is listed here, because a loan can never be deleted.

## Where the writes went

Checked before any write, on George's Windows computer:

| Check | Result |
|---|---|
| The API's address | Published only on this computer: `127.0.0.1:8000` |
| The database | The local `db` container, reached only inside Docker's private network. No port published to the computer. Data in the Docker volume `week6-library_pgdata`. |
| Docker | The local Docker Desktop (`desktop-linux`) |
| The frontend's backend address | `http://localhost:8000` (no `.env` file overriding it) |
| The test script | Refuses to make any write unless the backend's address is this computer and the backend is answering |

## Records created by testing

| Record | Created | State now | How it was made |
|---|---|---|---|
| Member 7, **UI Check Test Member**, `ui-check.test-member@example.edu` | 16:01, first write run | Active, no loans out. Kept on purpose for later test runs. It has a loan history, so the backend will not let it be removed (it can be suspended). | Created once by the test script, through the backend's `POST /api/members` |
| Loan 11: "The First World War" (book 10000) to member 7 | 16:01, write run 1 | Returned the same day | Checkout and return **through the interface** |
| Loan 12: the same book to member 7 | 16:04, write run 2 | Returned the same day | Checkout through the interface. The run stopped before its return step (a fault in the test, see the journal); the next run returned it first, through the backend, and logged it. |
| Loan 13: the same book to member 7 | 16:06, write run 3 | Returned the same day | Checkout and return **through the interface** |

Book 10000 was chosen because it is the available imported book with the highest number: far from the demonstration loans.

**Effect on the database, from the backend's own summary:**

| | Before stage 3A | After stage 3A |
|---|---|---|
| Members | 6 (5 active, 1 suspended) | 7 (6 active, 1 suspended) |
| Loans in the history | 10 | 13 |
| Loans out | 8 | 8 |
| Returned loans | 2 | 5 |
| Copies on the shelf | 9,992 | 9,992 |

The shelf and the loans out are exactly where they started. Nothing was deleted, reset, or changed in Asha's repository.

## What was tested with real transactions (write run 3: 20 checks, all passed)

| Kind | Checks |
|---|---|
| Successful checkout through the interface | The form closes; a message names the book, the member, and the due date; focus returns to "New checkout". The backend recorded today's date and a due date 14 days later. The counts moved by exactly one loan and one copy. The loan appears as "On loan". The Books page shows the copy as lent. |
| Refusal through the interface | A member who already has 5 loans: the form shows the backend's own message and keeps both choices; nothing is saved. |
| Business rules at the backend | Refused, and saved nothing: the same book twice to the same member (409); a book with no copy on the shelf (409); a suspended member (409); a book that does not exist (404); a checkout that sends its own due date (422). The interface does not offer any of them. |
| Successful return through the interface | A confirmation names the book and member; after it, a message says what was returned and receives focus; the row says "Returned". The backend recorded today's date. The shelf and the loans out are back where they started. |
| Rules after the return | The same loan cannot be returned twice (409); a loan that does not exist gives 404. |

## What was tested without changing data (every run)

16 checks: the working form, searching for the book and the member, the field messages when nothing is chosen, "Checking out…" while the request is on its way, and what happens when the backend refuses or cannot be reached. Those requests were answered inside the test browser and never reached the backend; the backend's counts were compared before and after.

## Screenshots

`screenshots/80` to `85`: the filled checkout form, the success message, the refusal at the five-loan limit, the return confirmation, the return message, and a refused return (simulated).
