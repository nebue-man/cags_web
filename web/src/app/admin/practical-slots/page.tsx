import type { Metadata } from "next";
import { CourseBatchPicker } from "@/components/course-batch-picker";
import { Button, Card, Field, Pill, Select, TextInput, type Tone } from "@/components/ui";

export const metadata: Metadata = { title: "Practical time slots" };

const slots = [
  { topic: 9, date: "Mon 14", time: "11:30 AM – 1:30 PM", booked: 65, seats: 70 },
  { topic: 9, date: "Tue 15", time: "9:00 – 11:00 AM", booked: 12, seats: 30 },
  { topic: 9, date: "Thu 17", time: "2:00 – 4:00 PM", booked: 50, seats: 50 },
  { topic: 10, date: "Mon 14", time: "2:00 – 4:00 PM", booked: 48, seats: 70 },
  { topic: 10, date: "Wed 16", time: "9:00 – 11:00 AM", booked: 10, seats: 40 },
];

function slotStatus(booked: number, seats: number): [string, Tone] {
  if (booked >= seats) return ["Full", "neutral"];
  if (seats - booked <= 5) return ["Almost full", "warn"];
  return ["Open", "info"];
}

const behind = [
  { id: "CAGS-2311", name: "Dinuka R.", done: 2 },
  { id: "CAGS-1877", name: "Hiruni G.", done: 3 },
  { id: "CAGS-2205", name: "Malith S.", done: 4 },
];

export default function PracticalSlotsPage() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="m-0 font-serif text-[40px] font-normal leading-none">Practical time slots</h1>
          <div className="mt-1 text-sm text-muted">
            Open 2–3 slots per topic with a seat limit. They appear on every enrolled student&apos;s course timeline.
          </div>
        </div>
        <CourseBatchPicker courses={["Trading Gemmology"]} batches={["Batch 38 · 64 students"]} />
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5">
        <div className="rounded-panel bg-card px-[18px] py-4">
          <div className="text-[13px] text-muted">Batch end date</div>
          <div className="mt-1 text-xl font-bold">31 Jan 2027</div>
        </div>
        <Tile label="Finished all 12" value={18} className="text-ok" />
        <Tile label="In progress" value={39} className="text-primary" />
        <Tile label="Behind schedule" value={7} className="text-[#8A1C1C]" />
      </div>

      <Card className="flex flex-col gap-3.5 p-5">
        <h2 className="m-0 text-[17px] font-bold">Add a slot</h2>
        <form className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] items-end gap-3">
          <Field label="Topic">
            <Select options={["Topic 9", "Topic 10"]} />
          </Field>
          <Field label="Date">
            <TextInput type="text" defaultValue="Mon 21 Dec" />
          </Field>
          <Field label="Time (2 h)">
            <Select options={["9:00 – 11:00 AM", "11:30 AM – 1:30 PM", "2:00 – 4:00 PM"]} />
          </Field>
          <Field label="Room">
            <Select options={["Lab 1", "Lab 2"]} />
          </Field>
          <Field label="Seats">
            <TextInput type="number" defaultValue={70} min={1} />
          </Field>
          <Button>Add to timeline</Button>
        </form>
      </Card>

      <div className="flex flex-wrap items-start gap-5">
        <Card className="min-w-0 flex-[3_1_460px] overflow-x-auto">
          <h2 className="m-0 px-5 pt-5 pb-1.5 text-[17px] font-bold">Slots on the timeline</h2>
          <table className="data-table min-w-[560px]">
            <thead>
              <tr>
                <th scope="col" className="w-[14%]">Topic</th>
                <th scope="col" className="w-[18%]">Date</th>
                <th scope="col" className="w-[26%]">Time</th>
                <th scope="col" className="w-[20%]">Booked / seats</th>
                <th scope="col" className="w-[22%]">Status</th>
              </tr>
            </thead>
            <tbody>
              {slots.map((s) => {
                const [label, tone] = slotStatus(s.booked, s.seats);
                return (
                  <tr key={`${s.topic}-${s.date}`}>
                    <th scope="row" className="font-bold">Topic {s.topic}</th>
                    <td>{s.date}</td>
                    <td>{s.time}</td>
                    <td>
                      {s.booked} / {s.seats}
                    </td>
                    <td>
                      <Pill tone={tone}>{label}</Pill>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>

        <Card className="flex flex-[2_1_300px] flex-col gap-3 p-5">
          <h2 className="m-0 text-[17px] font-bold">Behind schedule</h2>
          <div className="text-[13px] text-muted">Under 6 of 12 practicals with less than 7 weeks left.</div>
          {behind.map((b) => (
            <div key={b.id} className="flex justify-between text-sm">
              <span>
                <b>{b.id}</b> · {b.name}
              </span>
              <span className="font-semibold text-[#8A1C1C]">{b.done} / 12</span>
            </div>
          ))}
          <Button variant="secondary" className="font-semibold">
            Send reminder SMS to all 7
          </Button>
          <div className="border-t border-line-soft pt-2.5 text-xs text-muted">
            When a student completes all 12, they and the office get a completion message automatically.
          </div>
        </Card>
      </div>
    </>
  );
}

function Tile({ label, value, className }: { label: string; value: number; className: string }) {
  return (
    <div className="rounded-panel bg-card px-[18px] py-4">
      <div className="text-[13px] text-muted">{label}</div>
      <div className={`text-[26px] font-bold ${className}`}>{value}</div>
    </div>
  );
}
