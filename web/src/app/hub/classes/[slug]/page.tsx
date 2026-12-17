import Link from "next/link";
import type { Metadata } from "next";
import { Bar, Card, LinkButton } from "@/components/ui";

export const metadata: Metadata = { title: "Classes & materials" };

const classTimes = [
  { date: "Tue 15 Dec", time: "9:00 AM – 12:00 PM", lesson: "[Lesson title]", where: "Online · join link", online: true },
  { date: "Thu 17 Dec", time: "9:00 AM – 4:00 PM", lesson: "[Lesson title]", where: "Malabe · Lab 1" },
  { date: "Sat 19 Dec", time: "9:00 AM – 12:00 PM", lesson: "[Lesson title]", where: "Online · join link", online: true },
  { date: "Mon 21 Dec", time: "9:00 AM – 4:00 PM", lesson: "Practical session", where: "Malabe · Lab 1" },
];

const materials = [
  { kind: "PDF", title: "Lesson 1 — [Title]", meta: "2.4 MB · added 2 Dec", action: "Download", href: "#" },
  { kind: "PDF", title: "Lesson 2 — [Title]", meta: "3.1 MB · added 5 Dec", action: "Download", href: "#" },
  { kind: "VID", title: "Class recordings (3)", meta: "Available for a limited time", action: "Open", href: "recordings" },
];

export default async function ClassesAndMaterialsPage({ params }: PageProps<"/hub/classes/[slug]">) {
  const { slug } = await params;
  const base = `/hub/classes/${slug}`;

  return (
    <>
      <div className="flex flex-wrap items-start gap-5">
        <Card className="min-w-0 flex-[3_1_420px] overflow-x-auto">
          <div className="flex items-center justify-between px-5 pt-5 pb-1.5">
            <h2 className="m-0 text-[17px] font-bold">Class times</h2>
            <span className="text-[13px] text-muted">Shared by the office</span>
          </div>
          <table className="data-table min-w-[480px]">
            <thead>
              <tr>
                <th scope="col" className="w-[22%]">Date</th>
                <th scope="col" className="w-[24%]">Time</th>
                <th scope="col" className="w-[30%]">Lesson</th>
                <th scope="col" className="w-[24%]">Where</th>
              </tr>
            </thead>
            <tbody>
              {classTimes.map((c) => (
                <tr key={c.date}>
                  <td>{c.date}</td>
                  <td>{c.time}</td>
                  <td className="font-semibold">{c.lesson}</td>
                  <td>
                    {c.online ? (
                      <a href="#" className="font-semibold">
                        {c.where}
                      </a>
                    ) : (
                      c.where
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card className="flex flex-[2_1_300px] flex-col gap-2.5 p-5">
          <h2 className="mt-0 mb-1 text-[17px] font-bold">Study materials</h2>
          {materials.map((m) => (
            <Link
              key={m.title}
              href={m.href === "#" ? "#" : `${base}/${m.href}`}
              className="flex items-center gap-3 rounded-xl bg-subtle p-3 text-navy no-underline hover:text-navy"
            >
              <span
                className={`flex size-10 shrink-0 items-center justify-center rounded-[10px] text-[11px] font-bold ${m.kind === "VID" ? "bg-warn-bg text-warn" : "bg-info-bg text-info"}`}
              >
                {m.kind}
              </span>
              <span className="flex flex-1 flex-col">
                <span className="text-sm font-semibold">{m.title}</span>
                <span className="text-xs text-muted">{m.meta}</span>
              </span>
              <span className="text-[13px] font-semibold text-primary">{m.action}</span>
            </Link>
          ))}
        </Card>
      </div>

      <Card className="flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex flex-[1_1_300px] flex-col gap-2">
          <h2 className="m-0 text-[17px] font-bold">My attendance in this course</h2>
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <Bar pct={72} />
            </div>
            <span className="text-sm font-bold whitespace-nowrap">13 / 18</span>
          </div>
        </div>
        <LinkButton href={`${base}/practicals`} className="font-semibold">
          Book practical sessions · 4 left
        </LinkButton>
      </Card>
    </>
  );
}
