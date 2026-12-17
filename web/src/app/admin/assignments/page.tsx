import type { Metadata } from "next";
import { Button, Card, Field, Pill, Select, TextArea, TextInput, type Tone } from "@/components/ui";

export const metadata: Metadata = { title: "Assignments" };

const assignments: Array<{ title: string; window: string; submissions: string; status: string; tone: Tone }> = [
  { title: "Assignment 1 — Refractive index report", window: "28 Nov – 5 Dec", submissions: "61 / 64", status: "Closed · grading", tone: "info" },
  { title: "Assignment 2 — Identify 10 stones", window: "10 – 18 Dec", submissions: "38 / 64", status: "Open · 5 days left", tone: "ok" },
  { title: "Assignment 3 — Market pricing case", window: "21 – 28 Dec", submissions: "—", status: "Scheduled", tone: "neutral" },
];

export default function AdminAssignmentsPage() {
  return (
    <>
      <div>
        <h1 className="m-0 font-serif text-[40px] font-normal leading-none">Assignments</h1>
        <div className="mt-1 text-sm text-muted">
          Open an assignment for a batch with a submission window. Students upload their file inside the course.
        </div>
      </div>

      <Card className="flex flex-col gap-3.5 p-[22px]">
        <h2 className="m-0 text-[17px] font-bold">New assignment</h2>
        <form className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] items-end gap-3">
          <Field label="Course">
            <Select options={["Trading Gemmology", "CAD Jewellery Designing"]} />
          </Field>
          <Field label="Batch">
            <Select options={["Batch 38 · 64 students", "Batch 39"]} />
          </Field>
          <Field label="Opens">
            <TextInput defaultValue="Mon 21 Dec, 9:00 AM" />
          </Field>
          <Field label="Closes (due)">
            <TextInput defaultValue="Mon 28 Dec, 11:59 PM" />
          </Field>
          <Field label="Title" className="col-span-full">
            <TextInput defaultValue="Assignment 3 — Market pricing case" />
          </Field>
          <Field label="Instructions" className="col-span-full">
            <TextArea rows={3} defaultValue="[Instructions for students]" className="resize-y" />
          </Field>
          <Field label="Allowed files">
            <Select options={["PDF, DOCX", "Images (JPG, PNG)", "Any file"]} />
          </Field>
          <Field label="Max size">
            <Select options={["20 MB", "50 MB"]} />
          </Field>
          <Field label="Late uploads">
            <Select options={["Not allowed after close", "Allowed, marked late"]} />
          </Field>
          <button
            type="button"
            className="h-11 cursor-pointer rounded-full border border-dashed border-radio bg-card text-sm font-semibold"
          >
            Attach brief (optional)
          </button>
        </form>
        <div className="flex flex-wrap gap-2.5">
          <Button className="h-[46px] px-[22px]">Publish to batch</Button>
          <span className="self-center text-[13px] text-muted">Students get an email + SMS when it opens.</span>
        </div>
      </Card>

      <Card className="overflow-x-auto">
        <h2 className="m-0 px-5 pt-5 pb-1.5 text-[17px] font-bold">Assignments · Trading Gemmology · Batch 38</h2>
        <table className="data-table min-w-[640px]">
          <thead>
            <tr>
              <th scope="col" className="w-[34%]">Assignment</th>
              <th scope="col" className="w-[24%]">Window</th>
              <th scope="col" className="w-1/5">Submissions</th>
              <th scope="col" className="w-[22%]">Status</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((a) => (
              <tr key={a.title}>
                <th scope="row" className="font-bold">{a.title}</th>
                <td>{a.window}</td>
                <td>{a.submissions}</td>
                <td>
                  <Pill tone={a.tone}>{a.status}</Pill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
