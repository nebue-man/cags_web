"use client";

import { useState } from "react";
import { Button, Card, Field, LinkButton, Pill, Select, TextInput, cx } from "@/components/ui";

interface Kind {
  label: string;
  heading: string;
  fieldA: [string, string];
  fieldB: [string, string];
  drop: string;
}

const kinds = {
  rec: { label: "Recording", heading: "Upload a recording", fieldA: ["Title", "Online class — 15 Dec"], fieldB: ["Remove after", "7 days"], drop: "Drop the video file here or paste a video link" },
  asg: { label: "Assignment", heading: "Open an assignment", fieldA: ["Title", "Assignment 3 — Market pricing case"], fieldB: ["Open – close", "21 Dec – 28 Dec"], drop: "Attach the brief (optional)" },
  slot: { label: "Practical slots", heading: "Add practical time slots", fieldA: ["Topic & date", "Topic 10 · Mon 21 Dec 9:00"], fieldB: ["Seats", "70"], drop: "Add another slot" },
  marks: { label: "Marks", heading: "Enter marks", fieldA: ["Assessment", "Assignment 1"], fieldB: ["Students marked", "61 / 64"], drop: "Upload the marks sheet (Excel) or enter them in the table" },
  att: { label: "Attendance change", heading: "Change attendance by hand", fieldA: ["Student ID", "CAGS-1877"], fieldB: ["Change", "Absent → Present"], drop: "Attach proof (optional), e.g. signed register" },
} satisfies Record<string, Kind>;

type KindId = keyof typeof kinds;

export function SubmitForApproval() {
  const [tab, setTab] = useState<KindId>("rec");
  const [sent, setSent] = useState(false);
  const k: Kind = kinds[tab];

  return (
    <>
      <div role="tablist" aria-label="Request type" className="flex flex-wrap gap-2">
        {(Object.keys(kinds) as KindId[]).map((id) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => {
              setTab(id);
              setSent(false);
            }}
            className={cx(
              "h-10 cursor-pointer rounded-full px-4 text-sm font-semibold",
              tab === id ? "border-none bg-navy text-white" : "border border-line bg-card text-navy",
            )}
          >
            {kinds[id].label}
          </button>
        ))}
      </div>

      {!sent ? (
        <Card role="tabpanel" className="flex flex-col gap-3.5 p-[22px]">
          <h2 className="m-0 text-[17px] font-bold">{k.heading}</h2>
          {/* key resets the uncontrolled inputs when the tab changes */}
          <form key={tab} className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] items-end gap-3">
            <Field label="Course">
              <Select options={["Trading Gemmology"]} />
            </Field>
            <Field label="Batch">
              <Select options={["Batch 38"]} />
            </Field>
            <Field label={k.fieldA[0]}>
              <TextInput defaultValue={k.fieldA[1]} />
            </Field>
            <Field label={k.fieldB[0]}>
              <TextInput defaultValue={k.fieldB[1]} />
            </Field>
          </form>
          <div className="rounded-[14px] border-[1.5px] border-dashed border-radio p-4 text-center text-sm text-ink-2">{k.drop}</div>
          <Field label="Note for the admin">
            <TextInput placeholder="Why is this change needed?" />
          </Field>
          <div className="flex flex-wrap items-center gap-3">
            <Button className="h-[46px] px-[22px]" onClick={() => setSent(true)}>
              Send for admin approval
            </Button>
            <span className="text-[13px] text-muted">Students won&apos;t see it until it&apos;s approved.</span>
          </div>
        </Card>
      ) : (
        <Card role="tabpanel" className="flex flex-col items-start gap-3 p-7">
          <Pill tone="warn">Waiting for admin approval</Pill>
          <h2 className="m-0 font-serif text-[32px] font-normal">Sent to the admin</h2>
          <p className="m-0 text-sm leading-relaxed text-ink-2">
            Your {k.label.toLowerCase()} is in the approval queue. You&apos;ll get a notification when it&apos;s approved or
            rejected.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <LinkButton href="/staff/requests" variant="dark">
              View my requests
            </LinkButton>
            <Button variant="secondary" className="font-semibold" onClick={() => setSent(false)}>
              Submit another
            </Button>
          </div>
        </Card>
      )}
    </>
  );
}
