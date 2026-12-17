import type { PracticalSlot, PracticalTopicSlots } from "./types";

/** At most this many Practicals per day (docs/requirements.md §3). */
export const MAX_PRACTICALS_PER_DAY = 3;

export type SlotState = "open" | "selected" | "full" | "day-limit";

export interface SlotView extends PracticalSlot {
  state: SlotState;
  note: string;
}

/** Count Practicals per day: the ones already booked plus the ones the student has picked. */
export function practicalsPerDay(
  topics: PracticalTopicSlots[],
  picks: Record<number, string>,
  alreadyBooked: Record<string, number>,
): Record<string, number> {
  const perDay = { ...alreadyBooked };
  for (const t of topics) {
    const slot = t.slots.find((s) => s.id === picks[t.topic]);
    if (slot) perDay[slot.day] = (perDay[slot.day] ?? 0) + 1;
  }
  return perDay;
}

/** Whether a slot can be picked, and the note shown under it. */
export function slotView(slot: PracticalSlot, selected: boolean, perDay: Record<string, number>): SlotView {
  if (selected) return { ...slot, state: "selected", note: `${slot.time} · selected` };
  if (slot.seatsLeft === 0) return { ...slot, state: "full", note: `${slot.time} · full` };
  if ((perDay[slot.day] ?? 0) >= MAX_PRACTICALS_PER_DAY)
    return { ...slot, state: "day-limit", note: `${slot.time} · ${MAX_PRACTICALS_PER_DAY} a day reached` };
  if (slot.seatsLeft <= 5) return { ...slot, state: "open", note: `${slot.time} · only ${slot.seatsLeft} left` };
  return { ...slot, state: "open", note: `${slot.time} · ${slot.seatsLeft} seats left` };
}
