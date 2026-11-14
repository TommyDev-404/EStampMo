import { CalendarCheck, UsersRound, TrendingUp } from "lucide-react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface MonthlyAttendanceData {
  month: string;
  attendance: number;
}

const monthlyAttendanceData: MonthlyAttendanceData[] = [
  {
    month: "Jun",
    attendance: 720,
  },
  {
    month: "Jul",
    attendance: 845,
  },
  {
    month: "Aug",
    attendance: 980,
  },
  {
    month: "Sep",
    attendance: 1234,
  },
];

const departments = [
  {
    value: "all",
    label: "All Students",
  },
  {
    value: "bsit",
    label: "BSIT",
  },
  {
    value: "bshm",
    label: "BSHM",
  },
  {
    value: "bstm",
    label: "BSTM",
  },
  {
    value: "bscrim",
    label: "BSCRIM",
  },
  {
    value: "bsed",
    label: "BSED",
  },
];

const totalStudents = 1234;
const growthPercentage = 12.4;

interface AttendanceTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    payload: MonthlyAttendanceData;
  }>;
}

function AttendanceTooltip({
  active,
  payload,
}: AttendanceTooltipProps) {
  if (!active || !payload?.length) {
    return null;
  }

  const data = payload[0].payload;

  return (
    <div className="rounded-xl border border-stone-700 bg-black px-3.5 py-3 shadow-2xl">
      <p className="text-xs font-semibold text-white">
        {data.month}
      </p>

      <p className="mt-1 text-base font-bold text-violet-400">
        {data.attendance.toLocaleString()}
      </p>

      <p className="text-xs text-stone-400">
        students attended
      </p>
    </div>
  );
}

export default function MonthlyAttendance() {
  const [department, setDepartment] = useState("all");

  return (
    <Card className="border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-950">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950/40">
              <CalendarCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </div>

            <div className="min-w-0">
              <CardTitle className="text-sm font-semibold uppercase tracking-wide text-stone-800 dark:text-stone-100">
                Monthly Attendance
              </CardTitle>

              <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                Flag Ceremony attendance by month
              </p>
            </div>
          </div>

          <Select value={department} onValueChange={setDepartment}>
            <SelectTrigger className="h-9 w-[165px] shrink-0 border-stone-200 bg-white text-xs font-medium shadow-sm dark:border-stone-800 dark:bg-stone-900">
              <div className="flex items-center gap-2">
                <UsersRound className="h-3.5 w-3.5 text-stone-500 dark:text-stone-400" />
                <SelectValue />
              </div>
            </SelectTrigger>

            <SelectContent className="border-stone-200 dark:border-stone-800 dark:bg-stone-900">
              {departments.map((item) => (
                <SelectItem
                  key={item.value}
                  value={item.value}
                  className="text-xs"
                >
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>

      <CardContent>
        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={monthlyAttendanceData}
              margin={{
                top: 12,
                right: 4,
                left: -24,
                bottom: 8,
              }}
              barCategoryGap="28%"
            >
              <CartesianGrid
                vertical={false}
                strokeDasharray="3 3"
                className="stroke-stone-200 dark:stroke-stone-800"
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{
                  fontSize: 12,
                  fontWeight: 500,
                }}
                className="fill-stone-500 dark:fill-stone-400"
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{
                  fontSize: 11,
                }}
                tickFormatter={(value) => `${value}`}
                className="fill-stone-400 dark:fill-stone-500"
              />

              <Tooltip
                content={<AttendanceTooltip />}
                cursor={{
                  fill: "rgba(139, 92, 246, 0.06)",
                }}
                wrapperStyle={{
                  outline: "none",
                  zIndex: 9999,
                }}
              />

              <Bar
                dataKey="attendance"
                fill="#7C3AED"
                radius={[6, 6, 0, 0]}
                maxBarSize={42}
                activeBar={{
                  fill: "#8B5CF6",
                }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-6 flex items-end justify-between border-t border-stone-100 pt-5 dark:border-stone-800">
          <div>
            <p className="text-2xl font-bold tracking-tight text-stone-900 dark:text-white">
              {totalStudents.toLocaleString()}
            </p>

            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              students attended
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950/40">
              <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </div>

            <div>
              <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                +{growthPercentage}%
              </p>

              <p className="text-xs text-stone-500 dark:text-stone-400">
                vs last month
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}