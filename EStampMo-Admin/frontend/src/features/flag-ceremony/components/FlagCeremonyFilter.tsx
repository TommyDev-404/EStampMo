import { Button } from "@/components/ui/button";
import type { FlagCeremonyFrequency } from "../types/flagCeremonyTypes";


type FlagCeremonyFiltersProps = {
  filters: FlagCeremonyFrequency;
  onChange: (filters: FlagCeremonyFrequency) => void;
};

export default function FlagCeremonyFilters({
  filters,
  onChange,
}: FlagCeremonyFiltersProps) {
  return (
    <div className="flex items-center">
      <div className="flex h-10 items-center rounded-lg border border-stone-200 bg-stone-100 p-1 dark:border-stone-800 dark:bg-stone-900">
        <Button
          type="button"
          size="sm"
          variant={filters === "WEEKLY" ? "default" : "ghost"}
          onClick={() => onChange("WEEKLY")}
          className={
            filters === "WEEKLY"
              ? "h-8 bg-white text-stone-900 shadow-sm hover:bg-white dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-800"
              : "h-8 text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
          }
        >
          Weekly
        </Button>

        <Button
          type="button"
          size="sm"
          variant={filters === "MONTHLY" ? "default" : "ghost"}
          onClick={() => onChange("MONTHLY")}
          className={
            filters === "MONTHLY"
              ? "h-8 bg-white text-stone-900 shadow-sm hover:bg-white dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-800"
              : "h-8 text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
          }
        >
          Monthly
        </Button>
      </div>
    </div>
  );
}