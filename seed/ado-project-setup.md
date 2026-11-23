# Azure DevOps setup for az401-demo (run after Paul signs in) — PLACEHOLDER SAMPLE

Organization: `[PLACEHOLDER: ADO org name on the Paul Furlan Entra tenant]`

1. Create project **az401-demo** — Private, Git, **Agile** process.
   `az devops project create --org https://dev.azure.com/<org> --name az401-demo --process Agile --visibility private`
2. Seed work items: Boards → Work items → Import Work Items → `seed/work-items.csv` (or `seed/seed-work-items.sh`).
   Then make sure the Bug is in State **Active** (DEMO-01 step 3 asks for "active bugs").
3. DEMO-04 source repo: create Azure Repos repo **az401-demo-legacy** and push this sample's history:
   `git remote add ado https://dev.azure.com/<org>/az401-demo/_git/az401-demo-legacy && git push ado --all && git push ado --tags`
4. DEMO-04: create one PR in Azure Repos (branch `feature/readme-badge`), add two comments, complete it.
5. DEMO-04: branch policies on `main` of az401-demo-legacy: minimum reviewers 1, check for linked work items, limit merge types (squash), build validation (after the pipeline exists), automatically included reviewer.
6. DEMO-05 creates feed **az401-feed** on camera (project-scoped).
7. DEMO-06: agent pool **Default** (or `az401-selfhosted`) with the self-hosted agent from `../agent/`.
   Grant `az401-demo Build Service (<org>)` the **Feed Publisher (Contributor)** role on az401-feed.
