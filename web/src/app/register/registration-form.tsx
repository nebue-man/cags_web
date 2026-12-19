"use client";

import Link from "next/link";
import { useState } from "react";
import { buttonClass } from "@/components/ui";
import { PROFESSIONS, type Profession } from "@/lib/domain/types";

const input = "h-[50px] w-full rounded-xl border border-line bg-card px-3.5 text-[15px] font-normal text-navy";
const label = "flex flex-col gap-1.5 text-sm font-semibold";
const hint = "text-xs font-medium text-muted";
const optional = <span className="font-medium text-muted">(optional)</span>;

/**
 * Sample only: submitting shows the confirmation without sending anything.
 * Registration has no password; the office approves it and the system emails
 * the Student ID and password.
 */
export function RegistrationForm() {
  const [sent, setSent] = useState<{ name: string; email: string } | null>(null);
  const [profession, setProfession] = useState<Profession | "">("");

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-[18px] pt-10" role="status">
        <div className="flex size-[72px] items-center justify-center rounded-full bg-warn-bg">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#9A7A22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 6h18v12H3z" />
            <path d="M3 7l9 6 9-6" />
          </svg>
        </div>
        <h2 className="m-0 font-serif text-5xl font-normal">Registration received</h2>
        <p className="m-0 max-w-[520px] text-base leading-relaxed text-ink-2">
          Thank you, {sent.name.split(" ")[0]}. Our office will review your details and email your{" "}
          <b>student ID and password</b> to {sent.email} within [X working days].
        </p>
        <div className="rounded-2xl bg-card px-5 py-4 text-sm text-muted">
          Reference no. <b className="text-navy">REG-2026-0418</b> · Questions? WhatsApp +94 77 757 2970
        </div>
        <Link href="/" className={buttonClass("secondary", "lg", "h-[52px] px-7 text-[15px] font-semibold")}>
          Back to website
        </Link>
      </div>
    );
  }

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        setSent({ name: String(form.get("name") ?? "").trim(), email: String(form.get("email") ?? "").trim() });
      }}
    >
      <div className="flex flex-col gap-1.5">
        <div className="text-[13px] font-bold tracking-[0.12em] text-primary">STUDENT REGISTRATION</div>
        <h2 className="m-0 font-serif text-[44px] font-normal leading-tight">Registration form</h2>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[18px]">
        <label className={label}>
          Full name (as on NIC)
          <input type="text" name="name" required placeholder="e.g. Kavindi Fernando" autoComplete="name" className={input} />
        </label>
        <label className={label}>
          NIC number
          <input type="text" name="nic" required placeholder="e.g. 200012345678 or 851234567V" autoComplete="off" spellCheck={false} className={input} />
          <span className={hint}>One registration per NIC. Old or new format.</span>
        </label>
        <label className={label}>
          Gender
          <select name="gender" required defaultValue="" className={input}>
            <option value="" disabled>
              Select gender
            </option>
            <option>Female</option>
            <option>Male</option>
            <option>Prefer not to say</option>
          </select>
        </label>
        <label className={label}>
          Profession
          <select
            name="profession"
            required
            value={profession}
            onChange={(e) => setProfession(e.target.value as Profession)}
            className={input}
          >
            <option value="" disabled>
              Select profession
            </option>
            {PROFESSIONS.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        {profession === "Other" && (
          <label className={label}>
            Your profession
            <input type="text" name="professionOther" required placeholder="e.g. Gem valuer" className={input} />
          </label>
        )}
        <label className={label}>
          Mobile number
          <input type="tel" name="mobile" required placeholder="e.g. 077 123 4567" autoComplete="tel" className={input} />
        </label>
        <label className={label}>
          <span>WhatsApp {optional}</span>
          <input type="tel" name="whatsapp" placeholder="Same as mobile" className={input} />
        </label>
        <label className={label}>
          Email address
          <input type="email" name="email" required placeholder="you@example.com" autoComplete="email" className={input} />
          <span className={hint}>Your student ID and password are sent here.</span>
        </label>
        <label className={label}>
          <span>Course you&apos;re interested in {optional}</span>
          <select name="course" defaultValue="" className={input}>
            <option value="">Select a course</option>
            <option>Trading Gemmology</option>
            <option>Geuda Heat Treatment</option>
            <option>CAD Jewellery Designing</option>
            <option>Master Gem Cutting</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label className={`${label} col-span-full`}>
          Address
          <input type="text" name="address" placeholder="House no., street, city" autoComplete="street-address" className={input} />
        </label>
      </div>

      <label className="flex items-start gap-2.5 text-sm text-ink-2">
        <input type="checkbox" name="terms" required className="mt-px size-[18px] accent-primary" />
        <span>
          I agree to the <a href="#">Terms of service</a> and <a href="#">Privacy policy</a>.
        </span>
      </label>
      <button type="submit" className={buttonClass("primary", "lg", "h-[52px] self-start px-8 text-base")}>
        Submit registration
      </button>
    </form>
  );
}
