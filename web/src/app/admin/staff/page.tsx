import type { Metadata } from "next";
import { Button, Card, Field, Pill, Select, TextInput } from "@/components/ui";
import type { StaffAccount, WorkArea } from "@/lib/domain/types";

export const metadata: Metadata = { title: "Staff accounts" };

const workAreas: Array<[WorkArea, boolean]> = [
  ["Scan QR & attendance", true],
  ["Course content & recordings", true],
  ["Practicals & results", true],
  ["Registrations & payments", false],
];

const staff: StaffAccount[] = [
  { name: "Nimal", detail: "Last login today 8:41 AM", role: "Lecturer", access: "Attendance · Content · Practicals & results", active: true },
  { name: "Sanduni", detail: "Last login today 8:05 AM", role: "Office staff", access: "Attendance · Registrations & payments", active: true },
  { name: "Gate tablet 1", detail: "Lab 1 entrance", role: "Gate staff", access: "Scan QR only", active: true },
  { name: "[Former staff]", detail: "Disabled 2 Nov", role: "Lecturer", access: "—", active: false },
];

const action = "text-[13px] font-semibold";

export default function StaffAccountsPage() {
  return (
    <>
      <div>
        <h1 className="m-0 font-serif text-[40px] font-normal leading-none">Staff accounts</h1>
        <div className="mt-1 text-sm text-muted">Only admins can create, disable or delete staff accounts.</div>
      </div>

      <Card className="flex flex-col gap-3.5 p-[22px]">
        <h2 className="m-0 text-[17px] font-bold">Add a staff member</h2>
        <form className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] items-end gap-3">
          <Field label="Full name">
            <TextInput defaultValue="[Name]" />
          </Field>
          <Field label="Email (login)">
            <TextInput type="email" defaultValue="[email]@cagsnet.com" />
          </Field>
          <Field label="Job role">
            <Select options={["Lecturer", "Office staff", "Gate staff"]} />
          </Field>
        </form>
        <fieldset className="m-0 grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-2.5 border-none p-0">
          <legend className="mb-2 text-[13px] font-semibold">What they can work on (all changes need your approval)</legend>
          {workAreas.map(([area, on]) => (
            <label key={area} className="flex items-center gap-2.5 text-sm">
              <input type="checkbox" defaultChecked={on} className="size-[18px] accent-primary" />
              {area}
            </label>
          ))}
        </fieldset>
        <div className="flex flex-wrap items-center gap-3">
          <Button className="h-[46px] px-[22px]">Create account &amp; send invite</Button>
          <span className="text-[13px] text-muted">They set a password and turn on 2-step verification at first login.</span>
        </div>
      </Card>

      <Card className="overflow-x-auto">
        <table className="data-table min-w-[760px]">
          <thead>
            <tr>
              <th scope="col" className="w-[22%]">Name</th>
              <th scope="col" className="w-[14%]">Role</th>
              <th scope="col" className="w-[30%]">Access</th>
              <th scope="col" className="w-[14%]">Status</th>
              <th scope="col" className="w-1/5 text-right!">Actions</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((s) => (
              <tr key={s.name} className={s.active ? "" : "text-muted"}>
                <th scope="row" className="font-bold">
                  {s.name}
                  <div className="text-xs font-medium text-muted">{s.detail}</div>
                </th>
                <td>{s.role}</td>
                <td>{s.access}</td>
                <td>
                  <Pill tone={s.active ? "ok" : "neutral"}>{s.active ? "Active" : "Disabled"}</Pill>
                </td>
                <td className="text-right">
                  {s.active ? (
                    <>
                      <a href="#" className={action}>Edit</a> · <a href="#" className={action}>Disable</a> ·{" "}
                    </>
                  ) : (
                    <>
                      <a href="#" className={action}>Enable</a> ·{" "}
                    </>
                  )}
                  <a href="#" className={`${action} text-bad hover:text-bad`}>
                    Delete
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
