"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, Chip, cx } from "@/components/ui";
import type { NotificationKind, NotificationTopic } from "@/lib/domain/types";
import { notifications } from "@/lib/sample-data/hub";

type Tab = "all" | "unread" | NotificationTopic;

const tabs: Array<[Tab, string]> = [
  ["all", "All"],
  ["unread", "Unread"],
  ["class", "Classes"],
  ["asg", "Assignments"],
  ["results", "Results"],
  ["pay", "Payments"],
];

const tone: Record<NotificationKind, { className: string; glyph: string }> = {
  good: { className: "bg-ok-bg text-ok", glyph: "✓" },
  bad: { className: "bg-bad-bg text-bad", glyph: "!" },
  info: { className: "bg-info-bg text-info", glyph: "i" },
  warn: { className: "bg-warn-bg text-warn", glyph: "!" },
};

export function NotificationList() {
  const [tab, setTab] = useState<Tab>("all");
  const [allRead, setAllRead] = useState(false);

  const items = notifications.filter((n) =>
    tab === "all" ? true : tab === "unread" ? n.unread && !allRead : n.topic === tab,
  );

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="m-0 font-serif text-[44px] font-normal leading-none">Notifications</h1>
          <p className="mt-1.5 mb-0 text-[15px] text-muted">
            Submissions, class reminders, bookings, results and payments. Important ones also arrive by SMS.
          </p>
        </div>
        <Button variant="secondary" className="font-semibold" onClick={() => setAllRead(true)}>
          Mark all as read
        </Button>
      </div>

      <div role="tablist" className="flex flex-wrap gap-2">
        {tabs.map(([id, label]) => (
          <Chip key={id} on={tab === id} size="md" onClick={() => setTab(id)}>
            {label}
          </Chip>
        ))}
      </div>

      <section className="rounded-card bg-card py-2">
        {items.map((n) => {
          const unread = n.unread && !allRead;
          const t = tone[n.kind];
          return (
            <div
              key={n.title}
              className={cx("flex items-start gap-3.5 border-b border-line-soft px-[22px] py-4 last:border-b-0", unread && "bg-subtle")}
            >
              <span className={cx("flex size-9 shrink-0 items-center justify-center rounded-full text-[15px] font-bold", t.className)}>
                {t.glyph}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
                <div className="flex justify-between gap-2.5">
                  <span className="text-[15px] font-bold">{n.title}</span>
                  <span className="text-xs whitespace-nowrap text-muted">{n.when}</span>
                </div>
                <span className="text-sm leading-normal text-ink-2">{n.body}</span>
                {n.action && (
                  <Link href={n.action.href} className="mt-1 self-start text-[13px] font-bold">
                    {n.action.label}
                  </Link>
                )}
              </div>
              {unread && <span aria-label="Unread" className="mt-1.5 size-2.5 shrink-0 rounded-full bg-primary" />}
            </div>
          );
        })}
      </section>

      <div className="text-[13px] text-muted">
        Choose which notifications also come by SMS or email in <Link href="/hub/account#alerts">Notification settings</Link>{" "}
        (profile picture, top right).
      </div>
    </>
  );
}
