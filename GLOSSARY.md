# CAGS

The Ceylon Academy of Gemmological Science runs gemmology courses at its Malabe campus and online. This glossary covers the student portal (CAGS Hub), the admin panel and the staff panel.

## People and accounts

**Visitor**:
Someone who has not yet been approved as a **Student**. They can submit a **Registration**.
_Avoid_: Applicant, lead

**Registration**:
The form a **Visitor** submits once, before an admin approves them and they become a **Student**. There is one per NIC.
_Avoid_: Sign-up, application

**Student**:
One person, identified by NIC, holding a single account and **Student ID** across every **Course** they take.
_Avoid_: User, account, learner

**NIC**:
The national identity card number a **Student** gives at **Registration**, in either the old (`971234567V`) or new 12-digit format. Each **Student** has exactly one, and only the office can change it. A person's old and new numbers count as the same **NIC**.

**Student QR**:
The personal code a **Student** shows at the gate to **Check-in**. Reissuing it makes the previous code stop working.
_Avoid_: QR ID, barcode

**Student ID**:
The permanent number that identifies a **Student**, shown as `CAGS-NNNN`. Students from the old site keep their existing number.
_Avoid_: Student no., registration number, username

**Admin**:
A staff account with full authority, including approving **Approval Requests** and managing other staff.

**Staff**:
A non-admin staff account with a **Job Role** and **Work Areas**. They can scan and view directly, and anything else becomes an **Approval Request**.
_Avoid_: Employee, user

**Job Role**:
What a **Staff** member does at the academy: Lecturer, Office staff or Gate staff.

**Work Area**:
A part of the system a **Staff** member is allowed to work in, such as attendance, course content, practicals and results, or registrations and payments.
_Avoid_: Permission, scope

**Approval Request**:
A change prepared by **Staff** that waits for an **Admin** to approve or reject it before it takes effect.
_Avoid_: Ticket, submission

**Stale Request**:
An **Approval Request** whose target was changed or deleted after it was sent. It can no longer be approved.

## Courses

**Course**:
A programme in the academy's catalogue, such as Trading Gemmology, with its fee and length.
_Avoid_: Class, programme

**Batch**:
One run of a **Course**, with its own start date, **Batch End Date**, lecturer and enrolled **Students**.
_Avoid_: Intake, cohort, group

**Batch End Date**:
The last day of a **Batch**. **Practicals** must be done by this date to be included in the fee.
_Avoid_: Course end date

**Enrollment**:
A **Student**'s place in one **Batch**. Its status is *Pending payment*, *Active*, *Finished* or *Cancelled*.
_Avoid_: Registration, course registration, subscription

**Retake**:
A new **Enrollment** in a later **Batch** of the same **Course**, after an earlier one finished without a passing **Final Grade**. A **Student** has at most one non-cancelled **Enrollment** per **Course** at a time.

**Batch Transfer**:
Moving an existing **Enrollment** to another **Batch** of the same **Course** before it starts. It is an admin action, and no new payment is needed.
_Avoid_: Re-enrollment

**Cancelled**:
The status of an **Enrollment** ended by an admin. Its future **Installments** are void and the **Student** loses access to the **Batch**. Any refund is recorded but paid outside the system.

**Enrollment Flag**:
A condition computed on an *Active* **Enrollment**, such as Behind schedule, At risk, Installment overdue or Locked. It is not a status.
_Avoid_: Status (for these)

## Sessions and practicals

**Class Session**:
A scheduled teaching session in a **Batch**: a theory class (physical) or an online class.
_Avoid_: Lecture, class day

**Practical Topic**:
One of the numbered, two-hour hands-on topics (12 in Trading Gemmology) that a **Student** books individually. Only some **Courses** have them.
_Avoid_: Practical day, lab

**Practical Slot**:
A dated, timed and seat-limited offering of one **Practical Topic**, which **Students** book.
_Avoid_: Session, time slot

**Practical**:
A **Student**'s booking of a **Practical Slot**, and their attendance at it.
_Avoid_: Practical session

**Paid Practical**:
A **Practical** that is charged extra because it falls after the **Batch End Date** or repeats a **Practical Topic** the **Student** already attended. Rebooking after a no-show before the end date is free.

**Practicals Complete**:
The milestone of a **Student** attending every **Practical Topic** of their **Batch** once. It notifies the office but does not finish the **Enrollment**.

**Course Completed**:
The milestone where a **Student**'s results are published with a passing grade. The **Enrollment** becomes *Finished* and a **Certificate** is issued.
_Avoid_: Finished practicals (for this)

**Certificate**:
The academy's proof of **Course Completed**, downloadable from CAGS Hub.

## Attendance

**Check-in**:
A record that a **Student** was present at a **Class Session** or **Practical**, made by a gate QR scan, by joining an online class, or by hand.
_Avoid_: Scan (for the record itself), sign-in

**Absent**:
The state of a **Student** who was expected at a session that has ended and has no **Check-in**. It is inferred, not entered.
_Avoid_: No-show (except for **Practicals**)

**Attendance %**:
A **Student**'s **Check-ins** divided by the sessions they were expected at that have already happened: past **Class Sessions** of their **Batch** plus their own past **Practicals**.

**At risk**:
An **Enrollment Flag** for an *Active* **Enrollment** whose **Attendance %** is under 75%.

**Behind schedule**:
An **Enrollment Flag** for an **Enrollment** with fewer than 6 **Practical Topics** attended and less than 7 weeks left before the **Batch End Date**.

## Money

**Payment Plan**:
The way an **Enrollment** is paid: in full, or an Advance plus a fixed number of monthly **Installments**, as set for the **Course**.
_Avoid_: Installment plan (for the choice itself)

**Installment**:
A scheduled amount an **Enrollment** owes, with a due date. The Advance is the first one, and paying in full is a single one.
_Avoid_: Payment (for the amount owed)

**Payment**:
Money a **Student** submits against one **Installment**, with a method and reference. An admin verifies it as *Confirmed* or *Rejected*.
_Avoid_: Transaction, slip

**Discount**:
A price reduction on a **Course**'s **Payment Plan**, either a percentage or a fixed amount, with a validity date. It may need a **Promo Code**. An **Enrollment** gets at most one, fixed when the **Enrollment** is created.

**Promo Code**:
A code a **Student** enters to claim a **Discount** that does not apply on its own.
_Avoid_: Coupon, voucher

**Locked**:
An **Enrollment Flag** for an **Enrollment** with an **Installment** 14 or more days overdue. It blocks course content, uploads, booking and gate **Check-in** until the overdue **Payment** is confirmed.
_Avoid_: Suspended, blocked

## Assessment

**Assessment**:
A weighted, graded item in a **Batch**, such as an **Assignment**, a practical exam or a final theory exam.
_Avoid_: Test, exam (as the general term)

**Assignment**:
An **Assessment** that **Students** submit a file for within an open–close window set for their **Batch**.
_Avoid_: Homework, task

**Submission**:
A **Student**'s uploaded file for an **Assignment**. It is *Late* if it was accepted after the window closed. An upload that is refused (too large, wrong type, window closed) is not a **Submission**.

**Mark**:
One **Student**'s score on one **Assessment**. **Students** see it only once it is published.
_Avoid_: Grade, score, result

**Final Grade**:
The weighted total of a **Student**'s **Marks** in a **Batch**, measured against the **Course**'s pass mark.
_Avoid_: Result

## Content

**Study Material**:
A file shared with a **Batch** for **Students** to download.
_Avoid_: Notes, resources

**Recording**:
A video of a class shared with a **Batch** to watch online only, never to download, with the viewer's **Student ID** shown over it. It is hidden from **Students** when its viewing period ends.
_Avoid_: Video, lesson video
