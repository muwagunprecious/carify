# Carify

Carify is a pre-launch vehicle verification, history information, and independent inspection platform for the Nigerian market. This MVP explains the planned services and provides a PostgreSQL-backed waitlist. It does not publish vehicle listings or pretend to have checked real vehicles.

## Requirements

- Node.js 20.9 or later
- PostgreSQL 14 or later (Neon and Supabase PostgreSQL are suitable)
- npm

## Run locally

1. Install packages: `npm install`
2. Copy `.env.example` to `.env` and set `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, and `SESSION_SECRET`.
3. Generate Prisma Client: `npx prisma generate`
4. Create the database tables: `npx prisma migrate dev`
5. Start the site: `npm run dev`
6. Visit `http://localhost:3000`. Admin sign-in is at `/admin`.

Generate a password hash without putting a plain password in the project:

```sh
node -e "console.log(require('bcryptjs').hashSync('replace-with-a-long-unique-password', 12))"
```

Store the resulting hash in `ADMIN_PASSWORD_HASH`, then use the original password only at the sign-in screen. Generate a session secret with a password manager or a secure random generator; it must be at least 32 characters. Do not commit `.env` or share production secrets.

## Database and deployment

Set `DATABASE_URL` to the PostgreSQL connection string provided by your host. For production, use the provider’s pooled URL for application requests where available and ensure it includes `?schema=public`. Keep database credentials server-side. Configure the environment variables in the deployment provider, then deploy schema changes before switching application traffic:

```sh
npx prisma generate
npx prisma migrate deploy
npm run build
```

Vercel can host the Next.js app; Neon or Supabase can host PostgreSQL. Use HTTPS and production values for `NEXT_PUBLIC_SITE_URL`. Back up the database and restrict production admin credentials to authorized staff. No seed data is required.

## Waitlist

The public form posts to `POST /api/waitlist`; Zod validates the input, email is normalized, consent is required, and the signup plus activity record are written transactionally by Prisma. Duplicate email returns a conflict response. The response contains only a generated reference code. The in-process request limiter is a basic per-instance safeguard; for a multi-instance production launch, replace it with a shared rate limiter (for example a managed Redis service) and consider adding a managed bot challenge.

After applying migrations, submit the form using a test email address. Confirm the success message and reference appear without a page reload. Sign in at `/admin` to confirm the record and analytics are present. Use a separate test address to check duplicate handling; remove test data before launch if needed.

## Admin

There is no public admin registration. Provision one admin through `ADMIN_EMAIL` and a bcrypt password hash in deployment environment settings. The `/admin` page checks a signed server-side session cookie. Admin APIs require the same session, support search, user type, interest and date filters, pagination, status changes, analytics, and CSV download. CSV cells are escaped and formula-leading values are neutralized.

The login and signup rate limits are in-memory and reset on application restarts. Use a shared rate limiter before relying on them across multiple serverless instances. Protect admin environment settings, use unique credentials, and review access regularly.

## Privacy

The waitlist collects only the fields described in the Privacy Policy and does not collect payment data. A deletion request can be sent to `privacy@carify.ng`; configure that mailbox before public launch. Review the policy, contact addresses, and applicable Nigerian privacy obligations with the responsible operator before production launch.

## Project layout

- `src/app/` — public pages, policies, admin area, and API routes
- `src/components/` — reusable waitlist form and admin UI
- `src/lib/` — Prisma client, validation, rate limiting, and sessions
- `src/server/` — waitlist persistence logic
- `prisma/` — PostgreSQL schema and initial migration

