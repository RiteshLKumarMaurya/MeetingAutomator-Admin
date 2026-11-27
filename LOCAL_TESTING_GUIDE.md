# MeetingAutomator — Local Testing & Release Guide

This release contains three coordinated projects:

1. `public-frontend` — Vite + React public website (default `http://localhost:3000`).
2. `backend` — Spring Boot API (default `http://localhost:8057`).
3. `admin` — Next.js admin dashboard (default `http://localhost:3001`).

The public frontend keeps the existing guest consultation booking flow, live slot lookup, booking confirmation/payment-return routes, guest booking management, contact form, account routes, privacy and terms pages. The new website sections use the backend/admin-managed Services, Offers, Testimonials, Website Videos and Site Modules data.

## 1. Requirements

- Node.js 22 LTS or newer compatible with the supplied lockfiles.
- npm.
- Java 21.
- PostgreSQL (local database named `meetingautomator`).
- Maven is downloaded automatically by the supplied Maven Wrapper the first time the backend wrapper runs.

## 2. Start PostgreSQL

Create a PostgreSQL database named `meetingautomator` and note your local username/password. The backend development profile defaults to:

- JDBC URL: `jdbc:postgresql://localhost:5432/meetingautomator`
- Username: `postgres`
- Password: `postgres`

Override these with environment variables if your local PostgreSQL credentials differ.

Run the website migration once:

```powershell
psql -U postgres -d meetingautomator -f .\MEETINGAUTOMATOR_WEBSITE_FEATURES_MIGRATION.sql
```

The migration adds testimonial moderation fields and the `website_videos` table. Existing testimonials are marked `APPROVED` by default so existing published reviews remain visible.

## 3. Start the backend (PowerShell)

From the extracted `backend` directory:

```powershell
$env:SPRING_PROFILES_ACTIVE = "dev"
$env:SERVER_PORT = "8057"
$env:DATASOURCE_URL = "jdbc:postgresql://localhost:5432/meetingautomator"
$env:DATASOURCE_USERNAME = "postgres"
$env:DATASOURCE_PASSWORD = "YOUR_LOCAL_POSTGRES_PASSWORD"
$env:JWT_SECRET = "REPLACE_WITH_A_BASE64_SECRET_OF_AT_LEAST_32_BYTES"
$env:STRIPE_ENABLED = "false"
.\mvnw.cmd spring-boot:run
```

If you use IntelliJ, you can instead run `MeetingAutomatorApplication` with the same environment variables and the `dev` profile. Do not use a production database for local tests.

Optional integrations (Google Calendar, SMTP, Stripe, Cloudflare R2, Firebase) require their own valid credentials. Keep these disabled/unconfigured for the initial UI/API smoke test. For Google sign-in during local testing, add `http://localhost:3000` and `http://localhost:3001` to the Google OAuth client's authorized JavaScript origins, and use the local backend callback `http://localhost:8057/api/v1/google/oauth/callback` where applicable. For image uploads and real email/calendar/payment behavior, configure the corresponding backend variables before testing those integrations.

## 4. Start the public website

From `public-frontend`:

```powershell
npm ci
npm run dev
```

Open `http://localhost:3000`.

The included `.env.local` points the API to `http://localhost:8057` and the public site URL to `http://localhost:3000`. It contains browser-public OAuth/Firebase configuration only. Do not add private API keys, database passwords, JWT secrets, Stripe secrets or R2 secret keys to any `VITE_*` variable.

## 5. Start the admin dashboard

From `admin` in a second terminal:

```powershell
npm ci
npm run dev
```

Open `http://localhost:3001`.

The included `.env.local` points the admin API to `http://localhost:8057`. Sign in with an existing administrator account. The admin pages added/updated for this release are:

- Dashboard → Testimonials: review pending submissions and approve/reject them.
- Dashboard → Take a Glance Videos: create, edit, enable, disable and delete video records.
- Dashboard → Site Modules: turn public sections on/off and change their order/details.
- Dashboard → Offers: manage active offers; the public homepage offer banner consumes the active offer configuration.

## 6. End-to-end test checklist

1. Confirm the public site loads from `http://localhost:3000`.
2. Confirm active admin-managed Services appear in Solutions and the homepage.
3. Confirm an active Offer configured in Admin appears in the homepage offer banner.
4. Confirm approved/active testimonials appear publicly.
5. Submit a testimonial while signed in as a customer. It must be pending/inactive and must not appear publicly.
6. Sign in as an administrator at `http://localhost:3001`, approve the pending testimonial, refresh the public page and confirm it appears.
7. Add an active YouTube/Vimeo/Instagram video in Admin → Take a Glance Videos; confirm it appears in the public video library and opens in the player (Instagram embedding depends on the post/account's embed permissions).
8. Disable the Testimonials or Website Videos site module; confirm its navigation link and homepage section disappear. Direct routes also respect the module visibility setting.
9. Open `/consultation` without signing in. Select a package, date and available time, then submit as a guest. Confirm the backend creates the booking and returns its real booking/confirmation result.
10. Test `/booking/manage` with the real guest-management token/link from the booking confirmation email, and test payment success/cancel routes if Stripe is configured.
11. Test contact form, mobile navigation, light/dark theme, privacy and terms pages.

Guest booking does not require account registration. Do not treat a frontend success message alone as proof: verify the booking record and actual backend confirmation response.

## 7. Before production deployment

Both public frontend and admin environment variables are embedded during their production builds. Change the local URLs before building for production:

**Public frontend `.env.local`**

```env
VITE_API_BASE_URL=https://api.meetingautomator.com
VITE_MEDIA_BASE_URL=https://media.meetingautomator.com
VITE_SITE_URL=https://meetingautomator.com
```

**Admin `.env.local`**

```env
NEXT_PUBLIC_API_URL=https://api.meetingautomator.com
NEXT_PUBLIC_MEDIA_BASE_URL=https://media.meetingautomator.com
NEXT_PUBLIC_SITE_URL=https://meetingautomator.com
NEXT_PUBLIC_ADMIN_URL=https://admin.meetingautomator.com
```

Then run the production build again. Configure the backend with `SPRING_PROFILES_ACTIVE=prod`, the production PostgreSQL datasource, a strong stable `JWT_SECRET`, allowed production CORS origins, and only the integrations you intend to use. Run `MEETINGAUTOMATOR_WEBSITE_FEATURES_MIGRATION.sql` against the production database **before** starting the new backend because production uses schema validation. Keep all backend secrets on the server only.

## 8. Build verification status

The source archives and ZIP integrity are checked. A full frontend/admin npm install/build and backend Maven compile could not be completed in the packaging environment because package-registry/Maven downloads were unavailable. Run `npm ci` + `npm run build` in each frontend project and `./mvnw clean package` (or `mvnw.cmd clean package` on Windows) locally before production deployment. Fix any environment-specific build issues before deploying.
