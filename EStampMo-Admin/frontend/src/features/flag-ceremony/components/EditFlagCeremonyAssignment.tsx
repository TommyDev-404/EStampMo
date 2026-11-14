import { useState } from "react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { FlagCeremonyCourseGroup } from "./FlagCeremonyCard";
import type { FlagCeremonyFrequency } from "../types/flagCeremonyTypes";

import { useUpdateSectionCeremonyAssignmentsFrequency } from "../hook/useFlagCeremony";

type EditFlagCeremonyCourseDialogProps = {
  open: boolean;
  academicPeriodId: number;
  course: FlagCeremonyCourseGroup | null;
  onOpenChange: (open: boolean) => void;
};

type Assignment = FlagCeremonyCourseGroup["assignments"][number];

function formatYearLabel(yearLevel: number) {
  const suffix =
    yearLevel === 1
      ? "st"
      : yearLevel === 2
        ? "nd"
        : yearLevel === 3
          ? "rd"
          : "th";

  return `${yearLevel}${suffix} Year`;
}

export default function EditFlagCeremonyCourseDialog({
  open,
  academicPeriodId,
  course,
  onOpenChange,
}: EditFlagCeremonyCourseDialogProps) {
  const [assignments, setAssignments] = useState<Assignment[]>(
    course?.assignments ?? [],
  );

  const { mutate: updateCeremonyAssignmentsFrequency, isPending} = useUpdateSectionCeremonyAssignmentsFrequency();

  const yearLevel = assignments[0]?.section.year_level;

  const handleFrequencyChange = (
    sectionId: number,
    frequency: FlagCeremonyFrequency,
  ) => {
    if (!academicPeriodId) {
      toast.error("Academic period ID is missing.");
      return;
    }

    updateCeremonyAssignmentsFrequency(
      {
        academicPeriodId,
        sectionId,
        frequency,
      },
      {
        onSuccess: () => {
          setAssignments((previous) =>
            previous.filter(
              (assignment) => assignment.section.id !== sectionId,
            ),
          );

          toast.success("Section frequency updated successfully.");
        },
        onError: () => {
          toast.error("Failed to update section frequency.");
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-hidden sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Edit course assignments</DialogTitle>

          <DialogDescription>
            {course?.courseName} ·{" "}
            {yearLevel ? formatYearLabel(yearLevel) : "Year level"}.
            Manage the frequency of each assigned section.
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[55vh] space-y-2 overflow-y-auto pr-1">
          {assignments.length > 0 ? (
            assignments.map((assignment) => (
              <div
                key={assignment.section.id}
                className="flex flex-col gap-3 rounded-lg border border-stone-200 p-3 dark:border-stone-800 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-stone-900 dark:text-stone-100">
                    {assignment.section.name}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-xs text-stone-500">
                    Frequency
                  </span>

                  <select
                    aria-label={`Frequency for section ${assignment.section.name}`}
                    value={assignment.frequency}
                    disabled={isPending}
                    onChange={(event) =>
                      handleFrequencyChange(
                        assignment.section.id,
                        event.target.value as FlagCeremonyFrequency,
                      )
                    }
                    className="h-9 rounded-md border border-stone-200 bg-white px-3 text-sm text-stone-800 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-stone-400 disabled:cursor-not-allowed disabled:opacity-50 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
                  >
                    <option value="WEEKLY">Weekly</option>
                    <option value="MONTHLY">Monthly</option>
                  </select>
                </div>
              </div>
            ))
          ) : (
            <p className="rounded-lg border border-dashed border-stone-300 px-4 py-8 text-center text-sm text-stone-500 dark:border-stone-800">
              No sections assigned to this course yet.
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}