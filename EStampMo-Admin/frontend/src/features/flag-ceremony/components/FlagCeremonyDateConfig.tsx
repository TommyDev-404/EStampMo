import { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Check,
  Save,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import {
  useCeremonyDates,
  useCreateCeremonyDates,
} from "../hook/useFlagCeremony";

import { toast } from "sonner";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getInitialDate() {
  const now = new Date();

  return new Date(now.getFullYear(), now.getMonth(), 1);
}

type CalendarProps = {
  academicPeriodId: number;
  initialDates: string[];
};

function FlagCeremonyCalendar({
  academicPeriodId,
  initialDates,
}: CalendarProps) {
  const { mutate: createCeremonyDates, isPending: creating } = useCreateCeremonyDates();

  const [currentMonth, setCurrentMonth] = useState(getInitialDate);
  const [selectedDates, setSelectedDates] = useState<Set<string>>(() => new Set(initialDates));
  const [savedDates, setSavedDates] = useState<Set<string>>(() => new Set(initialDates),);

  const monthLabel = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const getCeremonyStatus = (dateKey: string) => {
    const today = formatDate(new Date());
  
    if (dateKey < today) {
      return "Done";
    }
  
    return "To be done";
  };

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const startingDay = (firstDay.getDay() + 6) % 7;

    const days: (Date | null)[] = [];

    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }

    for (let day = 1; day <= lastDay.getDate(); day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  }, [currentMonth]);

  const hasChanges = useMemo(() => {
    if (selectedDates.size !== savedDates.size) return true;

    return [...selectedDates].some((date) => !savedDates.has(date));
  }, [selectedDates, savedDates]);

  const selectedCount = selectedDates.size;

  const changeMonth = (direction: number) => {
    setCurrentMonth((current) =>
      new Date(
        current.getFullYear(),
        current.getMonth() + direction,
        1,
      ),
    );
  };

  const toggleDate = (date: Date) => {
    const dateKey = formatDate(date);

    setSelectedDates((current) => {
      const next = new Set(current);

      if (next.has(dateKey)) {
        next.delete(dateKey);
      } else {
        next.add(dateKey);
      }

      return next;
    });
  };

  const handleSave = () => {
    if (selectedDates.size === 0) {
      toast.warning("No Dates Selected", {
        description: "Please select at least one ceremony date.",
        duration: 1800,
        position: "top-center",
      });
  
      return;
    }
  
    createCeremonyDates(
      {
        academic_period_id: academicPeriodId,
        ceremony_dates: [...selectedDates].sort(),
      },
      {
        onSuccess: (data) => {
          setSavedDates(new Set(selectedDates));
  
          const { created_count, deleted_count } = data;
  
          if (created_count > 0 && deleted_count > 0) {
            toast.success("Dates Updated Successfully", {
              description: `${created_count} date(s) added and ${deleted_count} date(s) removed.`,
              duration: 2500,
              position: "top-center",
            });
          } else if (created_count > 0) {
            toast.success("Dates Added Successfully", {
              description: `${created_count} ceremony date(s) added.`,
              duration: 1800,
              position: "top-center",
            });
          } else if (deleted_count > 0) {
            toast.success("Dates Removed Successfully", {
              description: `${deleted_count} ceremony date(s) removed.`,
              duration: 1800,
              position: "top-center",
            });
          } else {
            toast.info("No Changes Detected", {
              description: "Your ceremony schedule is already up to date.",
              duration: 1800,
              position: "top-center",
            });
          }
        },
        onError: (error) => {
          toast.error("Failed to Update Dates", {
            description: error.message,
            duration: 3000,
            position: "top-center",
          });
        },
      },
    );
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
          Configure Flag Ceremony Dates
        </h2>

        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
          Select the dates when flag ceremonies will be conducted
          for the current semester.
        </p>
      </div>

      <Card className="gap-0 border-stone-200 bg-white py-0 shadow-sm dark:border-stone-800 dark:bg-stone-950">
        <CardContent className="space-y-5 p-4 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-stone-700 dark:bg-stone-900 dark:text-stone-200">
                <CalendarDays className="size-5" />
              </div>

              <div>
                <h3 className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                  Ceremony Schedule
                </h3>

                <p className="text-[11px] text-stone-500 dark:text-stone-400">
                  Select and manage ceremony dates
                </p>
              </div>
            </div>

            {hasChanges && (
              <Badge
                variant="outline"
                className="w-fit border-amber-200 bg-amber-50 text-[11px] text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300"
              >
                Unsaved changes
              </Badge>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 border-b border-stone-100 pb-4 dark:border-stone-800">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-stone-900 dark:text-stone-100 sm:text-2xl">
                {monthLabel}
              </h2>

              <p className="mt-1 text-[11px] text-stone-500 dark:text-stone-400">
                Academic Year 2026–2027 · 1st Semester
              </p>
            </div>

            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-9"
                onClick={() => changeMonth(-1)}
                aria-label="Previous month"
              >
                <ChevronLeft className="size-4" />
              </Button>

              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-9"
                onClick={() => changeMonth(1)}
                aria-label="Next month"
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="py-2 text-center text-[11px] font-semibold text-stone-500 dark:text-stone-400"
              >
                {day}
              </div>
            ))}

            {calendarDays.map((date, index) => {
              if (!date) {
                return <div key={`empty-${index}`} />;
              }

              const dateKey = formatDate(date);
              const isSelected = selectedDates.has(dateKey);
              const isToday = dateKey === formatDate(new Date());

              return (
                <TooltipProvider key={dateKey} delayDuration={200}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        onClick={() => toggleDate(date)}
                        aria-pressed={isSelected}
                        aria-label={`${date.toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}${isSelected ? ", selected" : ""}`}
                        className={`group flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl border text-xs transition-colors sm:min-h-20 ${
                          isSelected
                            ? "border-[#DDD6FE] bg-[#EDE9FE] text-[#5B21B6] hover:bg-[#DDD6FE] dark:border-[#5B21B6] dark:bg-[#2E1065] dark:text-[#C4B5FD] dark:hover:bg-[#4C1D95]"
                            : "border-transparent text-stone-700 hover:border-stone-200 hover:bg-stone-50 dark:text-stone-300 dark:hover:border-stone-700 dark:hover:bg-stone-900"
                        } ${
                          isToday && !isSelected
                            ? "border-stone-300 bg-stone-50 font-bold dark:border-stone-700 dark:bg-stone-900"
                            : ""
                        }`}
                      >
                        <span className="text-xs font-semibold sm:text-sm">
                          {date.getDate()}
                        </span>

                        {isSelected ? (
                          <span className="flex size-4 items-center justify-center rounded-full bg-[#DDD6FE] dark:bg-[#4C1D95]">
                            <Check className="size-3 text-[#5B21B6] dark:text-[#EDE9FE]" />
                          </span>
                        ) : (
                          <span className="h-4" />
                        )}
                      </button>
                    </TooltipTrigger>

                   {savedDates.has(dateKey) && (
                      <TooltipContent side="top">
                        <div className="flex items-center gap-2">
                          {dateKey <= formatDate(new Date()) ? (
                            <>
                              <Check className="size-3 text-green-400" />
                              <span>Done</span>
                            </>
                          ) : (
                            <>
                              <CalendarDays className="size-3" />
                              <span>To be done</span>
                            </>
                          )}
                        </div>
                      </TooltipContent>
                    )}
                  </Tooltip>
                </TooltipProvider>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-stone-100 pt-4 dark:border-stone-800">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-green-500" />
              <span className="text-[11px] text-stone-500 dark:text-stone-400">
                Selected dates
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full border border-stone-400" />
              <span className="text-[11px] text-stone-500 dark:text-stone-400">
                Today
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-stone-100 pt-5 dark:border-stone-800 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                {selectedCount} {selectedCount === 1 ? "date" : "dates"} selected
              </p>

              <p className="mt-1 text-[11px] text-stone-500 dark:text-stone-400">
                {hasChanges
                  ? "You have unsaved changes."
                  : "All changes are saved."}
              </p>
            </div>

            <Button
              type="button"
              onClick={handleSave}
              disabled={!hasChanges || creating}
              className="h-9 gap-2 text-xs"
            >
              <Save className="size-4" />
              {creating ? "Saving..." : "Save Dates"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function FlagCeremonyDateConfig() {
  const academicPeriodId = 1;

  const { data: ceremonyDates = [], isLoading, isError } = useCeremonyDates(academicPeriodId);

  console.log("Ceremony Dates: ", ceremonyDates);
  if (isLoading) {
    return (
      <p className="text-xs text-stone-500">
        Loading ceremony dates...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="text-xs text-red-500">
        Failed to load ceremony dates.
      </p>
    );
  }

  return (
    <FlagCeremonyCalendar
      key={academicPeriodId}
      academicPeriodId={academicPeriodId}
      initialDates={ceremonyDates}
    />
  );
}