export type RecordType = "flag_ceremony" | "events";
export type MonthFilter = number | "all";
export type StampStatus = "present" | "absent";

export interface FlagRecord {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  status: "done" | "absent";
  fine: number;
}

export interface Stamp {
  id: string;
  label: string;
  time: string | null;
  status: StampStatus;
}

export interface EventDay {
  id: string;
  date: string;
  stamps: Stamp[];
}

export interface EventRecord {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  fine: number;
  days: EventDay[];
  startTime?: string | null;
  endTime?: string | null;
}
