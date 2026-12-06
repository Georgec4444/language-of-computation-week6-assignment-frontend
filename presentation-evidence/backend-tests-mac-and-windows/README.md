# Backend tests on Mac and on Windows

**The same 223 backend tests pass on both team members' computers, test for test.**

| | Asha's Mac | George's Windows computer |
|---|---|---|
| Operating system and processor | macOS, Apple silicon (arm64) | Windows 11 Home, Intel-compatible (amd64), through WSL 2 |
| Docker Desktop, Engine, Compose | 4.90.0, 29.7.2, v5.5.1 | 4.101.0, 29.10.1, v5.8.1 |
| Python inside the container | 3.13.18 | 3.13.18 |
| Backend code | The final run recorded in the backend's `docs/TEST_RESULTS.md` (step 5), before the API was merged | `main` at commit `473c12f`, after the merge |
| Module 6 tests | 164 passed, 0 failed, 41.53 s | 164 passed, 0 failed, 30.05 s |
| Module 4 regression tests | 59 passed, 0 failed, 6.21 s | 59 passed, 0 failed, 5.96 s |
| **Total** | **223 passed** | **223 passed** |

**Test for test.** The verbose Windows output in this folder was compared name by name with the Mac output in the backend repository. All 164 Module 6 test names and all 59 Module 4 test names are the same on both computers, and every outcome is "passed" on both.

## Files

| File | What it is |
|---|---|
| `2026-12-06-windows-module6-tests.txt` | Raw output, Windows, December 6, 15:25. Command (PowerShell, in the backend folder): `docker compose run --rm api python -m pytest -v -rA` |
| `2026-12-06-windows-module4-tests.txt` | Raw output, Windows, December 6, 15:26. Command: `docker compose run --rm -w /app/module4 api python -m pytest -v` |

The Mac output is Asha's and stays in Asha's repository: `docs/test-results/2026-12-06-step5-module6-tests.txt` and `docs/test-results/2026-12-06-step5-T01-module4-regression.txt` in `AshaAbdulkadir/language-of-computation-week6-assignment-backend`.

## How the Windows runs were made

- Both suites were also run once earlier the same afternoon (15:00), without the verbose option, with the same result: 164 and 59 passed. The verbose run was made so that each test name could be compared.
- The tests create and drop their own databases. The backend's dashboard counts were compared before and after each run and were identical, so the application's data was not touched.
- **Use PowerShell on Windows**, as the backend's README says. Typed into Git Bash, the Module 4 command fails before any test runs, because Git Bash rewrites the folder `/app/module4` into a Windows path. That happened once on December 6 and is recorded in `DEVELOPMENT_LOG.md`.
- The one warning in the Module 6 output is a deprecation notice from a test library. Asha's Mac run shows the same warning.
