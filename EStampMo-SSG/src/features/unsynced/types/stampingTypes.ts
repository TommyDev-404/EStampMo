
export type StampStatus = "synced" | "pending" | "not_stamped";

export type StampSyncStatus = "PENDING" | "SYNCED";

export type StampColumn =
  | "morning_in"
  | "morning_out"
  | "afternoon_in"
  | "afternoon_out";

export type StampSyncStatusColumn = `${StampColumn}_sync_status`;

export interface StampSession {
  label: string;
  time: string | null;
  status: StampStatus;
}

export type UnsyncedRecord = {
  id: string;
  type: "event" | "flag_ceremony";
  studentId: string;
  studentName: string;
  course: string;
  year: number | null;
  department: string;
  section: string;
  eventName: string;
  timestamp: string;
  sessions: {
    label: string;
    time: string | null;
    status: StampStatus;
  }[];
};

export interface UnsyncedRecordItemProps {
  record: UnsyncedRecord;
  index: number;
}
