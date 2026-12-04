# Shagunly

One shareable link for any Indian ceremony: a beautiful invite, RSVP, blessings, a wishlist and shagun sent by UPI straight to the host.

Shagunly never touches money. Guests pay the host's own UPI ID through their UPI app.

## Stack

- Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4
- Postgres with Drizzle ORM
- Phone OTP login with Firebase Auth, sealed cookie sessions with iron-session
- UPI intent links and QR codes, no payment gateway

## Run locally

```bash
pnpm install
cp .env.example .env
pnpm db:up
pnpm db:migrate
pnpm dev
```

Without Firebase keys in `.env`, login runs in dev mode: any Indian mobile number works and the OTP is `123456`. Dev login is disabled in production.

## Scripts

| Script | What it does |
|---|---|
| `pnpm dev` | Start the dev server |
| `pnpm build` | Production build |
| `pnpm typecheck` | TypeScript check |
| `pnpm lint` | ESLint |
| `pnpm db:up` | Start local Postgres in Docker on port 5433 |
| `pnpm db:generate` | Generate a migration from the schema |
| `pnpm db:migrate` | Apply migrations |
| `pnpm db:studio` | Open Drizzle Studio |

## Routes

| Route | Who | What |
|---|---|---|
| `/` | Everyone | Landing page |
| `/login` | Host | Phone OTP sign in |
| `/dashboard` | Host | List of invites |
| `/dashboard/new` | Host | Create invite wizard |
| `/dashboard/[id]` | Host | Share, RSVPs, shagun confirm, cash entry, blessings, wishlist |
| `/dashboard/[id]/export` | Host | Lena-dena register as CSV |
| `/[slug]` | Guest | Invite, RSVP, blessings, shagun, wishlist |

## Money rules

- Amounts are stored as integer paise.
- A guest tapping "I have sent" creates a `claimed` contribution. Only host-confirmed amounts count.
- Amounts are visible only to the host.
