import Link from "next/link";
import type { Metadata } from "next";
import { ToolbarSearch, ToolbarSelect } from "@/components/toolbar";
import { Button, Card, LinkButton, Pill, type Tone } from "@/components/ui";
import { studentRecords } from "@/lib/sample-data/students";

export const metadata: Metadata = { title: "Students" };

const students: Array<{ id: string; name: string; nic: string; courses: string; status: string; tone: Tone }> = [
  { id: "CAGS-0142", name: "Kavindi Fernando", nic: "200012345678", courses: "Trading Gemmology · CAD Jewellery · Gem Cutting", status: "Active · next installment 12 Jan", tone: "info" },
  { id: "CAGS-0761", name: "Ruwan Jayasinghe", nic: "199823456789", courses: "Trading Gemmology · Geuda Heat", status: "Active · Practicals complete", tone: "ok" },
  { id: "CAGS-1530", name: "Chathura Dissanayake", nic: "971234567V", courses: "Trading Gemmology", status: "Installment overdue", tone: "bad" },
  { id: "CAGS-2311", name: "Dinuka Rathnayake", nic: "200234567890", courses: "Trading Gemmology", status: "Behind schedule", tone: "bad" },
  { id: "CAGS-2537", name: "Isuru Bandara", nic: "200356789012", courses: "—", status: "No enrollments yet", tone: "neutral" },
];

export default function StudentsPage() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="m-0 font-serif text-[40px] font-normal leading-none">Students</h1>
          <div className="mt-1 text-sm text-muted">2,536 students · one record per NIC, with all their courses</div>
        </div>
        <LinkButton href="/admin/registrations" className="h-[46px] px-5">
          Registration requests · 12
        </LinkButton>
      </div>

      <div className="flex flex-wrap gap-2.5">
        <ToolbarSearch label="Search students" placeholder="Search by student ID, NIC or name" />
        <ToolbarSelect label="Course" options={["All courses", "Trading Gemmology", "CAD Jewellery"]} />
        <ToolbarSelect
          label="Enrollment status"
          options={["All enrollment statuses", "Pending payment", "Active", "Finished", "Cancelled"]}
        />
        <ToolbarSelect label="Flag" options={["All flags", "At risk", "Behind schedule", "Installment overdue", "Locked"]} />
        <Button variant="secondary" className="h-[46px] font-semibold">
          Export
        </Button>
      </div>

      <Card className="overflow-x-auto">
        <table className="data-table min-w-[760px]">
          <thead>
            <tr>
              <th scope="col" className="w-[14%]">Student ID</th>
              <th scope="col" className="w-[22%]">Name</th>
              <th scope="col" className="w-[16%]">NIC</th>
              <th scope="col" className="w-[26%]">Courses</th>
              <th scope="col" className="w-[22%]">Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <th scope="row" className="font-bold">
                  {studentRecords[s.id] ? <Link href={`/admin/students/${s.id}`}>{s.id}</Link> : s.id}
                </th>
                <td>{s.name}</td>
                <td>{s.nic}</td>
                <td>{s.courses}</td>
                <td>
                  <Pill tone={s.tone}>{s.status}</Pill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="flex items-center justify-between text-sm text-muted">
        <span>Showing 1–5 of 2,536</span>
        <span className="flex gap-2">
          <Button variant="secondary" size="sm" className="h-[38px] font-normal">
            Previous
          </Button>
          <Button variant="secondary" size="sm" className="h-[38px] font-normal">
            Next
          </Button>
        </span>
      </div>
    </>
  );
}
