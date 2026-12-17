import type { Metadata } from "next";
import { Button, Card } from "@/components/ui";
import { currentStudent } from "@/lib/sample-data/hub";

export const metadata: Metadata = { title: "My account" };

const input =
  "h-[46px] rounded-xl border border-line bg-card px-3 text-sm font-normal text-navy disabled:border-line-soft disabled:bg-subtle disabled:text-muted";
const label = "flex flex-col gap-1.5 text-[13px] font-semibold";

const alerts = ["Class reminders by SMS", "Assignment updates by email", "Results published", "Payment reminders by SMS"];

export default function AccountPage() {
  const s = currentStudent;
  return (
    <>
      <div>
        <div className="text-sm text-muted">Opened from your profile picture (top right)</div>
        <h1 className="mt-1 mb-0 font-serif text-[44px] font-normal leading-none">My account</h1>
      </div>

      <Card className="flex flex-wrap gap-6 p-6">
        <div className="flex flex-none flex-col items-center gap-2.5">
          <div className="flex size-[104px] items-center justify-center rounded-full bg-info-bg text-xs text-muted">Photo</div>
          <Button variant="secondary" size="sm" className="h-9 px-3.5 font-semibold">
            Change photo
          </Button>
        </div>
        <form className="grid flex-[1_1_420px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3.5">
          <h2 className="col-span-full m-0 text-[17px] font-bold">Edit profile</h2>
          <label className={label}>
            Full name
            <input type="text" defaultValue={s.name} disabled className={input} />
          </label>
          <label className={label}>
            NIC
            <input type="text" defaultValue={s.nic} disabled className={input} />
          </label>
          <label className={label}>
            Mobile
            <input type="tel" defaultValue={s.mobile} className={input} />
          </label>
          <label className={label}>
            WhatsApp
            <input type="tel" defaultValue={s.mobile} className={input} />
          </label>
          <label className={label}>
            Email
            <input type="email" defaultValue={s.email} className={input} />
          </label>
          <label className={label}>
            Address
            <input type="text" defaultValue="[Address]" className={input} />
          </label>
          <div className="col-span-full text-xs text-muted">Name and NIC can only be changed by the office.</div>
          <Button className="col-span-full justify-self-start px-[22px]">Save changes</Button>
        </form>
      </Card>

      <div className="flex flex-wrap items-start gap-5">
        <Card id="password" className="flex flex-[1_1_340px] flex-col gap-3.5 p-[22px]">
          <h2 className="m-0 text-[17px] font-bold">Change password</h2>
          <label className={label}>
            Current password
            <input type="password" autoComplete="current-password" className={input} />
          </label>
          <label className={label}>
            New password
            <input type="password" autoComplete="new-password" minLength={8} className={input} />
            <span className="text-xs font-medium text-muted">At least 8 characters.</span>
          </label>
          <label className={label}>
            Confirm new password
            <input type="password" autoComplete="new-password" className={input} />
          </label>
          <Button variant="dark" className="self-start px-[22px]">
            Update password
          </Button>
        </Card>

        <Card id="alerts" className="flex flex-[1_1_340px] flex-col gap-1 p-[22px]">
          <h2 className="mt-0 mb-2 text-[17px] font-bold">Notification settings</h2>
          {alerts.map((a, i) => (
            <label
              key={a}
              className={`flex items-center justify-between gap-3 py-2.5 text-sm ${i < alerts.length - 1 ? "border-b border-line-soft" : ""}`}
            >
              <span>{a}</span>
              <input type="checkbox" defaultChecked className="size-5 accent-primary" />
            </label>
          ))}
        </Card>
      </div>
    </>
  );
}
