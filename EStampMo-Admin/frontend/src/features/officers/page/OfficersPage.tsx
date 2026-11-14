import { useState } from "react";
import { Loader2 } from "lucide-react";

import OfficerDialog from "../components/OfficerDialog";
import OfficerCard from "../components/OfficerCard";
import OfficerFilters from "../components/OfficerFilters";

import { useGetOfficers } from "../hooks/useOfficers";
import { useGetDepartments } from "../hooks/useOfficers";

import type { Officer } from "../types/OfficerTypes";

export function OfficersPage() {
  const [selectedOfficer, setSelectedOfficer] = useState<Officer>();
  const [isOfficerDialogOpen, setIsOfficerDialogOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [departmentId, setDepartmentId] = useState("all");

  const {
    data: officers = [],
    isLoading,
    isError,
  } = useGetOfficers({
    search: search.trim() || undefined,
    departmentId: departmentId === "all" ? undefined : Number(departmentId),
  });

  const { data: departments = [] } = useGetDepartments();

  const handleEditOfficer = (officer: Officer) => {
    setSelectedOfficer(officer);
    setIsOfficerDialogOpen(true);
  };

  const handleDialogOpenChange = (open: boolean) => {
    setIsOfficerDialogOpen(open);

    if (!open) {
      setSelectedOfficer(undefined);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-6">
        <div className="min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
            Manage Officers
          </h1>

          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Manage scanning officers and their accounts.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2.5 shadow-sm dark:border-stone-800 dark:bg-stone-950">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500">
              Total Officers
            </p>

            <p className="mt-0.5 text-lg font-bold leading-none text-stone-900 dark:text-stone-100">
              {officers.length}
            </p>
          </div>

          <OfficerDialog
            mode={selectedOfficer ? "edit" : "add"}
            officer={selectedOfficer}
            open={isOfficerDialogOpen}
            onOpenChange={handleDialogOpenChange}
          />
        </div>
      </div>

      <OfficerFilters
        search={search}
        departmentId={departmentId}
        departments={departments}
        onSearchChange={setSearch}
        onDepartmentChange={setDepartmentId}
      />

      {isLoading ? (
        <div className="flex min-h-[250px] items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-stone-400" />
        </div>
      ) : isError ? (
        <div className="flex min-h-[250px] items-center justify-center">
          <p className="text-sm text-red-500">
            Failed to load officers. Please try again.
          </p>
        </div>
      ) : officers.length === 0 ? (
        <div className="flex min-h-[250px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-stone-300 dark:border-stone-800">
          <p className="text-sm font-medium text-stone-700 dark:text-stone-200">
            No officers found
          </p>

          <p className="text-xs text-stone-500 dark:text-stone-400">
            {search || departmentId !== "all"
              ? "Try adjusting your search or department filter."
              : "Create an officer account to get started."}
          </p>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {officers.map((officer) => (
            <OfficerCard
              key={officer.id}
              officer={officer}
              onEdit={handleEditOfficer}
            />
          ))}
        </div>
      )}
    </div>
  );
}