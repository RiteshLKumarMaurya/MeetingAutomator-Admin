# Workspace Employee/Auth Implementation QA (2026-11-06)

## Implemented in this source package
- Main login chooser with Admin Login / Employee Login; prior login retained at `/login/legacy`.
- Firebase email/password Workspace Admin login and one-time workspace bootstrap.
- Workspace Admin receives access to existing `/dashboard` APIs after server Firebase UID verification.
- Employee login with company/workspace ID + username/email + password.
- BCrypt employee password storage; temporary-password first-login requirement.
- Employee create/edit/deactivate/reset password, roles, teams, Team Lead assignment.
- Separate Employee workspace and assigned-lead view.
- Lead assignment to individual employees or teams, status/notes/follow-up updates.
- Employee JWT `realm` and `sessionVersion`; deactivation/password reset/role/team change invalidates old employee tokens.
- Admin/employee logout, Firebase token refresh path, local auth cache clearing and cross-tab sign-out handling.
- SQL migration and setup docs.

## Checks performed
- Frontend: all 71 TypeScript/TSX source files transpiled with the TypeScript compiler API; no syntax diagnostics.
- Backend: all Java sources passed a `javac` parser/syntax scan (no syntax errors detected).
- Manual review: new endpoint mappings, role checks, JWT realms, company ID boundaries, Firebase UID linking and SQL columns.

## Checks NOT completed (environment limitation)
- Full `npm ci` and Next.js typecheck/build: package installation timed out in this environment.
- Maven/Spring Boot compile and tests: Maven wrapper could not download Maven from Maven Central due network timeout.
- Database migration execution, Firebase sign-in, and end-to-end browser tests: not available without the client's staging DB/Firebase credentials.

## Required staging validation before production
1. Backup database.
2. Apply the SQL migration in `src/main/resources/db/manual/V20261106__lead_workspace_employees_and_assignment.sql`.
3. Set Firebase service account path, Firebase Web config and `LEAD_WORKSPACE_SETUP_SECRET`.
4. Test Admin bootstrap/login, `/dashboard` access, create team/employee, employee login, lead assignment, lead update, password reset, employee deactivation and both logout flows.
5. Verify employee API access is denied for unassigned leads and legacy admin endpoints.
6. Run `npm ci && npm run check` and `./mvnw test` in a network-enabled build environment.

This report does not claim production-ready/zero-bug status because full build and integration checks could not run here.
