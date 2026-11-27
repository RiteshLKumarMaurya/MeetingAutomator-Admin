# MeetingAutomator Coordinated Release — 26 November 2026

## Release contents

- `MeetingAutomator_Public_Frontend_Final.zip` — original public frontend project updated with the simplified site navigation and sections, dynamic admin-managed content, testimonials, video library and existing guest booking flow preserved.
- `MeetingAutomator_Backend_Final.zip` — Spring Boot backend including moderated customer testimonials, public/admin video APIs, website migration SQL, local PostgreSQL development defaults and Maven Wrapper configuration.
- `MeetingAutomator_Admin_Final.zip` — original admin dashboard with testimonial moderation, website video management, Site Modules and Offers controls.
- `MeetingAutomator_Complete_Local_Test_Pack.zip` — all three projects plus this testing guide.

## Cross-project API contract

- Services: `GET /api/v1/public/services`
- Offers: `GET /api/v1/public/offers`
- Site modules: `GET /api/v1/public/site-modules`
- Public approved testimonials: `GET /api/v1/public/testimonials`
- Featured testimonials: `GET /api/v1/public/testimonials/featured`
- Customer testimonial submission: authenticated `POST /api/v1/public/testimonials/submissions`
- Admin testimonial review: `PATCH /api/v1/admin/testimonials/{id}/approve` or `/reject`
- Public video library: `GET /api/v1/public/website-videos`
- Admin video management: `/api/v1/admin/website-videos`

## Local development ports

- Backend: `http://localhost:8057`
- Public website: `http://localhost:3000`
- Admin dashboard: `http://localhost:3001`

The public website and admin `.env.local` files target the local backend by default. Change the public URL variables before production builds; see `LOCAL_TESTING_GUIDE.md`.

## Database migration

Run `MEETINGAUTOMATOR_WEBSITE_FEATURES_MIGRATION.sql` against the MeetingAutomator PostgreSQL database before deploying the updated backend. Production uses schema validation. The migration adds moderation columns and the `website_videos` table while retaining existing testimonials as approved.

## Booking preservation

The existing public frontend booking components and backend booking endpoints were retained. Guest booking remains available without account registration. The frontend still has the booking availability flow, backend confirmation handling, payment success/cancel routes and guest booking management routes.

## Verification status

- ZIP integrity checks: completed.
- TypeScript/TSX syntax transpilation: completed for 104 files across public frontend and admin source.
- Full `npm ci` / frontend build: not completed in this packaging environment because npm registry downloads were unavailable.
- Full admin `npm ci` / Next.js build: not completed in this packaging environment because npm registry downloads were unavailable.
- Backend Maven compile: not completed in this packaging environment because Maven was not installed and dependency downloads were unavailable. Maven Wrapper configuration has been included so the local machine can bootstrap Maven.

Treat these as local test candidates, not production-certified builds. Run the commands and end-to-end checklist in `LOCAL_TESTING_GUIDE.md` before deployment.
