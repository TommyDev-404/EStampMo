import { Award, ChartPie, ListFilter } from "lucide-react";
import { useState } from "react";
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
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

interface DepartmentData {
  name: string;
  stamps: number;
  percentage: number;
  color: string;
}

const activities = [
  {
    value: "all",
    label: "All Activities",
  },
  {
    value: "flag-ceremony",
    label: "Flag Ceremony",
  },
  {
    value: "buwan-ng-wika",
    label: "Buwan ng Wika",
  },
  {
    value: "intramurals",
    label: "Intramurals",
  },
  {
    value: "organizational-day",
    label: "Organizational Day",
  },
];

const departmentData: DepartmentData[] = [
  {
    name: "BSIT",
    stamps: 412,
    percentage: 33.4,
    color: "#EC4899",
  },
  {
    name: "BSHM",
    stamps: 327,
    percentage: 26.5,
    color: "#22C55E",
  },
  {
    name: "BSTM",
    stamps: 218,
    percentage: 17.7,
    color: "#EAB308",
  },
  {
    name: "BSCRIM",
    stamps: 146,
    percentage: 11.8,
    color: "#18181B",
  },
  {
    name: "BSED",
    stamps: 131,
    percentage: 10.6,
    color: "#3B82F6",
  },
];

const totalStamps = departmentData.reduce(
  (total, department) => total + department.stamps,
  0,
);

const highestParticipation = departmentData.reduce((highest, department) =>
  department.percentage > highest.percentage ? department : highest,
);

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: DepartmentData;
    value: number;
  }>;
}

function DepartmentTooltip({
  active,
  payload,
}: TooltipProps) {
  if (!active || !payload?.length) {
    return null;
  }

  const department = payload[0].payload;

  return (
    <div className="relative z-[9999] min-w-[130px] rounded-xl border border-stone-700 bg-black px-3.5 py-3 shadow-2xl">
      <div className="flex items-center gap-2">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{
            backgroundColor: department.color,
          }}
        />

        <p className="text-xs font-semibold text-white">
          {department.name}
        </p>
      </div>

      <p className="mt-1.5 text-base font-bold text-emerald-400">
        {department.percentage}%
      </p>

      <p className="text-xs text-stone-400">
        {department.stamps.toLocaleString()} stamps
      </p>
    </div>
  );
}

export default function DepartmentParticipation() {
  const [activity, setActivity] = useState("all");

  return (
    <Card className="border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-950">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 dark:bg-violet-950/40">
              <ChartPie className="h-4 w-4 text-violet-600 dark:text-violet-400" />
            </div>

            <div className="min-w-0">
              <CardTitle className="text-sm font-semibold uppercase tracking-wide text-stone-800 dark:text-stone-100">
                Department Participation
              </CardTitle>

              <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                Student participation by activity
              </p>
            </div>
          </div>

          <Select value={activity} onValueChange={setActivity}>
            <SelectTrigger className="h-9 w-[170px] shrink-0 border-stone-200 bg-white text-xs font-medium shadow-sm dark:border-stone-800 dark:bg-stone-900">
              <div className="flex items-center gap-2">
                <ListFilter className="h-3.5 w-3.5 text-stone-500 dark:text-stone-400" />
                <SelectValue />
              </div>
            </SelectTrigger>

            <SelectContent className="border-stone-200 dark:border-stone-800 dark:bg-stone-900">
              {activities.map((item) => (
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
        <div className="flex items-center gap-8">
          <div className="relative z-10 h-52 w-52 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={departmentData}
                  dataKey="stamps"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={62}
                  outerRadius={88}
                  paddingAngle={2}
                  strokeWidth={0}
                >
                  {departmentData.map((department) => (
                    <Cell
                      key={department.name}
                      fill={department.color}
                    />
                  ))}
                </Pie>

                <Tooltip
                  content={<DepartmentTooltip />}
                  cursor={false}
                  wrapperStyle={{
                    zIndex: 9999,
                    outline: "none",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold tracking-tight text-stone-900 dark:text-white">
                {totalStamps.toLocaleString()}
              </span>

              <span className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                Total Stamps
              </span>
            </div>
          </div>

          <div className="min-w-0 flex-1 space-y-4">
            {departmentData.map((department) => (
              <div
                key={department.name}
                className="flex items-center justify-between gap-4"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: department.color,
                    }}
                  />

                  <span className="truncate text-sm font-medium text-stone-700 dark:text-stone-300">
                    {department.name}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    {department.stamps.toLocaleString()}
                  </span>

                  <span className="w-11 text-right text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {department.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-7 overflow-hidden rounded-xl border border-amber-200/70 bg-gradient-to-r from-amber-50 via-white to-violet-50 px-4 py-3.5 dark:border-amber-900/40 dark:from-amber-950/30 dark:via-stone-900 dark:to-violet-950/30">
          <div className="absolute right-0 top-0 h-20 w-20 translate-x-8 -translate-y-8 rounded-full bg-amber-300/20 blur-2xl dark:bg-amber-500/10" />

          <div className="relative flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 shadow-sm dark:bg-amber-900/40">
                <Award className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Top Department
                </p>

                <p className="mt-0.5 truncate text-sm font-semibold text-stone-800 dark:text-stone-100">
                  {highestParticipation.name}
                </p>
              </div>
            </div>

            <div className="shrink-0 text-right">
              <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                {highestParticipation.percentage}%
              </p>

              <p className="text-[10px] text-stone-500 dark:text-stone-400">
                participation
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}