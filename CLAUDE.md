# CLAUDE.md · CAGS website and student portal

Read this first. It describes the project, what exists so far and how the repo is laid out.

## Project
Rebuild of **cagsnet.com** for the **Ceylon Academy of Gemmological Science (CAGS)**, Malabe, Sri Lanka:
- A single-page public website.
- **CAGS Hub**, the student portal.
- An **admin panel** and a **staff panel**, with approval-based permissions.

Built by Clickx Studio.

So far the work is **UI only**. The HTML prototypes in `site/` and `design/` are the visual spec, and `web/` is the Next.js app with every screen ported as React pages over typed sample data. There is no backend, database, email or payments yet. Sign-in is a demo with three fixed test accounts (`web/src/lib/auth/`, `web/src/proxy.ts`), hosted on Vercel. The next phase is building the real backend into `web/`.

## Key docs
- `GLOSSARY.md` (repo root): the domain language. Use these terms in code and copy, and avoid the words it lists under _Avoid_.
- `docs/adr/`: architecture decisions (stack, recordings, gate scanner).

In `docs/`:
- `requirements.md`: the full feature list and business rules. This is the source of truth.
- `flowchart.md`: the end-to-end flow (visitor → registration → admin approval → login → enroll and pay → classes → practicals → completion). `flowchart-whiteboard.json` is the raw whiteboard data.
- `access-matrix.md`: Admin / Staff / Student permissions (PAM). Staff actions that create, change, publish or delete go to an **admin approval queue**.

## Repo layout
```
site/            Runnable HTML prototype of every screen (open index.html, or serve the folder)
  dc-runtime.js  Tiny template runtime used by the interactive pages ({{ }}, <sc-for>, <sc-if>, class Component)
design/
  source/        Design-canvas source files (*.dc.html) + canvas.json (artboard layout)
  parts/         Page bodies (+ optional .js logic) used to generate Hub/Admin/Staff pages
  build_page.py  python3 design/build_page.py <Name> "<title>" <height> <portal|admin|staff> <activeNavKey>
                 (writes design/source only; the matching site/*.html copy must be updated too)
docs/            Requirements, flowchart, access matrix
web/             Next.js + Tailwind app (UI port). See web/README.md for scripts, layout and conventions
```
The prototype markup uses inline styles throughout. Treat it as the **visual spec**: port the layout, copy and states into real components rather than reusing the HTML as-is. A UI change now goes into `web/`; update the prototype only if the spec itself changes.

In `web/`, run `npm run typecheck`, `npm run lint` and `npm run build:webpack`. Use the `*:webpack` scripts on this Windows machine, which blocks the native SWC binary (see web/README.md).

## Design tokens
- **Hub, admin and staff:**
  - Colors: navy `#17193A` (sidebar, primary text), primary blue `#1523A2`, gold `#EED28D` (active nav, accents), page background `#F2F1FB`, card `#FFFFFF`, border `#D5D5EA`, muted text `#555874`.
  - Fonts: *Instrument Serif* for page titles, *Plus Jakarta Sans* for UI.
  - Status pills: green `#DDF3E8`/`#146C43`, red `#FEE2E2`/`#991B1B`, blue `#E6E7F8`/`#1523A2`.
- **Public site (index.html, cags.lk style):**
  - Colors: navy `#172E4A` / `#0F1A2B`, accent `#0080FF` / `#0066CC`.
  - Fonts: *Playfair Display* for headings, *Poppins* for body.
- Shapes: rounded cards (18–22px radius), pill buttons and chips (99px radius), 44–50px tall inputs and buttons.

## Core business rules (summary)
- One student account can enroll in **many courses**. One Student per NIC, where old and new NIC formats count as the same NIC. The system assigns the Student ID (`CAGS-NNNN`), and existing students 0001–2536 keep their numbers on migration.
- Registration has no password. The admin approves, then the system emails the student ID and password.
- Each student has a **unique QR**. Gate staff scan it, and attendance updates on both the student and admin sides.
- **Practicals:**
  - 12 two-hour topics, booked 1–3 per day.
  - The admin creates 2–3 slots per topic with a seat cap per slot, plus the **batch** end date.
  - Booking requires a free seat, the topic not already booked, and a date before the batch end date.
  - A practical is paid if it is after the batch end date or repeats a topic already attended. The office is notified when all 12 are attended (*Practicals complete*). That is not course completion: a certificate needs a passing final grade.
- **Payments:** full price, or an advance plus admin-defined installments. Discounts are optional (percent or fixed, scope, validity, promo code). The admin confirms every payment, card included, before the enrollment becomes Active.
- **Assignments** are opened per course and batch with a time window. **Recordings** auto-expire after an admin-set time limit.
- **Attendance report:** filter by course and batch, sort, export. Students under 75% are flagged "At risk".
- **Roles:**
  - Admin can do everything, including creating and deleting staff.
  - Staff can scan QR codes and view records directly. Everything else needs admin approval.
  - Students see only their own data.
- **Enrollment** status: Pending payment → Active → Finished, or Cancelled. At risk, Behind schedule, Installment overdue and Locked (14+ days overdue) are flags, not statuses.
- **Recordings** are never downloadable (`docs/adr/0002`). The **gate scanner** is online-only and validates live (`docs/adr/0003`).

## Suggested entities (for the real build)
Named after `GLOSSARY.md`: Student, StaffUser (role: admin | staff, job role, work areas), Registration, Course, Batch, Enrollment (status + flags), PaymentPlan, Discount, Installment, Payment, ClassSession (theory | online), PracticalTopic, PracticalSlot, Practical (the booking), CheckIn (source: qr | online | manual), StudyMaterial, Recording (expires_at), Assessment, Assignment, Submission, Mark, Certificate, Notification, ApprovalRequest, AuditLog.

## Decided
- **Stack:** one TypeScript codebase, Next.js + PostgreSQL, hosted in the Singapore region (`docs/adr/0001`).
- **Video:** a signed-URL streaming host (Bunny Stream preferred).
- **QR:** a signed opaque token. Scanning happens in the browser.
- **Scope:** Release 1 is the whole prototype. A later phase follows after launch.

## Not decided yet
The payment gateway and the email/SMS provider are not chosen. Ask before picking them, and keep them behind provider-neutral interfaces.

## Page map

### Public site

| Page | File (site/) | Design source | |
|---|---|---|---|
| CAGS home v2 | `index.html` | `SiteHome2.dc.html` | static |
| Registration form | `register.html` | `SiteRegister.dc.html` | interactive |
| CAGS Hub log in | `hub-login.html` | `SiteLogin.dc.html` | static |
| Staff and admin log in | `staff-login.html` | `SiteStaffLogin.dc.html` | interactive |

### Student portal (CAGS Hub)

| Page | File (site/) | Design source | |
|---|---|---|---|
| Dashboard | `hub-dashboard.html` | `SiteProfile.dc.html` | static |
| Hub courses | `hub-courses.html` | `SitePortalCourses.dc.html` | interactive |
| Course register and pay | `hub-enroll.html` | `SitePortalEnroll.dc.html` | interactive |
| My enrolled course | `hub-course.html` | `SiteEnrolledCourse.dc.html` | static |
| Course practical sessions | `hub-course-practicals.html` | `SiteCoursePracticals.dc.html` | interactive |
| Course assignments | `hub-course-assignments.html` | `SiteCourseAssignments.dc.html` | interactive |
| Course recordings | `hub-course-recordings.html` | `SiteCourseRecordings.dc.html` | static |
| Payments | `hub-payments.html` | `SiteHubPayments.dc.html` | static |
| Attendance | `hub-attendance.html` | `SiteHubAttendance.dc.html` | interactive |
| Results and reports | `hub-results.html` | `SiteHubResults.dc.html` | static |
| Notifications | `hub-notifications.html` | `SiteHubNotifications.dc.html` | interactive |
| My account | `hub-account.html` | `SiteHubAccount.dc.html` | static |

### Admin panel

| Page | File (site/) | Design source | |
|---|---|---|---|
| Admin dashboard | `admin-dashboard.html` | `SiteAdminDashboard.dc.html` | static |
| Approvals | `admin-approvals.html` | `SiteAdminApprovals.dc.html` | interactive |
| Registration requests | `admin-registrations.html` | `SiteAdminRegistrations.dc.html` | static |
| Payments | `admin-payments.html` | `SiteAdminPayments.dc.html` | static |
| Students | `admin-students.html` | `SiteAdminStudents.dc.html` | static |
| Admin student record | `admin-student.html` | `SiteAdminStudent.dc.html` | static |
| Courses and content | `admin-course-content.html` | `SiteAdminCourseContent.dc.html` | static |
| Practical time slots | `admin-practical-slots.html` | `SiteAdminPracticalSlots.dc.html` | static |
| Assignments | `admin-assignments.html` | `SiteAdminAssignments.dc.html` | static |
| Recordings | `admin-recordings.html` | `SiteAdminRecordings.dc.html` | static |
| Installment plans | `admin-installments.html` | `SiteAdminInstallments.dc.html` | static |
| Staff accounts | `admin-staff.html` | `SiteAdminStaff.dc.html` | static |
| Attendance | `admin-attendance.html` | `SiteAdminAttendance.dc.html` | static |
| Attendance report | `admin-attendance-report.html` | `SiteAdminAttendanceReport.dc.html` | interactive |
| Gate scanner | `gate-scanner.html` | `SiteGateScanner.dc.html` | interactive |

### Staff panel

| Page | File (site/) | Design source | |
|---|---|---|---|
| Staff dashboard | `staff-dashboard.html` | `SiteStaffDashboard.dc.html` | static |
| Submit for approval | `staff-submit.html` | `SiteStaffSubmit.dc.html` | interactive |
| My requests | `staff-requests.html` | `SiteStaffRequests.dc.html` | static |
