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
   
   Use an Allow policy that includes the founder and every authorized staff email if you protect `/api/admin/*`; an allow-only-founder policy will block CRM staff accounts. Do not protect `/api/enquiries`; the public contact form must remain accessible.

4. In Resend, verify the sending domain/address used for `EMAIL_FROM`. The notification recipient can remain `priyanshagrawa003@gmail.com`.

5. Deploy the Worker from the repository:
   ```bash
   npx wrangler deploy
   ```

## Important
Do not share the Resend API key or any login code in chat. The admin page uses the Worker's password login and signed HttpOnly session cookie. Do not expose `ADMIN_PASSWORD`, `SESSION_SECRET`, or `RESEND_API_KEY` in frontend code or chat. Restrict `/admin*` and `/api/admin/*` with Cloudflare Access as an additional security layer if available. Enquiries are stored in D1 even if an email notification temporarily fails.

## Production release

The CRM foundation is deployed on the production Worker. Open the founder and staff workspace at:

- `https://goglobalwithpriyansh.com/crm/`
- Worker fallback: `https://global.priyanshagrawalnda.workers.dev/crm/`

The production deployment uses the existing D1 binding and preserves the existing secret bindings. Sign in with the same founder credentials used for the existing admin workspace.

## CRM foundation

The additive CRM schema is in `migrations/0003_crm_foundation.sql`. It creates lead, activity, task, university partner, finance and audit tables without deleting or replacing enquiry/student data.

The CRM workspace is served at `/crm/`. Founder sign-in uses the existing signed admin session; staff sign-in uses a separate signed HttpOnly session backed by `crm_team_members`. CRM API routes are under `/api/admin/crm/*`.

Team accounts are created from the **Team** tab after the CRM is deployed and the founder signs in. Set a temporary password of at least 12 characters and share it with the staff member through a secure channel. Staff can then sign in at the same `/crm/` page. Accounts can be suspended to revoke access. Password reset and email invitations are not yet implemented.

Role access:
- Owner: full access.
- Admin: manage CRM and team accounts, but cannot create another admin.
- Counsellor: leads and tasks.
- Operations: overview, leads, tasks and university partners.
- Finance: overview, partners and finance.
- Marketing: read-only lead pipeline.

The backend checks the active team account and role on every CRM request. Finance figures are not returned to operations or marketing users. Do not add a Cloudflare Access policy that allows only the founder email on `/api/admin/*`, because that would block staff sign-in; if Access is used, include the authorized staff identities too.

Apply the CRM migration once after the student migration:
```bash
npx wrangler d1 migrations apply goglobaldatabase --remote
```
