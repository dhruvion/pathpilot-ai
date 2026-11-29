# PATHPILOT AI — Source Repair Summary

## What was repaired

- Unknown values and interest names no longer fall back to AI/ML Engineer or another default career.
- `Not Sure` (including human-readable variants) clears the active career and removes career-specific roadmap/gap data.
- Interest values remain separate from canonical career IDs.
- Dashboard displays three explicit recommendation cards when no career is active; each card has a working selection action.
- The dashboard career dropdown supports switching between all tracks and clearing the active target.
- Persisted selected-career identity and role-dependent plan data are canonicalized from the career registry and current student profile, preventing stale title/roadmap data from another career surviving a save or reload. The dedicated active-career key is treated as the single source of truth and the plan snapshot is reconciled to it.
- The local server prints only the successfully bound URL when port 3000 is busy; it retries on port 3001.
- API payload size and static path handling were tested; malformed JSON and unsupported target roles return errors.
- Unverified salary and labour-market percentages were removed from career data and clearly marked as unavailable in preview mode.
- Landing-page wording and README accurately describe the current rules-based preview, not live AI inference.

## Verification performed in the repair environment

`npm test` passed:

- 17 application state tests
- Dashboard controller/render integration assertions using a DOM shim
- API contract tests

Node syntax checks passed for the frontend modules, Netlify function, dev server and test files.

Local HTTP smoke tests passed for:

- `GET /` — HTTP 200
- `GET /api/status` — HTTP 200
- A valid `Not Sure` career-plan request — HTTP 200 with `activeCareerId: null` and separate recommendations
- Interest label passed as a desired career — HTTP 400
- Oversized request — HTTP 413
- Malformed JSON — HTTP 400
- Encoded path traversal attempt — HTTP 403
- Port 3000 occupied — server correctly retried on port 3001 and served HTTP 200

## Important limits

- The current product is a deterministic rules-based preview. It is not live AI-generated. Market salary and hiring outlook feeds are also not connected; the interface does not present made-up salary or growth percentages. The hackathon's AI-integration criterion remains unresolved.
- The UI event/render test runs the actual application controller against a lightweight DOM shim. A full visual browser run and real device testing have not been completed in this environment.
- The user must verify the project on their Windows machine using the exact URL printed by `npm start`.
