# MeetingAutomator Usage Sync Update

## Changes in this source package
- Google Cloud Monitoring snapshot now requests Places API request counts for:
  - Today (Asia/Kolkata day boundary)
  - Current month-to-date (Asia/Kolkata month boundary)
  - Last 24 hours
- Admin Lead Settings page displays those three Google-reported metrics and compares Google month-to-date count against the app's own request ledger.
- Google Cloud Billing BigQuery snapshot now aggregates Google Places billing export rows from the start of the current month (Asia/Kolkata) through the latest exported data.
- Admin page refresh behavior:
  - App-local usage ledger: every 60 seconds
  - Google Cloud Monitoring: every 5 minutes
  - BigQuery billing export: every 30 minutes while the settings page is open
  - Manual Sync Now remains available

## Important interpretation
- Google Cloud Monitoring is delayed/sampled; the counts are not guaranteed real-time.
- App-ledger counts represent requests reserved/logged by MeetingAutomator and can include failed attempts.
- Google Monitoring counts are project-level and may include traffic from other API keys/apps in the same project.
- Billing export is delayed; the 30-minute poll only checks for newly exported rows and does not make billing real-time.
- Billing BigQuery queries may incur BigQuery charges. Keep an eye on BigQuery query costs and Google Cloud budgets.
- Differences between app ledger, Monitoring, and billing export are expected due to distinct sources, scopes, and update delays.

## Verification note
These source edits were made to the supplied archives. A Maven build and Next.js production build were not run in this environment because Maven and the project's Node dependencies are not installed here. Please run the normal backend/frontend build checks before production deployment.
