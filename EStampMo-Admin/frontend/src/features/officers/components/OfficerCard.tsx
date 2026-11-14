import {
  MoreHorizontal,
  Pencil,
  ShieldCheck,
  ShieldOff,
  Trash2,
  UserRound,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import type { Officer } from "../types/OfficerTypes";
import { useRemoveOfficer } from "../hooks/useOfficers";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmationDialog } from "@/components/shared/ConfirmationDialog";

interface OfficerCardProps {
  officer: Officer;
  onEdit?: (officer: Officer) => void;
  onDeactivate?: (officer: Officer) => void;
  onActivate?: (officer: Officer) => void;
  onDelete?: (officer: Officer) => void;
}

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function OfficerCard({
  officer,
  onEdit,
  onDeactivate,
  onActivate,
}: OfficerCardProps) {
  const { mutate: removeOfficer, isPending } = useRemoveOfficer();

  const [selectedOfficer, setSelectedOfficer] = useState<Officer | null>(null);

  const isActive = true;

  const confirmRemoveOfficer = () => {
    if (!selectedOfficer) return;

    removeOfficer(selectedOfficer.id,{
        onSuccess: () => {
          toast.success("Officer removed successfully.");
          setSelectedOfficer(null);
        },
        onError: (error: any) => {
          const errorMessage =
            error?.response?.data?.message ||
            "Failed to remove course assignments.";
  
          toast.error(errorMessage);
        },
      },
    );
  };

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm transition-colors hover:border-stone-300 dark:border-stone-800 dark:bg-stone-950 dark:hover:border-stone-700">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700 dark:bg-violet-950/50 dark:text-violet-400">
          {getInitials(officer.name)}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <UserRound className="h-4 w-4 shrink-0 text-stone-400 dark:text-stone-500" />

                <p className="truncate text-sm font-semibold text-stone-900 dark:text-stone-100">
                  {officer.name}
                </p>
              </div>

              <p className="mt-1 font-mono text-[11px] text-stone-400 dark:text-stone-500">
                Student ID: {officer.student_id}
              </p>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700 dark:text-stone-500 dark:hover:bg-stone-800 dark:hover:text-stone-200"
                  aria-label={`Actions for ${officer.name}`}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => onEdit?.(officer)}>
                  <Pencil className="h-4 w-4" />
                  Edit Officer
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                {isActive ? (
                  <DropdownMenuItem
                    onClick={() => onDeactivate?.(officer)}
                  >
                    <ShieldOff className="h-4 w-4" />
                    Deactivate Account
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem
                    onClick={() => onActivate?.(officer)}
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Activate Account
                  </DropdownMenuItem>
                )}

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => setSelectedOfficer(officer)}
                >
                  <Trash2 className="h-4 w-4" />
                  Remove Officer
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 border-t border-stone-100 pt-3 dark:border-stone-800">
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wide text-stone-400 dark:text-stone-500">
                Assigned Department
              </p>

              <p className="mt-1 truncate text-sm font-medium text-stone-700 dark:text-stone-300">
                {officer.departments?.name ?? "No department"}
              </p>
            </div>

            <span
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                isActive
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
                  : "bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-400"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isActive ? "bg-emerald-500" : "bg-stone-400"
                }`}
              />

              {isActive ? "Active" : "Inactive"}
            </span>
          </div>
        </div>
      </div>

      {selectedOfficer && (
        <ConfirmationDialog
          open={!!selectedOfficer}
          name={
            selectedOfficer
              ? `${selectedOfficer.name}`
              : ""
          }
          type="Officer"
          onClose={() => {
            if (!isPending) {
              setSelectedOfficer(null);
            }
          }}
          onConfirm={confirmRemoveOfficer}
          isPending={isPending}
        />
      )}
    </div>
  );
}