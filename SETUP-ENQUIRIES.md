# Go Global — enquiry system setup

## Already configured in this repository
- Cloudflare Worker entry point: `src/worker.js`
- Static website assets: `public/`
- D1 binding: `DB`
- D1 database: `goglobaldatabase`
- D1 database ID: `3fe5ee97-4977-414c-9381-6056c610e35e`
- D1 migration: `migrations/0001_enquiries.sql`
- Public enquiry form: `POST /api/enquiries`
- Admin dashboard: `/admin/`
- Admin API: `/api/admin/*`

## One-time Cloudflare setup

1. In the Cloudflare dashboard, open **Workers & Pages → your Worker → Settings → Variables and Secrets**. Add these values:
   - `NOTIFICATION_EMAIL` = `priyanshagrawa003@gmail.com`
   - `ADMIN_EMAIL` = `priyanshagrawa003@gmail.com` (the admin email currently enforced by the Worker).
   - `ADMIN_PASSWORD` = a strong, unique admin password (mark as secret).
   - `SESSION_SECRET` = a long random secret (at least 32 random bytes; mark as secret).
   - `RESEND_API_KEY` = your Resend API key (mark as secret).
   - `EMAIL_FROM` = a sender address verified in Resend, for example `Go Global <enquiries@your-verified-domain>`.
   - `CF_ACCESS_TEAM_DOMAIN` = your Cloudflare Zero Trust team hostname, without `https://`.
   - `CF_ACCESS_AUD` = the AUD tag shown in your Cloudflare Access application's details.

2. In **Workers & Pages → D1**, confirm the database named `goglobaldatabase` has the ID above. Apply the migration once:
   ```bash
   npx wrangler d1 migrations apply goglobaldatabase --remote
   ```
   Run this from the repository folder after signing in with `npx wrangler login`.

3. In **Zero Trust → Access → Applications**, create a **Self-hosted** application for:
   - `/admin*`
   - `/api/admin/*`
   
   Use one application covering the hostname and these protected paths, or two applications if your dashboard requires separate path entries. Add an **Allow** policy for your exact `ADMIN_EMAIL` only. Do not protect `/api/enquiries`; the public contact form must remain accessible.

4. In Resend, verify the sending domain/address used for `EMAIL_FROM`. The notification recipient can remain `priyanshagrawa003@gmail.com`.

5. Deploy the Worker from the repository:
   ```bash
   npx wrangler deploy
   ```

## Important
Do not share the Resend API key or any login code in chat. The admin page uses the Worker's password login and signed HttpOnly session cookie. Do not expose `ADMIN_PASSWORD`, `SESSION_SECRET`, or `RESEND_API_KEY` in frontend code or chat. Restrict `/admin*` and `/api/admin/*` with Cloudflare Access as an additional security layer if available. Enquiries are stored in D1 even if an email notification temporarily fails.

## CRM foundation

The additive CRM schema is in `migrations/0003_crm_foundation.sql`. It creates lead, activity, task, university partner, finance and audit tables without deleting or replacing enquiry/student data.

The founder CRM interface is served at `/crm/` and uses the existing signed admin session. CRM API routes are under `/api/admin/crm/*`. This first release is founder/admin-only; do not issue team credentials until role-aware team authentication and permissions are enabled. The team-members table is a schema foundation, not yet an active login system.

Apply the CRM migration once after the student migration:
```bash
npx wrangler d1 migrations apply goglobaldatabase --remote
```
