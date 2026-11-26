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
