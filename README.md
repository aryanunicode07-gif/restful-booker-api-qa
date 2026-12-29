# Restful-Booker API QA Automation

End-to-end API testing, contract validation, negative/security boundary checks, and data-driven automation for **Restful-Booker** (`https://restful-booker.herokuapp.com`) using Playwright `APIRequestContext`.

## Scope & Coverage (20 Test Cases)
| Suite | File | Count | Focus Areas |
| :--- | :--- | :---: | :--- |
| CRUD & Auth | `tests/booking-crud-auth.spec.js` | 9 | `/ping`, `/auth`, `POST`/`GET`/`PUT`/`PATCH`/`DELETE`, `403`/`404` checks |
| Contract & Negative | `tests/api-contract-negative.spec.js` | 6 | Headers, `<2000ms` SLA, schema/types, bad auth, missing fields, `404` |
| Data-Driven | `tests/api-data-driven-filters.spec.js` | 2 | JSON fixtures (`test-data/bookings.json`), query filters, cleanup |
| Security & Boundary | `tests/api-security-boundary.spec.js` | 3 | XSS/SQLi payload check, date-order rule, malformed ID handling |

## Supporting Artifacts
- `helpers/booking-client.js` — Reusable API client & auth cookie helper
- `docs/api-observations.md` — API quirks, status gaps & triage notes
- `docs/api-test-matrix.md` — Case-by-case traceability matrix
- `.github/workflows/api-tests.yml` — CI execution & HTML report artifact

## Run Locally
```bash
npm install
npx playwright test --reporter=list
npx playwright show-report
