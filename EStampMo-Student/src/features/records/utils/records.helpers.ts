import type { EventRecord } from "../types/records.types";

export const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function getDate(date: string) {
  return new Date(`${date}T12:00:00`);
}

export function formatDate(date: string) {
  return getDate(date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export function formatShortDate(date: string) {
  return getDate(date).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function formatWeekday(date: string) {
  return getDate(date).toLocaleDateString("en-US", { weekday: "long" });
}

export function getEventStats(event: EventRecord) {
  const stamps = event.days.flatMap((day) => day.stamps);
  const attended = stamps.filter((stamp) => stamp.status === "present").length;
  const total = stamps.length;
  const times = stamps.filter((stamp) => stamp.time).map((stamp) => stamp.time as string);

  return {
    attended,
    total,
    percentage: total ? Math.round((attended / total) * 100) : 0,
    firstTime: times[0] ?? "—",
    lastTime: times[times.length - 1] ?? "—",
    status: attended === 0 ? "Absent" : attended === total ? "Completed" : "Partial",
  };
}
