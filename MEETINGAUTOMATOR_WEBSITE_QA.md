# Admin additions QA notes

- JSX/TypeScript syntax transpilation was checked for the updated dashboard layout, Testimonials page, new Take a Glance Videos page, API client and types.
- Full `tsc` / Next.js production build could not complete because npm installation in the build environment timed out and the available partial dependency tree was incomplete.
- Run `npm ci` and `npm run check` in an environment with npm registry access before deploying.
- Verify the admin token has `ROLE_ADMIN`, then test pending testimonial approval/rejection and video create/edit/enable/disable/delete.
