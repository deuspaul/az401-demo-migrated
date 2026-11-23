<!-- PLACEHOLDER: build status badge goes here after DEMO-06 -->
> ## ⚠️ PLACEHOLDER SAMPLE — not the final course app
> This repository is a minimal stand-in built only so the AZ-401 demos (DEMO-00 to DEMO-06) can be recorded.
> It will be replaced by the final course sample app. Do not treat its code, names or numbers as course content.

# az401-demo — placeholder sample API

A tiny Node.js web API (no framework, `node:http`) with Jest unit tests that write **JUnit** and **Cobertura** reports,
plus a small npm library at `packages/demo-utils` (`@az401/demo-utils`) used by the Azure Artifacts demos.

| Item | Value |
|---|---|
| Azure DevOps project | `az401-demo` (Agile process) |
| GitHub repo (public, demo only) | `deuspaul/az401-demo` |
| Azure Artifacts feed | `az401-feed` (project-scoped) |
| npm library | `@az401/demo-utils` in `packages/demo-utils` |
| Coverage threshold | `coverage-threshold.txt` (line coverage %, currently 80) |

## Run locally
```
npm ci
npm test                 # unit tests + coverage → test-results/junit.xml, coverage/cobertura-coverage.xml
npm run coverage:check   # fails if line coverage < coverage-threshold.txt
npm start                # http://localhost:3000/api/items
npm run test:integration # needs the API running; BASE_URL defaults to http://localhost:3000
```

## Endpoints
- `GET /api/items?limit=N` — list catalog items (known bug: `limit=0` returns everything; tracked as a seeded Bug work item)
- `GET /api/items/:id` — one item, 404 if missing
- `GET /api/version` — app version
- *(no `/health` yet — it is added on camera in DEMO-02 from the "Add health endpoint" user story)*

## Deliberate demo hooks
- **Known bug** (`limit=0`) — matches the seeded Bug in `seed/work-items.csv`; intentionally untested.
- **Coverage gate** — `tests/unit/demo-utils.test.js` covers most of `@az401/demo-utils`; commenting it out drops
  line coverage below 80 % so the DEMO-06 build-validation gate fails on camera.
- **Secret scan** — `scripts/scan-secrets.sh` runs in CI and fails on private-key / connection-string patterns
  (DEMO-03 step 7: the server-side check catches a `--no-verify` commit).

No secrets are stored in this repository. Feed credentials belong in the user-level `~/.npmrc`, never here.
