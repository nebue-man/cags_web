# cags-web

The Next.js app for CAGS: the public site, CAGS Hub (students), the admin panel, the staff panel and the gate scanner.

**Status:** this is a UI port. Every screen from the HTML prototype (`../site`, `../design`) is a real page here, but the data is typed sample data and there is no database, email or payments yet. Buttons that would change data only change local state, or do nothing. Sign-in is a **demo** (see below).

## Run it

```bash
npm install
npm run dev:webpack     # http://localhost:3000
```

| Script | What it does |
|---|---|
| `dev` / `build` | Next's defaults (Turbopack). Need the native SWC binary. |
| `dev:webpack` / `build:webpack` | Same with webpack and the WebAssembly SWC compiler. Use these on Windows machines that block native `.node` files. |
| `start` | Serve a production build. |
| `typecheck` | `next typegen` + `tsc --noEmit`. |
| `lint` | ESLint. |

### Windows: "An Application Control policy has blocked this file"

Some Windows machines block `next-swc.win32-x64-msvc.node`. The app then falls back to `@next/swc-wasm-nodejs`, which needs:
- the `*:webpack` scripts, because Turbopack has no WASM fallback;
- `scripts/link-swc-wasm.mjs`, which runs on `postinstall` and copies the WASM package to where Next's loader finds it on Windows.

The warning about the blocked file is harmless once the WASM fallback loads.

## Demo sign-in

Three fixed test accounts, no database (`src/lib/auth/`):

| Role | Log in at | Login | Lands on |
|---|---|---|---|
| Admin | `/staff/login` | `admin@cagsnet.com` + password + 6-digit code | `/admin` (can also open `/staff` and `/gate`) |
| Staff | `/staff/login` | `nimal@cagsnet.com` + password + 6-digit code | `/staff` and `/gate` |
| Student | `/login` | `CAGS-0142` + password | `/hub` |

- Passwords, the code and the cookie secret come from environment variables: see `.env.example`. With `next dev` they default to `admin-demo`, `staff-demo`, `student-demo` and code `123456`. In production nothing is defaulted: without `AUTH_SECRET` sign-in is switched off.
- `src/proxy.ts` keeps each area to its role and sends signed-out visitors to the right log-in page.
- The pages still show the sample people (the student is always Kavindi, CAGS-0142; staff is Nimal). Replace all of this with real accounts in the database when the backend is built.

## Hosting (Vercel)

Vercel project root directory: `web`. Framework preset: Next.js, default build settings. Set the variables from `.env.example` in Project → Settings → Environment Variables. Every push to `main` redeploys.

## Where things are

```
src/app/
  page.tsx                 Public home (/)
  register/  login/        Registration form, CAGS Hub log in
  hub/                     CAGS Hub (layout = HubShell)
  admin/                   Admin panel (layout = PanelShell)
  staff/(panel)/           Staff panel (layout = PanelShell)
  staff/login/             Staff and admin log in (two-step)
  gate/                    Phone-sized QR gate scanner
src/components/            Shells, nav and UI primitives (ui.tsx)
src/lib/auth/              Demo sign-in: accounts, signed session cookie, server actions
src/proxy.ts               Route protection by role
src/lib/domain/            Domain types and pure rules (attendance %, practical booking limits)
src/lib/sample-data/       Typed sample data. Replace with database queries later.
```

Conventions:
- Each `page.tsx` is a server component that exports `metadata`. Interactive parts sit in a sibling `"use client"` file.
- Names follow `../GLOSSARY.md`. Business rules live in `src/lib/domain/`, not in components.
- Design tokens are in `src/app/globals.css` (`@theme`). The public home page uses the `site-*` colours and Playfair/Poppins; everything else uses navy/primary/gold and Instrument Serif/Plus Jakarta Sans.
- The prototype in `../site` is still the visual spec.

## Next steps for the real build
Postgres + an ORM, real auth replacing the demo (Hub: Student ID + password; staff: email + password + 2-step), the approval queue, signed QR tokens, Bunny Stream recordings. The payment gateway and the email/SMS provider are **not chosen yet**: keep them behind provider-neutral interfaces.
