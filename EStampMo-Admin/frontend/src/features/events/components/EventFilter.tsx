import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { EventStatus } from "../types/eventsType";

interface EventFiltersProps {
  activeFilter: EventStatus;
  search: string;
  onFilterChange: (filter: EventStatus) => void;
  onSearchChange: (search: string) => void;
}

const filters: { value: EventStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "upcoming", label: "Upcoming" },
  { value: "current", label: "Current" },
  { value: "completed", label: "Completed" },
];

export default function EventFilters({
  activeFilter,
  search,
  onFilterChange,
  onSearchChange,
}: EventFiltersProps) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-3 shadow-sm dark:border-stone-800 dark:bg-stone-950">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500" />

          <Input
            placeholder="Search events..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-10 w-full border-stone-200 bg-stone-50 pl-9 text-sm shadow-none placeholder:text-stone-400 focus-visible:border-violet-500 focus-visible:ring-violet-500/20 dark:border-stone-800 dark:bg-stone-900 dark:placeholder:text-stone-500"
          />
        </div>

        <div className="flex shrink-0 items-center gap-1 overflow-x-auto rounded-lg border border-stone-200 bg-stone-50 p-1 dark:border-stone-800 dark:bg-stone-900">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.value;

            return (
              <Button
                key={filter.value}
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onFilterChange(filter.value)}
                className={`h-8 shrink-0 rounded-md px-3 text-xs ${
                  isActive
                    ? "bg-white font-semibold text-violet-700 shadow-sm hover:bg-white hover:text-violet-700 dark:bg-stone-800 dark:text-violet-400 dark:hover:bg-stone-800 dark:hover:text-violet-400"
                    : "font-medium text-stone-500 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
                }`}
              >
                {filter.label}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}