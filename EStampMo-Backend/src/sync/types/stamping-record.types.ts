export type SyncStampingRecord = {
  student_id: string;
  stamp_date: string;
  morning_in: string | null;
  morning_out: string | null;
  afternoon_in: string | null;
  afternoon_out: string | null;
} & (
  | {
      stamping_type: "EVENT";
      event_id: number;
      ceremony_date_id?: null;
    }
  | {
      stamping_type: "FLAG_CEREMONY";
      event_id?: null;
      ceremony_date_id: number;
    }
);