# CAGS · website and student portal

UI/UX prototype for the Ceylon Academy of Gemmological Science: a single-page public website, the CAGS Hub student portal, an admin panel and a staff panel.

## The Next.js app (`web/`)
```bash
cd web
npm install
npm run dev:webpack     # http://localhost:3000
```
Every screen is ported to Next.js + Tailwind with typed sample data. See `web/README.md`.

## View the HTML prototype on localhost
```bash
cd site
python3 -m http.server 8000      # or: npx serve .
```
Then open http://localhost:8000. You can also double-click `site/index.html`.

Good starting points:
- `index.html` is the public site. Click **CAGS Hub** at the top right.
- `register.html` is the registration form.
- `hub-dashboard.html` is the student portal.
- `admin-dashboard.html` is the admin panel.
- `staff-dashboard.html` is the staff panel.
- `gate-scanner.html` is the mobile QR gate scanner.

Fonts load from Google Fonts, so you need to be online for the correct typography. All names and figures are sample data.

## Continue in Claude Code
Open this folder in Claude Code. `CLAUDE.md` gives it the project context, design tokens, business rules and the page map. Full specs are in `docs/`.
