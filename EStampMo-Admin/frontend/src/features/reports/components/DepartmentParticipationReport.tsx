import { ChevronDown, Trophy } from "lucide-react";
import { useState } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const departments = [
  {
    name: "BS Information Technology",
    participants: 392,
    total: 500,
    percentage: 78.4,
    events: [
      { name: "Intramurals", participants: 470, total: 500, percentage: 94.1 },
      { name: "IT Week", participants: 446, total: 500, percentage: 89.2 },
      {
        name: "Sports Festival",
        participants: 412,
        total: 500,
        percentage: 82.4,
      },
      {
        name: "Foundation Day",
        participants: 384,
        total: 500,
        percentage: 76.8,
      },
    ],
  },
  {
    name: "BS Computer Science",
    participants: 374,
    total: 500,
    percentage: 74.8,
    events: [
      { name: "Intramurals", participants: 459, total: 500, percentage: 91.8 },
      { name: "IT Week", participants: 432, total: 500, percentage: 86.4 },
      {
        name: "Sports Festival",
        participants: 398,
        total: 500,
        percentage: 79.6,
      },
      {
        name: "Foundation Day",
        participants: 366,
        total: 500,
        percentage: 73.2,
      },
    ],
  },
  {
    name: "BS Education",
    participants: 346,
    total: 500,
    percentage: 69.2,
    events: [
      { name: "Intramurals", participants: 438, total: 500, percentage: 87.5 },
      { name: "IT Week", participants: 395, total: 500, percentage: 78.9 },
      {
        name: "Sports Festival",
        participants: 363,
        total: 500,
        percentage: 72.6,
      },
      {
        name: "Foundation Day",
        participants: 342,
        total: 500,
        percentage: 68.4,
      },
    ],
  },
  {
    name: "BS Business Administration",
    participants: 333,
    total: 500,
    percentage: 66.6,
    events: [
      { name: "Intramurals", participants: 421, total: 500, percentage: 84.2 },
      { name: "IT Week", participants: 383, total: 500, percentage: 76.5 },
      {
        name: "Sports Festival",
        participants: 351,
        total: 500,
        percentage: 70.1,
      },
      {
        name: "Foundation Day",
        participants: 324,
        total: 500,
        percentage: 64.8,
      },
    ],
  },
  {
    name: "BS Accountancy",
    participants: 319,
    total: 500,
    percentage: 63.8,
    events: [
      { name: "Intramurals", participants: 409, total: 500, percentage: 81.7 },
      { name: "IT Week", participants: 367, total: 500, percentage: 73.4 },
      {
        name: "Sports Festival",
        participants: 339,
        total: 500,
        percentage: 67.8,
      },
      {
        name: "Foundation Day",
        participants: 308,
        total: 500,
        percentage: 61.5,
      },
    ],
  },
];

export function DepartmentParticipationReport() {
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(
    null,
  );

  const handleDepartmentClick = (departmentName: string) => {
    setSelectedDepartment((current) =>
      current === departmentName ? null : departmentName,
    );
  };

  return (
    <Card className="border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-900">
      <CardHeader className="border-b border-stone-100 px-5 py-4 dark:border-stone-800">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-sm font-bold text-stone-900 dark:text-stone-100">
              Department Participation Overview
            </CardTitle>

            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
               Most active departments ranked by student participation across all events.
            </p>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950/40">
            <Trophy className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5 p-5">
        {departments.map((department, index) => {
          const isSelected = selectedDepartment === department.name;

          return (
            <div key={department.name}>
              <div className="mb-2 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-5 text-xs font-semibold text-stone-400">
                      #{index + 1}
                    </span>

                    <p className="truncate text-xs font-semibold text-stone-800 dark:text-stone-200">
                      {department.name}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 text-sm font-bold text-stone-900 dark:text-stone-100">
                  {department.percentage}%
                </span>
              </div>

              <div className="ml-7 h-2 overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
                <div
                  className="h-full rounded-full bg-violet-600 transition-all dark:bg-violet-500"
                  style={{ width: `${department.percentage}%` }}
                />
              </div>

              <button
                type="button"
                onClick={() => handleDepartmentClick(department.name)}
                className="ml-7 mt-2 flex items-center gap-1.5 text-[11px] font-medium text-violet-600 transition-colors hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300"
              >
                View Department Details
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    isSelected ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isSelected && (
                <div className="ml-7 mt-3 rounded-lg border border-stone-100 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-stone-900 dark:text-stone-100">
                        {department.name}
                      </p>

                      <p className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                        Event participation breakdown
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-[10px] font-medium uppercase tracking-wide text-stone-400 dark:text-stone-500">
                        Overall
                      </p>

                      <p className="text-sm font-bold text-violet-600 dark:text-violet-400">
                        {department.percentage}%
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {department.events.map((event) => (
                      <div key={event.name}>
                        <div className="mb-1.5 flex items-center justify-between gap-4">
                          <div className="min-w-0">
                            <p className="truncate text-[11px] font-medium text-stone-600 dark:text-stone-300">
                              {event.name}
                            </p>

                            <p className="mt-0.5 text-[10px] text-stone-400 dark:text-stone-500">
                              {event.participants.toLocaleString()} of{" "}
                              {event.total.toLocaleString()} students
                            </p>
                          </div>

                          <span className="shrink-0 text-[11px] font-semibold text-stone-800 dark:text-stone-200">
                            {event.percentage}%
                          </span>
                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-700">
                          <div
                            className="h-full rounded-full bg-violet-500 dark:bg-violet-400"
                            style={{ width: `${event.percentage}%` }}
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