
import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import type {
  FlagCeremonyFrequency,
  CreateCeremonyAssignmentsPayload,
} from "../types/flagCeremonyTypes";

import { formatYearLevel } from "../types/flagCeremonyTypes";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { theme } from "@/utils/theme";

import {
  useCreateSectionCeremonyAssignments,
  useGetAvailableCourses,
  useGetAvailableSections,
} from "../hook/useFlagCeremony";

type CreateFlagCeremonyDialogProps = {
  academicPeriodId: number;
  yearLevel: number;
  onClose: () => void;
};

type FormState = {
  courseId: string;
  sectionIds: string[];
  frequency: FlagCeremonyFrequency;
};

export default function CreateFlagCeremonyDialog({
  academicPeriodId,
  yearLevel,
  onClose,
}: CreateFlagCeremonyDialogProps) {
  const { data: availableCourses = [], isLoading: coursesLoading, isError: coursesError} = useGetAvailableCourses(academicPeriodId, yearLevel);

  const [open, setOpen] = useState(true);

  const [form, setForm] = useState<FormState>({
    courseId: "",
    sectionIds: [],
    frequency: "WEEKLY",
  });

  const { data: availableSections = [], isLoading: sectionsLoading, isError: sectionsError} = useGetAvailableSections(
    academicPeriodId,
    Number(form.courseId),
    yearLevel,
  );

  console.log("Sections: ", availableSections);
  const { mutate: createSectionAssignment, isPending} = useCreateSectionCeremonyAssignments();

  const selectedCourse = useMemo(
    () =>
      availableCourses.find(
        (course) => String(course.id) === form.courseId,
      ),
    [availableCourses, form.courseId],
  );

  const selectedSections = useMemo(
    () =>
      availableSections.filter((section) =>
        form.sectionIds.includes(String(section.id)),
      ),
    [availableSections, form.sectionIds],
  );

  const allSectionsSelected =
    availableSections.length > 0 &&
    selectedSections.length === availableSections.length;

  const someSectionsSelected =
    selectedSections.length > 0 && !allSectionsSelected;

  const handleSelectAllSections = (checked: boolean) => {
    setForm((current) => ({
      ...current,
      sectionIds: checked
        ? availableSections.map((section) => String(section.id))
        : [],
    }));
  };

  const handleCourseChange = (courseId: string) => {
    setForm((current) => ({
      ...current,
      courseId,
      sectionIds: [],
    }));
  };

  const handleSectionToggle = (
    sectionId: string,
    checked: boolean,
  ) => {
    setForm((current) => ({
      ...current,
      sectionIds: checked
        ? [...current.sectionIds, sectionId]
        : current.sectionIds.filter((id) => id !== sectionId),
    }));
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (!nextOpen) {
      onClose();
    }
  };

  const handleSubmit = () => {
    if (!selectedCourse || form.sectionIds.length === 0) return;

    const payload: CreateCeremonyAssignmentsPayload = {
      academic_period_id: academicPeriodId,
      section_ids: form.sectionIds.map(Number),
      frequency: form.frequency,
    };

    createSectionAssignment(payload, {
      onSuccess: () => {
        toast.success("Assignments created successfully.", {
          description: `${form.sectionIds.length} section(s) assigned to ${form.frequency.toLowerCase()} flag ceremonies.`,
          duration: 2500,
          position: "top-center",
        });

        handleOpenChange(false);
      },
      onError: (error) => {
        console.error("Failed to create assignments:", error);

        toast.error("Failed to create assignments.", {
          description: "Something went wrong while saving. Please try again.",
          duration: 2500,
          position: "top-center",
        });
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] w-[95vw] !max-w-[600px] overflow-hidden border-stone-200 bg-white p-0 dark:border-stone-800 dark:bg-stone-950">
        <DialogHeader className="border-b border-stone-100 px-6 py-5 text-left dark:border-stone-800">
          <DialogTitle className="text-lg font-semibold text-stone-900 dark:text-stone-100">
            Add Course
          </DialogTitle>

          <DialogDescription className="text-sm text-stone-500 dark:text-stone-400">
            Select a course and its available sections for the flag ceremony.
          </DialogDescription>
        </DialogHeader>

        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-6 py-5">
            <section className="space-y-4">
              <div className="-mt-6">
                <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                  Academic Information
                </h3>

                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                  {formatYearLevel(yearLevel)} · Select a course and one or
                  more sections.
                </p>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="course"
                  className="text-xs font-medium text-stone-700 dark:text-stone-300"
                >
                  Course
                </label>

                <Select
                  value={form.courseId}
                  onValueChange={handleCourseChange}
                  disabled={coursesLoading || coursesError || availableCourses.length === 0}
                >
                  <SelectTrigger id="course" className="h-10 w-full">
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>

                  <SelectContent>
                    {availableCourses.map((course) => (
                      <SelectItem
                        key={course.id}
                        value={String(course.id)}
                      >
                        {course.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {coursesLoading && (
                  <p className="text-xs text-stone-500">
                    Loading courses...
                  </p>
                )}

                {coursesError && (
                  <p className="text-xs text-red-500">
                    Unable to load available courses.
                  </p>
                )}

                {!coursesLoading &&
                  !coursesError &&
                  availableCourses.length === 0 && (
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      All courses for this year level already have assignments.
                    </p>
                  )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-medium text-stone-700 dark:text-stone-300">
                      Sections
                    </label>

                    {selectedSections.length > 0 && (
                      <span className="text-xs text-stone-500 dark:text-stone-400">
                        {selectedSections.length} of {availableSections.length} selected
                      </span>
                    )}
                  </div>

                  {availableSections.length > 0 && (
                    <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-stone-600 dark:text-stone-400">
                      <Checkbox
                        checked={
                          allSectionsSelected
                            ? true
                            : someSectionsSelected
                              ? "indeterminate"
                              : false
                        }
                        onCheckedChange={(value) =>
                          handleSelectAllSections(value === true)
                        }
                      />
                      Select All
                    </label>
                  )}
                </div>

                <div className="overflow-hidden rounded-lg border border-stone-200 dark:border-stone-800">
                  {sectionsLoading ? (
                    <p className="px-3 py-5 text-center text-xs text-stone-500 dark:text-stone-400">
                      Loading sections...
                    </p>
                  ) : sectionsError ? (
                    <p className="px-3 py-5 text-center text-xs text-red-500">
                      Unable to load sections. Please try again.
                    </p>
                  ) : !form.courseId ? (
                    <p className="px-3 py-5 text-center text-xs text-stone-500 dark:text-stone-400">
                      Select a course first.
                    </p>
                  ) : availableSections.length === 0 ? (
                    <p className="px-3 py-5 text-center text-xs text-stone-500 dark:text-stone-400">
                      No available sections for this course.
                    </p>
                  ) : (
                    <div className="max-h-48 divide-y divide-stone-100 overflow-y-auto dark:divide-stone-800">
                      {availableSections.map((section) => {
                        const sectionId = String(section.id);
                        const checked = form.sectionIds.includes(sectionId);

                        return (
                          <label
                            key={section.id}
                            className="flex cursor-pointer items-center gap-3 px-3 py-3 transition-colors hover:bg-stone-50 dark:hover:bg-stone-900"
                          >
                            <Checkbox
                              checked={checked}
                              onCheckedChange={(value) =>
                                handleSectionToggle(sectionId, value === true)
                              }
                            />

                            <span className="flex-1 text-sm font-medium text-stone-800 dark:text-stone-200">
                              {section.name}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>

                {selectedSections.length > 0 && (
                  <div className="rounded-lg border border-stone-200 bg-stone-50 p-3 dark:border-stone-800 dark:bg-stone-900">
                    <p className="text-sm font-medium text-stone-800 dark:text-stone-200">
                      {selectedCourse?.name}
                    </p>

                    <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                      {formatYearLevel(yearLevel)}
                    </p>

                    <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                      {selectedSections.map((section) => section.name).join(", ")}
                    </p>
                  </div>
                )}
              </div>
            </section>

            <section className="space-y-4 border-t border-stone-100 pt-5 dark:border-stone-800">
              <div>
                <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                  Attendance Requirement
                </h3>

                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                  Set how often students in these sections must attend.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {(
                  [
                    {
                      value: "WEEKLY",
                      title: "Weekly",
                      description: "Each applicable Monday",
                    },
                    {
                      value: "MONTHLY",
                      title: "Monthly",
                      description: "At least once per month",
                    },
                  ] as const
                ).map((option) => {
                  const isSelected = form.frequency === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() =>
                        setForm((current) => ({
                          ...current,
                          frequency: option.value,
                        }))
                      }
                      className={`rounded-lg border p-3 text-left transition-colors ${
                        isSelected
                          ? "border-stone-900 bg-stone-50 ring-1 ring-stone-900 dark:border-stone-100 dark:bg-stone-900 dark:ring-stone-100"
                          : "border-stone-200 hover:bg-stone-50 dark:border-stone-800 dark:hover:bg-stone-900"
                      }`}
                    >
                      <span className="block text-sm font-semibold text-stone-900 dark:text-stone-100">
                        {option.title}
                      </span>

                      <span className="mt-1 block text-xs text-stone-500 dark:text-stone-400">
                        {option.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          <DialogFooter className="shrink-0 border-t border-stone-100 px-6 py-5 dark:border-stone-800">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              className="h-10"
              disabled={isPending}
            >
              Cancel
            </Button>

            <Button
              type="button"
              onClick={handleSubmit}
              disabled={
                isPending ||
                sectionsLoading ||
                sectionsError ||
                !selectedCourse ||
                form.sectionIds.length === 0
              }
              className={`h-10 gap-2 ${theme.gradient}`}
            >
              <Plus className="size-4" />
              {isPending ? "Saving..." : "Add Course"}
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
