# MeetingAutomator Workspace Admin & Employee Login

This module is added alongside the existing admin auth/login; it does not replace the legacy auth routes.

## Frontend configuration
Set these public Firebase web config values in the admin app environment:
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- optional `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- optional `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`

Enable Email/Password provider in Firebase Authentication.

## Backend configuration
- Keep `FIREBASE_SERVICE_ACCOUNT_PATH` pointing to a service-account JSON file (server only).
- Set `LEAD_WORKSPACE_SETUP_SECRET` to a long, random secret. Do not put it in any `NEXT_PUBLIC_*` variable or frontend source.
- `jwt.secret` must remain a sufficiently long Base64-encoded key (existing backend JWT configuration).

## One-time bootstrap
1. Create the initial admin in Firebase Authentication.
2. Visit `/workspace/setup`.
3. Enter company name, Firebase admin email/password and backend setup secret.
4. Save the returned workspace/company ID.
5. Admin signs in from `/login` -> Admin Login.
6. Admin creates employees and teams in `/workspace/admin`.

Employee login requires the workspace ID and credentials. Employees are created by an Admin; there is no employee self-registration.

## Current implementation notes
- Admin identity uses Firebase ID token verification in Firebase Admin SDK.
- Employee passwords are BCrypt hashes and temporary passwords can require a change.
- Employee JWT sessions expire after 14 days; local logout removes the stored session.
- Existing `/login/legacy` preserves the prior MeetingAutomator login.
- Workspace bootstrap is intentionally first-workspace-only per database and requires the backend secret.
- Workspace APIs are protected by server-side token verification and company-scoped repository operations.

## Important rollout
Back up the database and test on staging before production. This code does not automatically migrate existing Lead Generation data or assign existing CRM records to employees; lead ownership/team filtering must be connected to your existing Lead Generation schema in a separate migration.
