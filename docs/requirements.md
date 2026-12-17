# CAGS · requirements

Client: **Ceylon Academy of Gemmological Science (CAGS)**, No 867/9 Kaduwela Road, Malabe, Sri Lanka.
Current site: https://www.cagsnet.com. Landing-page style reference: https://cags.lk.

## 1. Public website
- A single-page site. Nav anchors: Home · About · Courses · Facilities · Contact. There is no Blog/FAQs item in the nav.
- **CAGS Hub** button in the top-right corner, linking to the student sign-in.
- Sections: video hero, stats, about/founder, course cards (each with an expandable "Course details" and an "Enroll via CAGS Hub" button), why CAGS, video, facilities, testimonials, blog and FAQs (on the page, not in the nav), contact (address, phone +94 77 757 2970, email, hours, map, form), CTA and footer.

## 2. Accounts and registration
- New students fill in a registration form: full name (as on NIC), NIC number, **gender**, **profession**, mobile, WhatsApp (optional), email, course of interest (optional), address, and a terms checkbox. The form has **no password field**.
- Gender options: Female, Male, Prefer not to say.
- Profession options: Student, Gem trader / dealer, Jeweller, Gem cutter / lapidary, Private sector employee, Government employee, Self-employed / business owner, Other. Choosing Other shows a free-text box for the profession.
- One registration per NIC. The NIC may be in the old (`971234567V`) or new 12-digit format, and a person's old and new numbers count as the same NIC for the duplicate check.
- An admin reviews the form and creates the profile. The **system** assigns the next Student ID (`CAGS-NNNN`, which the admin cannot edit) and a random password, and emails both. The student changes the password at first login.
- A rejected registration gets an emailed reason and can be submitted again with the same NIC.
- **Migration:** existing students (0001–2536) are imported from the current cagsnet.com, one Student per NIC, keeping their existing number. Conflicting numbers for the same NIC go to an admin. The new system replaces cagsnet.com on the same domain.
- **One account can enroll in several courses.** (The current site needs a separate login per course.)
- Staff sign in through a separate login with email, password and a 2-step code. Each staff account has a **job role** (Lecturer, Office staff, Gate staff) and **work areas** that limit what they can submit. Shared gate-device accounts are scan-only.

## 3. Student portal (CAGS Hub)
- Header: notification bell with unread count, and an avatar menu holding edit profile, change password, notification settings and log out.
- Left sidebar: Dashboard, Courses, My classes, Attendance, Results & reports, Payments, Notifications. A **unique student QR** card sits below the nav and can be downloaded.
- **Courses** has three tabs: All, Enrolled, Finished. Opening a course shows its details, then register & pay.
- **Enroll & pay:** choose the full price, or an advance plus admin-defined installments. Upload a payment slip or pay online. An admin verifies every payment, card included, and confirming the advance or full payment makes the enrollment *Active*. Batches have no seat cap; only practical slots do.
- **Enrolled course** has four tabs: Overview (class times, study materials, online class link), Practicals, Assignments, Recordings.
- **Practicals:**
  - Only some courses have bookable practicals. Hands-on days on a fixed timetable (e.g. Master Gem Cutting) are ordinary physical class sessions.
  - The admin creates 2–3 time slots per topic, with a seat limit per slot (e.g. Mon 70, Tue 30), and sets the **batch end date**.
  - Students book 12 two-hour practical topics, 1–3 per day, and must finish them before the batch end date.
  - A practical is **paid** if it is booked after the batch end date or repeats a topic already attended. Rebooking after a no-show before the end date is free.
  - When a student attends all 12 (*Practicals complete*), the office is notified. This does not finish the course.
- **Assignments:** each is opened by the admin for a course and batch, with a time window and attached files. Students upload their submission and get a success or failure notification. "Failure" means the upload was refused (size, type, or window closed), never a low mark. Where late uploads are allowed they are accepted and marked *Late*.
- **Recordings:** available for an admin-set time limit, then removed automatically. They are **watch-only and never downloadable**, streamed with the student ID as a watermark (see `adr/0002`).
- **Attendance:**
  - Updates automatically when gate staff scan the student's QR, and shows on both the student and admin sides.
  - The gate checks live: an *Active*, non-Locked enrollment in that batch, plus a booking for a practical. Otherwise it shows the reason and records nothing. A scan never creates a booking (see `adr/0003`).
  - Online classes count, recorded from the class-link join. *Absent* is inferred when a session ends without a check-in. Staff changes to attendance need admin approval.
  - Students can click a course card to filter by that course, filter by type (Theory, Practical, Online) and sort by Newest, Oldest or By class.
- **Results & reports, Payments** (with installment schedule) and **Notifications** pages:
  - Notifications cover assignment success or failure, lecture reminders, payments and more.
  - Notifications can be filtered, and there is a mark-all-read action.

## 4. Admin panel
- Pages:
  - Dashboard
  - Approvals queue for staff requests
  - Registrations
  - Payments: the full table shows ID, student, course·batch, type, amount, method·reference, submitted·due, status, action·checked by. It has filters, search, Export to Excel, and a slip viewer.
  - Students and a student detail page
  - Courses & content: materials, lecture times, links
  - Practical slots
  - Assignments
  - Recordings
  - **Installment plans:** course, full price, advance, installments, plus a **discount** setting: type, value, applies to, valid until, name, optional promo code.
  - Staff accounts
  - **Attendance:**
    - *Mark attendance* tab.
    - *Attendance report* tab: filter by course and batch, sort by course, batch, lowest attendance or student ID, choose a period, and export to PDF or Excel. Students under 75% are flagged "At risk". Attendance % counts only sessions that have already happened: the batch's past theory and online classes plus the student's own past practicals.
  - QR gate scanner, a mobile view.

## 5. Staff panel
- Dashboard, Submit for approval (material, recording, assignment or practical slot), My requests.
- Staff **cannot delete or change anything without admin confirmation**. Every upload of an assignment or recording, and every practical session they place, must be verified by an admin first. See `access-matrix.md`.

- Admins approve or reject a request exactly as submitted. Requests apply in approval order. A request whose target changed or was deleted after it was sent becomes *Stale* and can't be approved.

## 6. Business rules decided (Dec 2026)
Terms are defined in `../GLOSSARY.md`. Architecture decisions are in `adr/`.

- **Enrollment status:** *Pending payment → Active → Finished*, or *Cancelled*. *At risk*, *Behind schedule* (under 6 of 12 practicals with less than 7 weeks left), *Installment overdue* and *Locked* are **flags** on an Active enrollment, not statuses.
- **Locked:** an installment 14+ days overdue blocks course content, uploads, practical booking and gate check-in until the overdue payment is confirmed. Past results and attendance stay visible.
- **Completion:** *Course completed* means results are published with a passing final grade (a weighted total of the batch's assessments against the course pass mark). Only then is the enrollment *Finished* and a certificate issued.
- **Results:** marks are published per assessment, per batch. Staff need admin approval to publish.
- **Payments:** an *installment* is an amount owed with a due date. A *payment* is money submitted against it, checked as *Confirmed* or *Rejected*.
- **Discounts:** one per enrollment, fixed when the enrollment is created. With no promo code it applies automatically while valid, and with a promo code only when the code is entered. With installments, the percentages apply to the discounted price.
- **Retakes and transfers:** a student has at most one non-cancelled enrollment per course. A retake is a new paid enrollment in a later batch after finishing without passing. A batch transfer before the batch starts is an admin action with no new payment.
- **Cancellation:** admin only. Future installments are voided and access ends. Refunds are recorded but paid outside the system.
- **Student QR:** holds an opaque token. A reset revokes the old code immediately.
- **Notifications:** every notification shows in the Hub. Credentials, enrollment and booking-confirmation messages are mandatory, and reminders follow the student's settings. The office is notified of Practicals complete, Course completed and Behind schedule.

## 7. Release plan
- **Release 1** builds the whole prototype in `site/`. A later phase follows after launch.
- The payment gateway and SMS/email providers are **not decided yet**. If they are not ready at launch, card payment is hidden, SMS messages go by Hub and email, and staff 2-step uses an authenticator app (see `adr/0001`).

## 8. Open items
- Admin Results screen (grading and publishing marks): design it before build.
- Student enroll page: show the discount and the promo code field.
- Choose the payment gateway and the SMS/email providers.
