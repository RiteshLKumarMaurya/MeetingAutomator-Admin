# Workspace role-permission frontend update (2026-11-06)

- Employee login now routes Manager to `/workspace/manager`, Team Lead to `/workspace/team-lead`, and Employee to `/workspace/employee`.
- Employee page blocks Manager and Team Lead role sessions from entering the Employee-only page.
- Added Manager and Team Lead workspace pages based on existing employee lead workflow.
- Added lead assignment UI using employee/team IDs; backend validates permissions and team membership.

Build verification was not possible in this environment because frontend dependencies are not installed (`next: not found`). Run `npm ci && npm run build` locally before deployment. Staging and role-by-role integration tests are required before production.
