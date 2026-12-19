# Customer portal setup

The customer and admin pages use the Supabase URL and publishable key already configured in `app.js`. The publishable key is intended for browser use; never replace it with a service-role key.

## Local preview

Run `node local-server.js`, then open `http://localhost:3000/account.html` to register or sign in. The local sample account works without database setup. Live customer and admin data requires the schema below to be applied to the configured Supabase project.

## Local sample customer

On localhost only, use this sample sign-in to preview the customer portal without contacting Supabase:

- Email: `jordan.demo@clickxmedia.test`
- Password: `ClickXmediaDemo123!`

The sample customer is Jordan Riley (phone `+1 202-555-0146`) with a confirmed $249 USD marketing and ads support payment, reference `DEMO-PAY-2026-1042`, a placeholder Google Sheets assignment, one sample support request, and one sample chat. Portal changes are stored only in this browser's local storage. The Sheets link is a placeholder, not a real customer file. This demo login is not a production account and cannot access the admin panel.

## Local sample company dashboard

On localhost only, open `http://localhost:3000/admin.html` and use:

- Email: `company.demo@clickxmedia.test`
- Password: `ClickXmediaCompany123!`

The company dashboard is a local simulation; payment reviews, sheet assignments, requests, messages, and private notes are stored only in this browser's local storage. It does not contact Supabase. Use the Unconfirmed, Confirmed, Rejected, and All customers tabs to test the dashboard. Confirming a payment unlocks that customer's sample sheet/chat access in the demo data. The email confirmation preview is copy-only and is never sent automatically.

The dashboard starts with these ten sample payment records:

| Customer | Service | Amount | Status |
| --- | --- | ---: | --- |
| Jordan Riley | Marketing and ads support | $249 | Confirmed |
| Maya Chen | Branding | $180 | Pending |
| Oliver Grant | Customer support | $420 | Pending |
| Ava Patel | Branding | $350 | Confirmed |
| Leo Martin | Order processing and verification | $500 | Confirmed |
| Grace Wilson | Marketing and ads support | $199 | Rejected |
| Noah Kim | Order processing and verification | $275 | Pending |
| Sofia Garcia | Customer support | $150 | Rejected |
| Ethan Brooks | Marketing and ads support | $600 | Confirmed |
| Mia Lopez | Branding | $225 | Pending |

These are fictitious dashboard fixtures, not separate customer login accounts or actual payments. The placeholder sheet links do not point to customer documents.

## Database setup

`customer-portal-schema.sql` is a local migration file. It has **not** been run against Supabase. After reviewing and approving the schema, an authorized project administrator must run it in the Supabase SQL Editor.

To grant admin access, first register the intended admin account, then run the commented `auth.users` update at the top of the migration with that account's email. Sign out and sign back in to refresh the role claim. Admin authorization is based on the protected `app_metadata.role` claim; customer-editable user metadata does not grant admin access.

The Company Login page is at `http://localhost:3000/admin.html`. Its link is intentionally placed discreetly in the site footer. On non-local hosts, the company email field defaults to `kumar2244vikash@gmail.com`; this does not create or grant access to an account. Create that user through Supabase Auth, set the password in Supabase's secure account controls, then grant `app_metadata.role = 'admin'` using the migration's documented procedure. Sign out and back in after changing the role. Never place the company password in this repository or frontend code.

## Go-live checklist

This bundle contains the application code and setup scripts, but is not connected to a provisioned production company account yet. Before launch:

1. Back up the intended Supabase project and review both `customer-portal-schema.sql` and `supabase-rls.sql`. Apply them only to the intended project using an authorized administrator. The contact-form script assumes `public.contact_submissions` already exists.
2. In Supabase Auth, create the company user with the email shown on the Company Login page, set its password in Supabase's secure account controls, and grant `app_metadata.role = 'admin'` using the commented SQL at the top of `customer-portal-schema.sql`. Do not put the password in frontend code, a static file, or the ZIP.
3. Configure the production Site URL and allowed redirect URLs in Supabase Auth. Confirm the URL and publishable key in `account.js` and `app.js` point to the same intended Supabase project.
4. Deploy the site over HTTPS. Keep only the publishable key in browser code; never expose a service-role key.
5. Test against a staging project first: customer registration/sign-in, payment insert/update, company sign-in and role denial for ordinary customers, payment confirmation/rejection, Sheets assignment, requests/replies, confirmed-customer chat, and contact-form submission. Confirm unauthorized users cannot read or modify other customers' data.

The local website and demo flows have been checked, but this workspace has not applied either SQL script or run live Supabase tests. Therefore production database access and account provisioning still require the steps above and are not represented as verified.

Google Sheets must also be shared with the intended customer through Google's sharing controls. The portal stores and displays assigned links; it does not bypass Google permissions.

## Email behavior

Payment confirmation only creates a copyable email preview in the admin panel. It does not send email or connect to an email provider.
