# Meeting Automator — Admin Console

Independent Next.js administrator application. Public website, backend API and admin console are deployed as separate repositories/services.

## Active modules

- Operations overview
- Consultations and booking settings
- Contact requests
- Projects and project bundles
- Packages, offers and services
- Technologies, testimonials, features and banners
- Site modules, web links and links
- Users, roles, notifications and system settings

Lead generation, AI lead research and outreach screens have been removed.

## Coolify deployment

- Create a separate Coolify application from this repository.
- Build Pack: **Dockerfile**
- Dockerfile path: `/Dockerfile`
- Base directory: `/`
- Container port: `3000`
- Health check: `GET /login`
- Recommended domain: `https://admin.meetingautomator.com`

Set the existing `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_GOOGLE_CLIENT_ID` and `NEXT_PUBLIC_MEDIA_BASE_URL` variables in Coolify as appropriate. Keep secrets out of `NEXT_PUBLIC_*` variables. The Next.js app is configured for standalone output and the Dockerfile runs the standalone server.

## Local

```bash
npm ci
npm run build
npm start
```

## MeetingAutomator public website additions

- The Testimonials page now includes an approval queue for customer-submitted testimonials. Approve or reject each pending entry before it can be published publicly.
- Admin-created testimonials remain immediately approved. The client user ID is optional for manually authored testimonials.
- The new **Content → Take a Glance Videos** page manages external video links, titles, short descriptions, platform, category, thumbnail URL, display order and publish/hidden state.
- Deploy the backend migration `MEETINGAUTOMATOR_WEBSITE_FEATURES_MIGRATION.sql` before using these features. See `MEETINGAUTOMATOR_WEBSITE_FEATURES.md` in the backend project for API details.


## Website content administration

- Testimonials: inspect customer submissions and approve or reject pending reviews.
- Take a Glance Videos: manage public video links, platform, category, thumbnail, order and active state.
- Site Modules: control public section visibility and display order.
- Offers: manage active offers consumed by the public homepage offer banner.

For local testing, `npm run dev` uses port 3001 and the supplied `.env.local` targets the backend at `http://localhost:8057`. See `LOCAL_TESTING_GUIDE.md` for the coordinated release test plan. Update `NEXT_PUBLIC_API_URL` and other public URLs before making a production build.
