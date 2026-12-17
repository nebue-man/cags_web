import type { Metadata } from "next";
import { Button, Card, Field, Pill, ReadOnlyValue, Select, TextInput, type Tone } from "@/components/ui";

export const metadata: Metadata = { title: "Recordings" };

const published: Array<{ title: string; views: string; removed: string; status: string; tone: Tone; gone?: boolean }> = [
  { title: "Online class — 10 Dec", views: "48 students", removed: "20 Dec", status: "Live · 7 days left", tone: "ok" },
  { title: "Online class — 8 Dec", views: "55 students", removed: "14 Dec", status: "Removing tomorrow", tone: "bad" },
  { title: "Practical demo — loupe technique", views: "60 students", removed: "31 Jan (course end)", status: "Live", tone: "ok" },
  { title: "Online class — 1 Dec", views: "62 students", removed: "8 Dec", status: "Auto-removed", tone: "neutral", gone: true },
];

/** Recordings are never downloadable, so there is no download setting (docs/adr/0002). */
export default function AdminRecordingsPage() {
  return (
    <>
      <div>
        <h1 className="m-0 font-serif text-[40px] font-normal leading-none">Recordings</h1>
        <div className="mt-1 text-sm text-muted">
          Upload class recordings with a viewing period. They&apos;re removed from the student side automatically when it
          ends.
        </div>
      </div>

      <Card className="flex flex-col gap-3.5 p-[22px]">
        <h2 className="m-0 text-[17px] font-bold">Upload a recording</h2>
        <div className="rounded-2xl border-[1.5px] border-dashed border-radio p-5 text-center text-sm text-ink-2">
          Drop a video file here or{" "}
          <Button variant="secondary" size="sm" className="ml-1.5 h-[38px] font-semibold">
            Choose file
          </Button>{" "}
          <span className="text-muted">· or paste a video link</span>
        </div>
        <form className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] items-end gap-3">
          <Field label="Course">
            <Select options={["Trading Gemmology"]} />
          </Field>
          <Field label="Batch">
            <Select options={["Batch 38"]} />
          </Field>
          <Field label="Title" className="col-span-2">
            <TextInput defaultValue="Online class — 15 Dec · [Lesson title]" />
          </Field>
          <Field label="Visible from">
            <TextInput defaultValue="Tue 15 Dec" />
          </Field>
          <Field label="Remove after">
            <Select options={["7 days", "14 days", "30 days", "On a set date", "When the course ends"]} />
          </Field>
          <div className="flex flex-col gap-1.5 text-[13px] font-semibold">
            Downloads
            <ReadOnlyValue>Watch only · never downloadable</ReadOnlyValue>
          </div>
          <Button>Publish recording</Button>
        </form>
      </Card>

      <Card className="overflow-x-auto">
        <h2 className="m-0 px-5 pt-5 pb-1.5 text-[17px] font-bold">Published recordings · Batch 38</h2>
        <table className="data-table min-w-[640px]">
          <thead>
            <tr>
              <th scope="col" className="w-[38%]">Recording</th>
              <th scope="col" className="w-[18%]">Views</th>
              <th scope="col" className="w-[22%]">Removed on</th>
              <th scope="col" className="w-[22%]">Status</th>
            </tr>
          </thead>
          <tbody>
            {published.map((r) => (
              <tr key={r.title} className={r.gone ? "text-muted" : ""}>
                <th scope="row" className="font-bold">{r.title}</th>
                <td>{r.views}</td>
                <td>{r.removed}</td>
                <td>
                  <Pill tone={r.tone}>{r.status}</Pill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
