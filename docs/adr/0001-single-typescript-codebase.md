# One Next.js + PostgreSQL codebase, with providers behind replaceable boundaries

The public site, CAGS Hub, admin panel, staff panel and gate scanner are built as one TypeScript codebase: Next.js with PostgreSQL and a typed ORM, hosted in the Singapore region (the closest major cloud region to Sri Lanka, with no in-country hosting requirement). Clickx Studio works in TypeScript and maintains the system, so one codebase with one domain model is cheaper to run than separate apps. Login is built in-app because students sign in with a Student ID rather than an email, staff need 2-step verification, and gate devices need scan-only sessions.

## Consequences

- The payment gateway and the SMS/email providers are still not chosen. Payments and messaging sit behind interfaces with no provider written into the domain code.
- Release 1 can launch before those providers are signed up: card payment is hidden (bank slip and office payment work), SMS-only messages go out as Hub notifications and email, and staff 2-step login uses an authenticator app. Each one switches on when its provider is connected.
- Every Payment, whatever its method, arrives as *To check* and an admin confirms it. A gateway success only marks the Payment as verified by the gateway.
