
import {
  CalendarDays,
  Clock3,
  MapPin,
  Plus,
  Wallet,
  X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { theme } from "@/utils/theme";

import {
  useCreateEvent,
  useUpdateEvent,
} from "../hook/useEvent";
import type {
  CreateEventDto,
  CreateEventFormValues,
  EventsDto,
} from "../types/eventsType";

interface EventDialogProps {
  event?: EventsDto;
  trigger?: ReactNode;
}

const FORM_ID = "event-form";
const FINE_PER_STAMP = 20;

const defaultValues: CreateEventFormValues = {
  academic_period_id: 1,
  name: "",
  location: "",
  start_date: "",
  end_date: "",
  start_time: "",
  end_time: "",
  fine: 0,
  morning_in: "",
  morning_out: "",
  afternoon_in: "",
  afternoon_out: "",
};

const toDateInput = (value: string) => {
  return value ? value.slice(0, 10) : "";
};

const toTimeInput = (value: string | null) => {
  return value ? value.slice(11, 16) : "";
};

const getEventDayCount = (startDate: string, endDate: string) => {
  if (!startDate || !endDate) return 0;

  const start = Date.parse(`${startDate.slice(0, 10)}T00:00:00.000Z`);
  const end = Date.parse(`${endDate.slice(0, 10)}T00:00:00.000Z`);

  if (Number.isNaN(start) || Number.isNaN(end) || end < start) {
    return 0;
  }

  return Math.floor((end - start) / 86400000) + 1;
};

const formatCurrency = (value: number) =>
  value.toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const SectionHeader = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <div className="space-y-1">
    <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
      {title}
    </h3>
    <p className="text-xs text-stone-500 dark:text-stone-400">
      {description}
    </p>
  </div>
);

const Field = ({
  label,
  htmlFor,
  children,
  error,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
  error?: string;
}) => (
  <div className="min-w-0 space-y-2">
    <Label
      htmlFor={htmlFor}
      className="text-xs font-medium text-stone-600 dark:text-stone-300"
    >
      {label}
    </Label>
    {children}
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
);

export default function EventDialog({
  event,
  trigger,
}: EventDialogProps) {
  const [open, setOpen] = useState(false);

  const isEditing = !!event;

  const { mutate: createEvent, isPending: isCreating } = useCreateEvent();
  const { mutate: updateEvent, isPending: isUpdating } = useUpdateEvent();

  const isPending = isCreating || isUpdating;

  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, dirtyFields },
  } = useForm<CreateEventFormValues>({
    defaultValues,
  });

  const [
    startDate,
    endDate,
    startTime,
    endTime,
    morningIn,
    morningOut,
    afternoonIn,
    afternoonOut,
  ] = useWatch({
    control,
    name: [
      "start_date",
      "end_date",
      "start_time",
      "end_time",
      "morning_in",
      "morning_out",
      "afternoon_in",
      "afternoon_out",
    ],
  });

  const totalDays = getEventDayCount(startDate, endDate);

  const configuredStamps = [
    morningIn,
    morningOut,
    afternoonIn,
    afternoonOut,
  ].filter(Boolean).length;

  const hasMorningSession = !!startTime && !!endTime && startTime < "12:00" && endTime > "06:00";
  const hasAfternoonSession = !!startTime && !!endTime && startTime < "20:00" && endTime > "13:00";
  
  const calculatedFine = totalDays * configuredStamps * FINE_PER_STAMP;

  useEffect(() => {
    if (open && event) {
      reset({
        academic_period_id: 1,
        name: event.name,
        location: event.location,
        start_date: toDateInput(event.start_date),
        end_date: toDateInput(event.end_date),
        start_time: toTimeInput(event.start_time),
        end_time: toTimeInput(event.end_time),
        fine: Number(event.fine),
        morning_in: toTimeInput(event.morning_in),
        morning_out: toTimeInput(event.morning_out),
        afternoon_in: toTimeInput(event.afternoon_in),
        afternoon_out: toTimeInput(event.afternoon_out),
      });
    }

    if (!open) {
      reset(defaultValues);
    }
  }, [open, event, reset]);

  useEffect(() => {
    if (!startTime || !endTime) return;
  
    if (!hasMorningSession) {
      setValue("morning_in", "", { shouldDirty: true });
      setValue("morning_out", "", { shouldDirty: true });
    }
  
    if (!hasAfternoonSession) {
      setValue("afternoon_in", "", { shouldDirty: true });
      setValue("afternoon_out", "", { shouldDirty: true });
    }
  }, [
    startTime,
    endTime,
    hasMorningSession,
    hasAfternoonSession,
    setValue,
  ]);

  const onSubmit = (data: CreateEventFormValues) => {
    const mutationOptions = {
      onSuccess: () => {
        toast.success(
          isEditing
            ? "Event updated successfully"
            : "Event created successfully",
        );

        setOpen(false);
        reset(defaultValues);
      },
      onError: (error: any) => {
        toast.error(
          error.response?.data?.message ||
            `Failed to ${isEditing ? "update" : "create"} event`,
        );
      },
    };

    if (event) {
      const payload: Partial<CreateEventDto> = {};

      if (dirtyFields.name) payload.name = data.name;
      if (dirtyFields.location) payload.location = data.location;
      if (dirtyFields.start_date) payload.start_date = data.start_date;
      if (dirtyFields.end_date) payload.end_date = data.end_date;
      if (dirtyFields.start_time) payload.start_time = data.start_time;
      if (dirtyFields.end_time) payload.end_time = data.end_time;

      if (dirtyFields.morning_in) {
        payload.morning_in = data.morning_in || null;
      }

      if (dirtyFields.morning_out) {
        payload.morning_out = data.morning_out || null;
      }

      if (dirtyFields.afternoon_in) {
        payload.afternoon_in = data.afternoon_in || null;
      }

      if (dirtyFields.afternoon_out) {
        payload.afternoon_out = data.afternoon_out || null;
      }

      if (Object.keys(payload).length === 0) {
        toast.info("No changes detected");
        return;
      }

      payload.fine = calculatedFine;

      updateEvent(
        {
          id: event.id,
          payload,
        },
        mutationOptions,
      );
    } else {
      const payload: CreateEventDto = {
        ...data,
        fine: calculatedFine,
        morning_in: data.morning_in || null,
        morning_out: data.morning_out || null,
        afternoon_in: data.afternoon_in || null,
        afternoon_out: data.afternoon_out || null,
      };

      createEvent(payload, mutationOptions);
    }
  };

  const clearStampTime = (
    field:
      | "morning_in"
      | "morning_out"
      | "afternoon_in"
      | "afternoon_out",
  ) => {
    setValue(field, "", {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const stampFields = [
    {
      id: "morning-in",
      label: "Morning In",
      field: "morning_in" as const,
      value: morningIn,
      min: "06:00",
      max: "09:00",
      disabled: !hasMorningSession,
    },
    {
      id: "morning-out",
      label: "Morning Out",
      field: "morning_out" as const,
      value: morningOut,
      min: "11:00",
      max: "12:00",
      disabled: !hasMorningSession,
    },
    {
      id: "afternoon-in",
      label: "Afternoon In",
      field: "afternoon_in" as const,
      value: afternoonIn,
      min: "13:00",
      max: "14:00",
      disabled: !hasAfternoonSession,
    },
    {
      id: "afternoon-out",
      label: "Afternoon Out",
      field: "afternoon_out" as const,
      value: afternoonOut,
      min: "16:00",
      max: "20:00",
      disabled: !hasAfternoonSession,
    },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button
            className={`h-10 gap-2 rounded-lg px-4 text-sm font-semibold text-white shadow-sm ${theme.gradient}`}
          >
            <Plus className="h-4 w-4" />
            Create Event
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="flex max-h-[90dvh] w-[95vw] !max-w-[700px] flex-col gap-0 overflow-hidden border-stone-200 bg-white p-0 dark:border-stone-800 dark:bg-stone-950">
        <DialogHeader className="shrink-0 border-b border-stone-100 bg-white px-6 py-5 text-left dark:border-stone-800 dark:bg-stone-950">
          <DialogTitle className="text-lg font-semibold text-stone-900 dark:text-stone-100">
            {isEditing ? "Edit Event" : "Create Event"}
          </DialogTitle>
          <DialogDescription className="text-sm text-stone-500 dark:text-stone-400">
            {isEditing
              ? "Update event details and attendance schedule."
              : "Set up an event and its required attendance schedule."}
          </DialogDescription>
        </DialogHeader>

        <form
          id={FORM_ID}
          onSubmit={handleSubmit(onSubmit)}
          className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-6 py-5"
        >
          <section className="space-y-4 rounded-xl border border-stone-200 p-4 dark:border-stone-800">
            <SectionHeader
              title="Event Information"
              description="Provide the basic details of your event."
            />

            <div className="space-y-4">
              <Field
                label="Event Name"
                htmlFor="event-name"
                error={errors.name?.message}
              >
                <Input
                  id="event-name"
                  {...register("name", {
                    required: "Event name is required",
                  })}
                  placeholder="e.g. Christmas Light Opening"
                  className="h-10"
                />
              </Field>

              <Field
                label="Location"
                htmlFor="event-location"
                error={errors.location?.message}
              >
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                  <Input
                    id="event-location"
                    {...register("location", {
                      required: "Location is required",
                    })}
                    placeholder="e.g. University Grounds"
                    className="h-10 pl-9"
                  />
                </div>
              </Field>
            </div>
          </section>

          <section className="space-y-4 rounded-xl border border-stone-200 p-4 dark:border-stone-800">
            <SectionHeader
              title="Event Schedule"
              description="Set the event duration and operating hours."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Start Date"
                htmlFor="start-date"
                error={errors.start_date?.message}
              >
                <div className="relative">
                  <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                  <Input
                    id="start-date"
                    type="date"
                    {...register("start_date", {
                      required: "Start date is required",
                      validate: (value) =>
                        !endDate ||
                        value <= endDate ||
                        "Start date cannot be after end date",
                    })}
                    className="h-10 pl-9"
                  />
                </div>
              </Field>

              <Field
                label="End Date"
                htmlFor="end-date"
                error={errors.end_date?.message}
              >
                <div className="relative">
                  <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                  <Input
                    id="end-date"
                    type="date"
                    min={startDate || undefined}
                    {...register("end_date", {
                      required: "End date is required",
                      validate: (value) =>
                        !startDate ||
                        value >= startDate ||
                        "End date cannot be before start date",
                    })}
                    className="h-10 pl-9"
                  />
                </div>
              </Field>

              <Field
                label="Start Time"
                htmlFor="start-time"
                error={errors.start_time?.message}
              >
                <div className="relative">
                  <Clock3 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                  <Input
                    id="start-time"
                    type="time"
                    min="07:00"
                    max="13:00"
                    {...register("start_time", {
                      required: "Start time is required",
                    })}
                    className="h-10 pl-9"
                  />
                </div>
              </Field>

              <Field
                label="End Time"
                htmlFor="end-time"
                error={errors.end_time?.message}
              >
                <div className="relative">
                  <Clock3 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                  <Input
                    id="end-time"
                    type="time"
                    min="11:00"
                    max="20:00"
                    {...register("end_time", {
                      required: "End time is required",
                    })}
                    className="h-10 pl-9"
                  />
                </div>
              </Field>
            </div>

            {totalDays > 0 && (
              <div className="flex items-center gap-2 border-t border-stone-100 pt-3 text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400">
                <CalendarDays className="h-3.5 w-3.5" />
                Event duration: {totalDays} {totalDays === 1 ? "day" : "days"}
              </div>
            )}
          </section>

          <section className="space-y-4 rounded-xl border border-stone-200 p-4 dark:border-stone-800">
            <SectionHeader
              title="Stamp Schedule"
              description="Configure the required attendance times. Leave unused slots empty."
            />

            <div className="space-y-4">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">
                  Morning Session
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  {stampFields.slice(0, 2).map((item) => (
                    <Field
                      key={item.id}
                      label={item.label}
                      htmlFor={item.id}
                    >
                      <div className="relative">
                        <Input
                          id={item.id}
                          type="time"
                          min={item.min}
                          max={item.max}
                          disabled={item.disabled}
                          {...register(item.field)}
                          className="h-10 pr-9 disabled:cursor-not-allowed disabled:opacity-40"
                        />
                       
                        {item.value && !item.disabled && (
                          <button
                            type="button"
                            onClick={() => clearStampTime(item.field)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 transition-colors hover:text-red-500"
                            aria-label={`Clear ${item.label}`}
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>

                      {!hasMorningSession && (
                        <p className="text-xs text-stone-400">
                          Morning attendance is unavailable based on the selected event hours.
                        </p>
                      )}
                    </Field>
                  ))}
                </div>
              </div>

              <div className="border-t border-stone-100 pt-4 dark:border-stone-800">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">
                    Afternoon Session
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {stampFields.slice(2, 4).map((item) => (
                      <Field
                        key={item.id}
                        label={item.label}
                        htmlFor={item.id}
                      >
                        <div className="relative">
                          <Input
                            id={item.id}
                            type="time"
                            min={item.min}
                            max={item.max}
                            disabled={item.disabled}
                            {...register(item.field)}
                            className="h-10 pr-9 disabled:cursor-not-allowed disabled:opacity-40"
                          />

                         {item.value && !item.disabled && (
                            <button
                              type="button"
                              onClick={() => clearStampTime(item.field)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 transition-colors hover:text-red-500"
                              aria-label={`Clear ${item.label}`}
                            >
                              <X className="h-4 w-4" />
                            </button>
                          )}
                        </div>

                        {!hasAfternoonSession && (
                          <p className="text-xs text-stone-400">
                            Afternoon attendance is unavailable based on the selected event hours.
                          </p>
                        )}
                      </Field>
                      
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-stone-100 pt-3 text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400">
              <span>Configured attendance slots</span>
              <span className="font-semibold tabular-nums text-stone-700 dark:text-stone-200">
                {configuredStamps} / 4
              </span>
            </div>
          </section>

          <section className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-900/40">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300">
                  <Wallet className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                    Maximum Fine
                  </h3>
                  <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                    Based on all configured missed stamps.
                  </p>
                </div>
              </div>

              <p className="text-lg font-bold tabular-nums text-stone-900 dark:text-stone-100">
                ₱{formatCurrency(calculatedFine)}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-stone-200 pt-3 text-center dark:border-stone-800">
              <div>
                <p className="text-sm font-semibold tabular-nums text-stone-800 dark:text-stone-200">
                  {totalDays}
                </p>
                <p className="mt-1 text-[11px] text-stone-500">Days</p>
              </div>
              <div>
                <p className="text-sm font-semibold tabular-nums text-stone-800 dark:text-stone-200">
                  {configuredStamps}
                </p>
                <p className="mt-1 text-[11px] text-stone-500">Stamps / day</p>
              </div>
              <div>
                <p className="text-sm font-semibold tabular-nums text-stone-800 dark:text-stone-200">
                  ₱{FINE_PER_STAMP}
                </p>
                <p className="mt-1 text-[11px] text-stone-500">Per stamp</p>
              </div>
            </div>
          </section>
        </form>

        <DialogFooter className="shrink-0 flex-row justify-end gap-2 border-t border-stone-100 bg-white px-6 py-6 dark:border-stone-800 dark:bg-stone-950">
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={isPending}
            className="h-10"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            form={FORM_ID}
            disabled={isPending}
            className={`h-10 gap-2 font-semibold text-white ${theme.gradient}`}
          >
            {isPending ? (
              isEditing ? "Updating..." : "Creating..."
            ) : (
              <>
                <Plus className="h-4 w-4" />
                {isEditing ? "Save Changes" : "Create Event"}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
