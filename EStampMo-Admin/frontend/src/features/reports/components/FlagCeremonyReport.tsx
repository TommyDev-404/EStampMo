import { CalendarCheck } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const monthlyAttendance = [
  {
    month: "January",
    attended: 1448,
    total: 2000,
    percentage: 72.4,
  },
  {
    month: "February",
    attended: 1362,
    total: 2000,
    percentage: 68.1,
  },
  {
    month: "March",
    attended: 1492,
    total: 2000,
    percentage: 74.6,
  },
  {
    month: "April",
    attended: 1406,
    total: 2000,
    percentage: 70.3,
  },
  {
    month: "May",
    attended: 1536,
    total: 2000,
    percentage: 76.8,
  },
  {
    month: "June",
    attended: 1464,
    total: 2000,
    percentage: 73.2,
  },
  {
    month: "July",
    attended: 1390,
    total: 2000,
    percentage: 69.5,
  },
  {
    month: "August",
    attended: 1562,
    total: 2000,
    percentage: 78.1,
  },
  {
    month: "September",
    attended: 1496,
    total: 2000,
    percentage: 74.8,
  },
];

export function FlagCeremonyReport() {
  return (
    <Card className="border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-900">
      <CardHeader className="border-b border-stone-100 px-5 py-4 dark:border-stone-800">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950/40">
            <CalendarCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </div>

          <div>
            <CardTitle className="text-sm font-bold text-stone-900 dark:text-stone-100">
              Monthly Attendance
            </CardTitle>

            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              Flag ceremony participation by month.
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5 p-5">
        {monthlyAttendance.map((item) => (
          <div key={item.month}>
            <div className="mb-2 flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                {item.month}
              </span>

              <div className="flex items-center gap-2">
                <span className="text-[11px] text-stone-400 dark:text-stone-500">
                  {item.attended.toLocaleString()} /{" "}
                  {item.total.toLocaleString()}
                </span>

                <span className="text-xs font-bold text-stone-800 dark:text-stone-200">
                  {item.percentage}%
                </span>
              </div>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
              <div
                className="h-full rounded-full bg-blue-600 transition-all dark:bg-blue-500"
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}