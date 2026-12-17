"use client";

import { useState } from "react";
import { Chip, LinkButton, Pill, buttonClass, type Tone } from "@/components/ui";

type Tab = "all" | "enrolled" | "finished";

interface CatalogueCard {
  name: string;
  tag: string;
  tone: Tone;
  meta: string;
  action: { label: string; href: string; primary?: boolean };
}

const catalogue: CatalogueCard[] = [
  { name: "Trading Gemmology", tag: "Enrolled", tone: "info", meta: "6 days + 12 practicals · Online & physical", action: { label: "Open course", href: "/hub/classes/trading-gemmology" } },
  { name: "Geuda Heat Treatment", tag: "Open", tone: "neutral", meta: "6 days · Physical · Next batch [date]", action: { label: "View & register", href: "/hub/courses/geuda-heat-treatment", primary: true } },
  { name: "CAD Jewellery Designing", tag: "Payment checking", tone: "warn", meta: "12 days · Physical · Starts [date]", action: { label: "View status", href: "/hub/courses/cad-jewellery-designing" } },
  { name: "Master Gem Cutting", tag: "Finished", tone: "ok", meta: "6 days · Physical", action: { label: "Certificate", href: "#" } },
  { name: "Lapidary for Professionals", tag: "Open", tone: "neutral", meta: "Physical · Next batch [date]", action: { label: "View & register", href: "/hub/courses/lapidary-for-professionals", primary: true } },
  { name: "Advanced Trading Gemmology", tag: "Open", tone: "neutral", meta: "[Days] · [Mode] · Next batch [date]", action: { label: "View & register", href: "/hub/courses/advanced-trading-gemmology", primary: true } },
];

const tabs: Array<[Tab, string]> = [
  ["all", "All courses (6)"],
  ["enrolled", "Enrolled (2)"],
  ["finished", "Finished (1)"],
];

export function CourseTabs() {
  const [tab, setTab] = useState<Tab>("all");

  return (
    <>
      <div role="tablist" className="flex flex-wrap gap-2">
        {tabs.map(([id, label]) => (
          <Chip key={id} on={tab === id} size="lg" onClick={() => setTab(id)}>
            {label}
          </Chip>
        ))}
      </div>

      {tab === "all" && (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
          {catalogue.map((c) => (
            <article key={c.name} className="flex flex-col gap-2.5 rounded-[20px] bg-card p-[22px]">
              <div className="flex justify-between gap-2">
                <h2 className="m-0 text-[17px] font-bold">{c.name}</h2>
                <Pill tone={c.tone} className="self-start">{c.tag}</Pill>
              </div>
              <p className="m-0 text-[13px] text-muted">{c.meta}</p>
              <a
                href={c.action.href}
                className={buttonClass(c.action.primary ? "primary" : "secondary", "md", "mt-auto h-[42px] w-full font-semibold")}
              >
                {c.action.label}
              </a>
            </article>
          ))}
        </div>
      )}

      {tab === "enrolled" && (
        <div className="flex flex-col gap-3.5">
          <article className="flex flex-wrap items-center gap-4 rounded-[20px] bg-card p-[22px]">
            <div className="flex-[1_1_300px]">
              <h2 className="m-0 text-lg font-bold">Trading Gemmology</h2>
              <div className="mt-1 text-[13px] text-muted">Batch 38 · Physical · 13 of 18 sessions attended</div>
              <div className="mt-2.5 text-sm">
                Next class: <b>Tue 15 Dec · 9:00 AM</b> · Online
              </div>
            </div>
            <LinkButton href="/hub/classes/trading-gemmology" variant="dark" className="px-5 font-semibold">
              Open course
            </LinkButton>
          </article>
          <article className="flex flex-wrap items-center gap-4 rounded-[20px] bg-card p-[22px]">
            <div className="flex-[1_1_300px]">
              <h2 className="m-0 text-lg font-bold">CAD Jewellery Designing</h2>
              <div className="mt-1 text-[13px] text-muted">Batch [no] · Physical · Starts [date]</div>
              <div className="mt-2.5 text-sm text-warn">
                Payment received — the office is checking it. Class details unlock once you&apos;re enrolled.
              </div>
            </div>
            <Pill tone="warn" size="lg">Payment checking</Pill>
          </article>
        </div>
      )}

      {tab === "finished" && (
        <article className="flex flex-wrap items-center gap-4 rounded-[20px] bg-card p-[22px]">
          <div className="flex-[1_1_300px]">
            <h2 className="m-0 text-lg font-bold">Master Gem Cutting</h2>
            <div className="mt-1 text-[13px] text-muted">Batch [no] · Finished August 2026 · 6 of 6 days attended</div>
          </div>
          <a href="#" className={buttonClass("gold", "md", "px-5")}>
            Download certificate
          </a>
        </article>
      )}
    </>
  );
}
