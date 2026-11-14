import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

type FlagCeremonySummaryCardProps = {
  label: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
};

export default function FlagCeremonySummaryCard({
  label,
  value,
  description,
  icon: Icon,
}: FlagCeremonySummaryCardProps) {
  return (
    <Card className="gap-0 border-stone-200 bg-white py-0 shadow-sm dark:border-stone-800 dark:bg-stone-950">
      <CardContent className="flex items-start justify-between gap-3 p-4">
        <div className="min-w-0 space-y-2">
          <p className="text-sm text-stone-500 dark:text-stone-400">
            {label}
          </p>

          <p className="text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
            {value}
          </p>

          <p className="text-xs text-stone-500 dark:text-stone-400">
            {description}
          </p>
        </div>

        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-stone-600 dark:bg-stone-900 dark:text-stone-300">
          <Icon className="size-4" />
        </div>
      </CardContent>
    </Card>
  );
}