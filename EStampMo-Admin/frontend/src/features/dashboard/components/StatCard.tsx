import React from "react";

import { Card, CardContent } from "@/components/ui/card";
import { HOVER_EFFECT } from "@/utils/animations";

type StatDetail = {
  label: string;
  value: string;
  valueClassName?: string;
};

type StatCardProps = {
  title: string;
  value: string;
  sub?: string;
  details?: StatDetail[];
  footer?: React.ReactNode;
  icon?: React.ElementType;
  iconClassName?: string;
  iconBackgroundClassName?: string;
};

export function StatCard({
  title,
  value,
  sub,
  details,
  footer,
  icon: Icon,
  iconClassName = "text-violet-600 dark:text-violet-400",
  iconBackgroundClassName = "bg-violet-50 dark:bg-violet-950/40",
}: StatCardProps) {
  const [mainValue, totalValue] = value.split(" / ");

  return (
    <Card
      className={`border-stone-200 shadow-sm dark:border-stone-900 ${HOVER_EFFECT}`}
    >
      <CardContent className="px-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            {Icon && (
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${iconBackgroundClassName}`}
              >
                <Icon
                  size={16}
                  strokeWidth={2}
                  className={iconClassName}
                />
              </div>
            )}

            <p className="truncate text-sm font-medium text-slate-600 dark:text-slate-300">
              {title}
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-baseline gap-1.5">
          <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {mainValue}
          </p>

          {totalValue && (
            <p className="text-sm font-medium text-slate-400 dark:text-slate-500">
              / {totalValue}
            </p>
          )}
        </div>

        {sub && (
          <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">
            {sub}
          </p>
        )}

        {details && details.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
            {details.map((detail) => (
              <div key={detail.label} className="min-w-0">
                <p className="truncate text-[11px] text-slate-400 dark:text-slate-500">
                  {detail.label}
                </p>

                <p
                  className={`mt-0.5 text-sm font-semibold text-slate-700 dark:text-slate-200 ${
                    detail.valueClassName ?? ""
                  }`}
                >
                  {detail.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {footer && (
          <div className="mt-3 border-t border-slate-100 pt-3 dark:border-slate-800">
            {footer}
          </div>
        )}
      </CardContent>
    </Card>
  );
}