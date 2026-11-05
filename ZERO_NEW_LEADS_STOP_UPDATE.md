# MeetingAutomator zero-new-lead auto-stop update

## Behavior
- Lead Settings includes `Stop after consecutive requests with 0 new leads`.
- Default threshold: 5; allowed values: 1–100.
- During an automated multi-area lead-generation run, each successful Google Places page that adds 0 NEW unique leads increments the consecutive counter.
- Duplicate-only pages count as zero new leads and do not reset the counter.
- A page that saves at least one new unique lead resets the counter to zero.
- Once the threshold is reached, the frontend stops making further Places search calls and shows the reason.
- Manual Stop button and existing request/budget caps remain in place.

## Database migration (existing VPS database)
Run the SQL in `USAGE_SYNC_ZERO_NEW_LEADS_MIGRATION.sql` before deploying the updated backend:
`ALTER TABLE lead_usage_settings ADD COLUMN IF NOT EXISTS max_consecutive_zero_new_leads INTEGER NOT NULL DEFAULT 5;`

## Safety note
This stop threshold applies to the multi-request lead-generation workflow in the admin UI. It does not change the behavior of a single direct API request. The admin frontend obtains the setting from the usage settings API.

## Validation
Source modifications have been made to the supplied backend/admin ZIPs. Maven/Next build tests were not run in this environment; run both project build checks before production deployment.
