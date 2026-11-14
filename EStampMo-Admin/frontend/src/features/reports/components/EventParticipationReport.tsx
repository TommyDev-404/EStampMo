import { ChevronDown, ChevronUp, CalendarDays } from "lucide-react";
import { useState } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const events = [
  {
    name: "Intramurals",
    date: "September 12, 2026",
    participants: 1824,
    total: 2000,
    percentage: 91.2,
    departments: [
      {
        name: "BS Information Technology",
        participants: 470,
        total: 500,
        percentage: 94,
      },
      {
        name: "BS Computer Science",
        participants: 459,
        total: 500,
        percentage: 91.8,
      },
      {
        name: "BS Education",
        participants: 438,
        total: 500,
        percentage: 87.6,
      },
      {
        name: "BS Business Administration",
        participants: 421,
        total: 500,
        percentage: 84.2,
      },
      {
        name: "BS Accountancy",
        participants: 409,
        total: 500,
        percentage: 81.8,
      },
    ],
  },
  {
    name: "IT Week",
    date: "September 5, 2026",
    participants: 1642,
    total: 1920,
    percentage: 85.5,
    departments: [
      {
        name: "BS Information Technology",
        participants: 446,
        total: 500,
        percentage: 89.2,
      },
      {
        name: "BS Computer Science",
        participants: 432,
        total: 500,
        percentage: 86.4,
      },
      {
        name: "BS Education",
        participants: 395,
        total: 500,
        percentage: 79,
      },
      {
        name: "BS Business Administration",
        participants: 383,
        total: 500,
        percentage: 76.6,
      },
      {
        name: "BS Accountancy",
        participants: 367,
        total: 500,
        percentage: 73.4,
      },
    ],
  },
  {
    name: "Sports Festival",
    date: "August 28, 2026",
    participants: 1510,
    total: 1850,
    percentage: 81.6,
    departments: [
      {
        name: "BS Information Technology",
        participants: 412,
        total: 500,
        percentage: 82.4,
      },
      {
        name: "BS Computer Science",
        participants: 398,
        total: 500,
        percentage: 79.6,
      },
      {
        name: "BS Education",
        participants: 363,
        total: 500,
        percentage: 72.6,
      },
      {
        name: "BS Business Administration",
        participants: 351,
        total: 500,
        percentage: 70.2,
      },
      {
        name: "BS Accountancy",
        participants: 339,
        total: 500,
        percentage: 67.8,
      },
    ],
  },
  {
    name: "Foundation Day",
    date: "August 15, 2026",
    participants: 1420,
    total: 1900,
    percentage: 74.7,
    departments: [
      {
        name: "BS Information Technology",
        participants: 384,
        total: 500,
        percentage: 76.8,
      },
      {
        name: "BS Computer Science",
        participants: 366,
        total: 500,
        percentage: 73.2,
      },
      {
        name: "BS Education",
        participants: 342,
        total: 500,
        percentage: 68.4,
      },
      {
        name: "BS Business Administration",
        participants: 324,
        total: 500,
        percentage: 64.8,
      },
      {
        name: "BS Accountancy",
        participants: 308,
        total: 500,
        percentage: 61.6,
      },
    ],
  },
  {
    name: "Leadership Seminar",
    date: "July 30, 2026",
    participants: 1120,
    total: 1800,
    percentage: 62.2,
    departments: [
      {
        name: "BS Information Technology",
        participants: 315,
        total: 500,
        percentage: 63,
      },
      {
        name: "BS Computer Science",
        participants: 302,
        total: 500,
        percentage: 60.4,
      },
      {
        name: "BS Education",
        participants: 298,
        total: 500,
        percentage: 59.6,
      },
      {
        name: "BS Business Administration",
        participants: 286,
        total: 500,
        percentage: 57.2,
      },
      {
        name: "BS Accountancy",
        participants: 275,
        total: 500,
        percentage: 55,
      },
    ],
  },
];

export function EventParticipationReport() {
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);

  const toggleEvent = (eventName: string) => {
    setExpandedEvent((current) =>
      current === eventName ? null : eventName,
    );
  };

  return (
    <Card className="border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-900">
      <CardHeader className="border-b border-stone-100 px-5 py-4 dark:border-stone-800">
        <div>
          <CardTitle className="text-sm font-bold text-stone-900 dark:text-stone-100">
            Event Participation Overview
          </CardTitle>

          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
            View the most participated events and compare student participation across departments.
          </p>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="hidden grid-cols-[40px_1fr_150px_100px_32px] items-center gap-4 border-b border-stone-100 px-5 py-3 text-[10px] font-semibold uppercase tracking-wide text-stone-400 dark:border-stone-800 dark:text-stone-500 md:grid">
          <span>#</span>
          <span>Event</span>
          <span>Participants</span>
          <span>Rate</span>
          <span />
        </div>

        {events.map((event, index) => {
          const isExpanded = expandedEvent === event.name;

          return (
            <div
              key={event.name}
              className="border-b border-stone-100 last:border-0 dark:border-stone-800"
            >
              <div className="grid gap-3 px-5 py-4 md:grid-cols-[40px_1fr_150px_100px_32px] md:items-center md:gap-4">
                <span className="text-xs font-semibold text-stone-400">
                  #{index + 1}
                </span>

                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-stone-800 dark:text-stone-200">
                    {event.name}
                  </p>

                  <div className="mt-1 flex items-center gap-1.5 text-[11px] text-stone-400 dark:text-stone-500">
                    <CalendarDays className="h-3 w-3" />
                    {event.date}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-stone-800 dark:text-stone-200">
                    {event.participants.toLocaleString()} /{" "}
                    {event.total.toLocaleString()}
                  </p>

                  <p className="mt-0.5 text-[10px] text-stone-400">
                    students
                  </p>
                </div>

                <div>
                  <span className="text-sm font-bold text-stone-900 dark:text-stone-100">
                    {event.percentage}%
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleEvent(event.name)}
                  aria-label={`${
                    isExpanded ? "Hide" : "View"
                  } department breakdown for ${event.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800 dark:hover:text-stone-200"
                >
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              </div>

              {isExpanded && (
                <div className="mx-5 mb-4 rounded-lg border border-stone-100 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold text-stone-900 dark:text-stone-100">
                        Department Breakdown
                      </p>

                      <p className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                        Participation for {event.name}
                      </p>
                    </div>

                    <span className="text-sm font-bold text-violet-600 dark:text-violet-400">
                      {event.percentage}%
                    </span>
                  </div>

                  <div className="space-y-4">
                    {event.departments.map((department, departmentIndex) => (
                      <div key={department.name}>
                        <div className="mb-1.5 flex items-center justify-between gap-4">
                          <div className="flex min-w-0 items-center gap-2">
                            <span className="w-4 text-[10px] font-semibold text-stone-400">
                              #{departmentIndex + 1}
                            </span>

                            <div className="min-w-0">
                              <p className="truncate text-[11px] font-medium text-stone-700 dark:text-stone-300">
                                {department.name}
                              </p>

                              <p className="mt-0.5 text-[10px] text-stone-400 dark:text-stone-500">
                                {department.participants.toLocaleString()} of{" "}
                                {department.total.toLocaleString()} students
                              </p>
                            </div>
                          </div>

                          <span className="shrink-0 text-[11px] font-semibold text-stone-800 dark:text-stone-200">
                            {department.percentage}%
                          </span>
                        </div>

                        <div className="ml-6 h-1.5 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-700">
                          <div
                            className="h-full rounded-full bg-violet-500 dark:bg-violet-400"
                            style={{
                              width: `${department.percentage}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
