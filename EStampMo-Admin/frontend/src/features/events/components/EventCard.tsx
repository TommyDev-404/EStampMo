
import {
  CalendarDays,
  Clock3,
  MapPin,
  Pencil,
  Trash2,
  Wallet,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";

import type { EventsDto } from "../types/eventsType";
import EventDialog from "./EventDialog";
import { ConfirmationDialog } from "@/components/shared/ConfirmationDialog";
import { useDeleteEvent } from "../hook/useEvent";
import { useState } from "react";
import { toast } from "sonner";

interface EventCardProps {
  event: EventsDto;
}

const formatDate = (value: string) => {
  const date = new Date(value);

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
};

const formatTime = (value: string | null) => {
  if (!value) return "Not set";

  const date = new Date(value);

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  });
};

const getDateTime = (date: string, time: string) => {
  const eventDate = new Date(date);
  const eventTime = new Date(time);

  return new Date(
    eventDate.getUTCFullYear(),
    eventDate.getUTCMonth(),
    eventDate.getUTCDate(),
    eventTime.getUTCHours(),
    eventTime.getUTCMinutes(),
  );
};

const getEventStatus = (event: EventsDto) => {
  const now = new Date();
  const start = getDateTime(event.start_date, event.start_time);
  const end = getDateTime(event.end_date, event.end_time);

  if (now > end) {
    return {
      label: "Completed",
      className:
        "border-stone-200 bg-stone-100 text-stone-600 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400",
    };
  }

  if (now >= start && now <= end) {
    return {
      label: "Ongoing",
      className:
        "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-400",
    };
  }

  return {
    label: "Upcoming",
    className:
      "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-900/50 dark:bg-violet-950/30 dark:text-violet-400",
  };
};

const formatCurrency = (value: number | string) =>
  Number(value).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

export default function EventCard({ event }: EventCardProps) {
  const { mutate: removeEvent, isPending } = useDeleteEvent();

  const [selectedEvent, setSelectedEvent] = useState<EventsDto | null>(null);

  const status = getEventStatus(event);

  const isSameDate = formatDate(event.start_date) === formatDate(event.end_date);

  const formattedDate = isSameDate
    ? formatDate(event.start_date)
    : `${formatDate(event.start_date)} – ${formatDate(event.end_date)}`;

  const stampSchedule = [
    { label: "Morning In", value: event.morning_in },
    { label: "Morning Out", value: event.morning_out },
    { label: "Afternoon In", value: event.afternoon_in },
    { label: "Afternoon Out", value: event.afternoon_out },
  ];

  const configuredStamps = stampSchedule.filter(
    (stamp) => stamp.value !== null,
  ).length;

  const handleRemove = (event: EventsDto) => {
    setSelectedEvent(event);
  };

  const confirmRemoveEvent = () => {
    if (!selectedEvent) return;
  
    removeEvent(selectedEvent.id, {
        onSuccess: () => {
          toast.success("Event removed successfully.");
          setSelectedEvent(null);
        },
        onError: (error: any) => {
          const errorMessage =
            error?.response?.data?.message ||
            "Failed to remove event.";
  
          toast.error(errorMessage);
        },
      },
    );
  };

  return (
    <Card className="group overflow-hidden border-stone-200 bg-white shadow-sm transition-all duration-200 hover:border-violet-200 hover:shadow-md dark:border-stone-800 dark:bg-stone-950 dark:hover:border-violet-900">
      <CardHeader className="space-y-4 pb-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className={`border px-2.5 py-0.5 text-[11px] font-medium ${status.className}`}
              >
                {status.label}
              </Badge>
            </div>

            <h3 className="truncate text-base font-semibold text-stone-900 dark:text-stone-100">
              {event.name}
            </h3>

            <div className="flex min-w-0 items-center gap-1.5 text-sm text-stone-500 dark:text-stone-400">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{event.location}</span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <EventDialog
              event={event}
              trigger={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Edit ${event.name}`}
                  className="h-8 w-8 text-stone-400 hover:bg-violet-50 hover:text-violet-600 dark:hover:bg-violet-950/40 dark:hover:text-violet-400"
                >
                  <Pencil className="h-4 w-4" />
                </Button>
              }
            />

            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleRemove(event)}
              aria-label={`Remove ${event.name}`}
              className="h-8 w-8 text-stone-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 dark:hover:text-red-400"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5 pt-0">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-stone-100 bg-stone-50/70 p-3 dark:border-stone-800 dark:bg-stone-900/50">
            <div className="mb-2 flex items-center gap-2 text-stone-400 dark:text-stone-500">
              <CalendarDays className="h-4 w-4" />
              <span className="text-[10px] font-semibold uppercase tracking-wider">
                Date
              </span>
            </div>
            <p className="text-sm font-semibold text-stone-800 dark:text-stone-100">
              {formattedDate}
            </p>
          </div>

          <div className="rounded-lg border border-stone-100 bg-stone-50/70 p-3 dark:border-stone-800 dark:bg-stone-900/50">
            <div className="mb-2 flex items-center gap-2 text-stone-400 dark:text-stone-500">
              <Clock3 className="h-4 w-4" />
              <span className="text-[10px] font-semibold uppercase tracking-wider">
                Event Time
              </span>
            </div>
            <p className="text-sm font-semibold text-stone-800 dark:text-stone-100">
              {formatTime(event.start_time)} – {formatTime(event.end_time)}
            </p>
          </div>

          <div className="rounded-lg border border-stone-100 bg-stone-50/70 p-3 dark:border-stone-800 dark:bg-stone-900/50">
            <div className="mb-2 flex items-center gap-2 text-stone-400 dark:text-stone-500">
              <Wallet className="h-4 w-4" />
              <span className="text-[10px] font-semibold uppercase tracking-wider">
                Fine
              </span>
            </div>
            <p className="text-sm font-semibold text-stone-800 dark:text-stone-100">
              ₱{formatCurrency(event.fine)}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h4 className="text-sm font-semibold text-stone-800 dark:text-stone-100">
                Stamp Schedule
              </h4>
              <p className="mt-0.5 text-xs text-stone-400 dark:text-stone-500">
                Configured attendance time slots
              </p>
            </div>

            <Badge
              variant="secondary"
              className="border-0 bg-stone-100 px-2.5 text-[11px] font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300"
            >
              {configuredStamps}/4 configured
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stampSchedule.map((stamp) => (
              <div
                key={stamp.label}
                className="rounded-lg border border-stone-100 px-3 py-3 dark:border-stone-800"
              >
                <p className="text-[11px] font-medium text-stone-400 dark:text-stone-500">
                  {stamp.label}
                </p>
                <p
                  className={`mt-1.5 text-sm font-semibold ${
                    stamp.value
                      ? "text-stone-700 dark:text-stone-200"
                      : "text-stone-400 dark:text-stone-600"
                  }`}
                >
                  {formatTime(stamp.value)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
      
      {selectedEvent && (
        <ConfirmationDialog
          open={!!selectedEvent}
          name={
            selectedEvent
              ? `${selectedEvent.name}`
              : ""
          }
          type="Assignments"
          onClose={() => {
            if (!isPending) {
              setSelectedEvent(null);
            }
          }}
          onConfirm={confirmRemoveEvent}
          isPending={isPending}
        />
      )}
    </Card>
  );
}
