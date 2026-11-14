import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Department {
  id: number;
  name: string;
}

interface OfficerFiltersProps {
  search: string;
  departmentId: string;
  departments: Department[];
  onSearchChange: (value: string) => void;
  onDepartmentChange: (value: string) => void;
}

export default function OfficerFilters({
  search,
  departmentId,
  departments,
  onSearchChange,
  onDepartmentChange,
}: OfficerFiltersProps) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-3 shadow-sm dark:border-stone-800 dark:bg-stone-950">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500" />

          <Input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search officers by name or ID..."
            className="h-10 w-full border-stone-200 bg-stone-50 pl-9 text-sm shadow-none placeholder:text-stone-400 focus-visible:border-violet-500 focus-visible:ring-violet-500/20 dark:border-stone-800 dark:bg-stone-900 dark:placeholder:text-stone-500"
          />
        </div>

        <Select value={departmentId} onValueChange={onDepartmentChange}>
          <SelectTrigger className="h-10 w-full border-stone-200 bg-stone-50 text-sm sm:w-[330px] dark:border-stone-800 dark:bg-stone-900">
            <SelectValue placeholder="Department" />
          </SelectTrigger>

          <SelectContent className="border-stone-200 dark:border-stone-800 dark:bg-stone-900">
            <SelectItem value="all" className="text-sm">
              All Departments
            </SelectItem>

            {departments.map((department) => (
              <SelectItem
                key={department.id}
                value={String(department.id)}
                className="text-sm"
              >
                {department.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}