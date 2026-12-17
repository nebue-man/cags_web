import type { Metadata } from "next";
import { Button, Card, Field, TextInput } from "@/components/ui";

export const metadata: Metadata = { title: "Registration requests" };

const requests = [
  { name: "Kavindi Fernando", ref: "REG-2026-0418", nic: "200012345678", interest: "Trading Gemmology", submitted: "Today" },
  { name: "Nuwan Perera", ref: "REG-2026-0417", nic: "199845678912", interest: "CAD Jewellery", submitted: "Today" },
  { name: "Shalini Rajan", ref: "REG-2026-0416", nic: "971234567V", interest: "Not sure yet", submitted: "Yesterday" },
  { name: "Mohamed Rizwan", ref: "REG-2026-0415", nic: "200198765432", interest: "Master Gem Cutting", submitted: "Yesterday" },
];

const reviewing = [
  ["NIC", "200012345678"],
  ["Gender", "Female"],
  ["Profession", "Private sector employee"],
  ["Mobile", "077 123 4567"],
  ["Email", "kavindi@example.com"],
  ["Address", "[Address]"],
];

export default function RegistrationsPage() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="m-0 font-serif text-[40px] font-normal leading-none">Registration requests</h1>
          <div className="mt-1 text-sm text-muted">Review each form, create the student profile and email their credentials.</div>
        </div>
        <div className="flex gap-2">
          <span className="rounded-full bg-navy px-3.5 py-2 text-[13px] font-bold text-white">Pending (12)</span>
          <span className="rounded-full border border-line bg-card px-3.5 py-2 text-[13px] font-semibold">Approved</span>
          <span className="rounded-full border border-line bg-card px-3.5 py-2 text-[13px] font-semibold">Rejected</span>
        </div>
      </div>

      <div className="flex flex-wrap items-start gap-5">
        <Card className="min-w-0 flex-[3_1_460px] overflow-x-auto">
          <table className="data-table min-w-[560px]">
            <thead>
              <tr>
                <th scope="col" className="w-[30%]">Name</th>
                <th scope="col" className="w-[22%]">NIC</th>
                <th scope="col" className="w-[28%]">Interested in</th>
                <th scope="col" className="w-[20%]">Submitted</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r, i) => {
                const sel = i === 0 ? "bg-page" : "";
                return (
                  <tr key={r.ref}>
                    <th scope="row" className={`font-bold ${sel}`}>
                      {r.name}
                      <div className="text-xs font-medium text-muted">{r.ref}</div>
                    </th>
                    <td className={sel}>{r.nic}</td>
                    <td className={sel}>{r.interest}</td>
                    <td className={sel}>{r.submitted}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>

        <Card as="aside" className="flex flex-[2_1_320px] flex-col gap-3.5 p-[22px]">
          <div className="text-xs font-bold tracking-[0.1em] text-primary">REVIEWING · REG-2026-0418</div>
          <h2 className="m-0 text-xl font-bold">Kavindi Fernando</h2>
          <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3.5 gap-y-2 text-sm">
            {reviewing.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-muted">{k}</dt>
                <dd className="m-0">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="rounded-xl bg-ok-bg px-3.5 py-2.5 text-[13px] font-semibold text-ok">
            NIC check: no existing student with this NIC (old or new format)
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-line-soft pt-3.5">
            <Field label="Student ID">
              <TextInput defaultValue="CAGS-2537 · next number" disabled />
            </Field>
            <Field label="Password">
              <TextInput defaultValue="Auto-generated · changed at first login" disabled />
            </Field>
          </div>
          <Button size="lg">Create profile &amp; email credentials</Button>
          <Button variant="danger" className="font-semibold text-[#8A1C1C]">
            Reject with reason
          </Button>
          <div className="text-xs text-muted">
            The student receives an email with their student ID, password and the CAGS Hub link.
          </div>
        </Card>
      </div>
    </>
  );
}
