export type EventStatus = "all" | "upcoming" | "current" | "completed";

export type GetEventsQuery = {
  status?: EventStatus;
  search?: string;
};

export type CreateEventDto = {
  academic_period_id: number;
  name: string;
  location: string;
  start_date: string;
  end_date: string;
  start_time: string;
  end_time: string;
  fine: number;
  morning_in: string | null;
  morning_out: string | null;
  afternoon_in: string | null;
  afternoon_out: string | null;
}

export type CreateEventFormValues = Omit<
  CreateEventDto,
  "morning_in" | "morning_out" | "afternoon_in" | "afternoon_out"
> & {
  morning_in: string;
  morning_out: string;
  afternoon_in: string;
  afternoon_out: string;
};

export interface EventsDto extends CreateEventDto {
  id: number;
}