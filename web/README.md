# cags-web

The Next.js app for CAGS: the public site, CAGS Hub (students), the admin panel, the staff panel and the gate scanner.

**Status:** this is a UI port. Every screen from the HTML prototype (`../site`, `../design`) is a real page here, but the data is typed sample data and there is no database, login, email or payments yet. Buttons that would change data only change local state, or do nothing.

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
src/lib/domain/            Domain types and pure rules (attendance %, practical booking limits)
src/lib/sample-data/       Typed sample data. Replace with database queries later.
```

Conventions:
- Each `page.tsx` is a server component that exports `metadata`. Interactive parts sit in a sibling `"use client"` file.
- Names follow `../GLOSSARY.md`. Business rules live in `src/lib/domain/`, not in components.
- Design tokens are in `src/app/globals.css` (`@theme`). The public home page uses the `site-*` colours and Playfair/Poppins; everything else uses navy/primary/gold and Instrument Serif/Plus Jakarta Sans.
- The prototype in `../site` is still the visual spec.

## Next steps for the real build
Postgres + an ORM, auth (Hub: Student ID + password; staff: email + password + 2-step), the approval queue, signed QR tokens, Bunny Stream recordings. The payment gateway and the email/SMS provider are **not chosen yet**: keep them behind provider-neutral interfaces.
