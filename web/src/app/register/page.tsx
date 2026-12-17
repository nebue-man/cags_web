import type { Metadata } from "next";
import Link from "next/link";
import { RegistrationForm } from "./registration-form";

export const metadata: Metadata = { title: "Registration form" };

const steps = [
  "Submit this registration form",
  "Office reviews and creates your profile",
  "Get your student ID + password by email, then log in to CAGS Hub",
];

export default function RegisterPage() {
  return (
    <div className="flex min-h-dvh flex-wrap bg-page text-navy">
      <aside className="flex flex-[1_1_360px] flex-col gap-7 bg-navy p-10 text-white">
        <Link href="/" className="flex items-center gap-2.5 text-white no-underline hover:text-white">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EED28D" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 3h12l4 6-10 12L2 9z" />
            <path d="M2 9h20M12 21L8 9l4-6 4 6z" />
          </svg>
          <span className="text-lg font-bold tracking-[0.04em]">CAGS</span>
        </Link>
        <h1 className="mt-6 mb-0 font-serif text-[52px] font-normal leading-[1.02]">
          Join the <em className="text-gold">academy</em>.
        </h1>
        <p className="m-0 text-base leading-relaxed text-mist">
          Fill in the form once. After our office reviews it, you&apos;ll receive your student ID and password by email.
        </p>
        <ol className="m-0 flex list-none flex-col gap-4 p-0 text-[15px]">
          {steps.map((s, i) => (
            <li key={s} className="flex items-start gap-3.5">
              <span
                className={
                  i === 0
                    ? "flex size-8 shrink-0 items-center justify-center rounded-full bg-gold font-bold text-navy"
                    : "flex size-8 shrink-0 items-center justify-center rounded-full border border-navy-line font-bold text-mist"
                }
              >
                {i + 1}
              </span>
              <span className={i === 0 ? "pt-[5px]" : "pt-[5px] text-mist"}>{s}</span>
            </li>
          ))}
        </ol>
        <div className="mt-auto text-sm text-mist">
          Already have a student ID?{" "}
          <Link href="/login" className="font-bold text-gold hover:text-gold">
            Log in to CAGS Hub
          </Link>
        </div>
      </aside>
      <main className="flex min-w-0 max-w-[820px] flex-[999_1_560px] flex-col gap-6 px-12 py-14">
        <RegistrationForm />
      </main>
    </div>
  );
}
