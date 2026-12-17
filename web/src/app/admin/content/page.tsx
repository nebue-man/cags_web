import type { Metadata } from "next";
import { CourseBatchPicker } from "@/components/course-batch-picker";
import { Button, Card } from "@/components/ui";

export const metadata: Metadata = { title: "Courses & content" };

const lectures = [
  { date: "Tue 15 Dec", time: "9:00 AM – 12:00 PM", mode: "Online", link: "zoom.us/j/[meeting]" },
  { date: "Thu 17 Dec", time: "9:00 AM – 4:00 PM", mode: "Physical", room: "Lab 1" },
  { date: "Sat 19 Dec", time: "9:00 AM – 12:00 PM", mode: "Online" },
];

const materials = [
  { name: "Lesson 1 — [Title].pdf", meta: "2.4 MB · visible to batch 38" },
  { name: "Lesson 2 — [Title].pdf", meta: "3.1 MB · visible to batch 38" },
];

export default function CourseContentPage() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="m-0 font-serif text-[40px] font-normal leading-none">Courses &amp; content</h1>
          <div className="mt-1 text-sm text-muted">
            Share lecture times, study materials and online class links with enrolled students.
          </div>
        </div>
        <CourseBatchPicker />
      </div>

      <Card className="overflow-x-auto">
        <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-1.5">
          <h2 className="m-0 text-[17px] font-bold">Lecture times</h2>
          <Button size="sm">+ Add class</Button>
        </div>
        <table className="data-table min-w-[680px]">
          <thead>
            <tr>
              <th scope="col" className="w-[16%]">Date</th>
              <th scope="col" className="w-[20%]">Time</th>
              <th scope="col" className="w-[26%]">Lesson</th>
              <th scope="col" className="w-[14%]">Mode</th>
              <th scope="col" className="w-[24%]">Virtual class link</th>
            </tr>
          </thead>
          <tbody>
            {lectures.map((l) => (
              <tr key={l.date}>
                <td>{l.date}</td>
                <td>{l.time}</td>
                <td className="font-semibold">[Lesson title]</td>
                <td>{l.mode}</td>
                <td className={l.room ? "text-muted" : ""}>
                  {l.link && <span className="text-[13px] font-semibold text-primary">{l.link}</span>}
                  {l.room}
                  {!l.link && !l.room && (
                    <button
                      type="button"
                      className="h-[34px] cursor-pointer rounded-full border border-dashed border-radio bg-card px-3 text-xs font-semibold"
                    >
                      + Add link
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="flex flex-wrap items-start gap-5">
        <Card className="flex flex-[1_1_360px] flex-col gap-3 p-5">
          <div className="flex items-center justify-between">
            <h2 className="m-0 text-[17px] font-bold">Study materials</h2>
            <Button size="sm">Upload file</Button>
          </div>
          {materials.map((m) => (
            <div key={m.name} className="flex items-center justify-between rounded-xl bg-subtle px-3.5 py-3 text-sm">
              <span>
                <b>{m.name}</b>
                <br />
                <span className="text-xs text-muted">{m.meta}</span>
              </span>
              <a href="#" className="text-[13px] font-semibold">
                Remove
              </a>
            </div>
          ))}
          <div className="rounded-xl border-[1.5px] border-dashed border-radio p-[18px] text-center text-[13px] text-muted">
            Drop PDFs, slides or video links here
          </div>
        </Card>

        <Card className="flex flex-[1_1_300px] flex-col gap-3.5 p-5">
          <h2 className="m-0 text-[17px] font-bold">Notify students</h2>
          <label className="flex items-center gap-2.5 text-sm">
            <input type="checkbox" defaultChecked className="size-[18px] accent-primary" />
            Email batch when times or links change
          </label>
          <label className="flex items-center gap-2.5 text-sm">
            <input type="checkbox" defaultChecked className="size-[18px] accent-primary" />
            SMS reminder 1 hour before online class
          </label>
          <Button size="lg">Publish to students</Button>
          <div className="text-xs text-muted">Shows in each enrolled student&apos;s course page in CAGS Hub.</div>
        </Card>
      </div>
    </>
  );
}
