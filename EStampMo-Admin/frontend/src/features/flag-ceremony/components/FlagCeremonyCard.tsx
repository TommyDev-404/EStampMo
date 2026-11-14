import { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Clock3,
  GraduationCap,
  MoreHorizontal,
  Pencil,
  Plus,
  Trash2
} from "lucide-react";

import type {
  FlagCeremonyAssignmentView
} from "../types/flagCeremonyTypes";

import { formatYearLevel } from "../types/flagCeremonyTypes";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { theme } from "@/utils/theme";

import CreateFlagCeremonyDialog from "./CreateFlagCeremonyAssignment";
import { useRemoveCeremonyAssignments } from "../hook/useFlagCeremony";
import { toast } from "sonner";
import { ConfirmationDialog } from "@/components/shared/ConfirmationDialog";

export type FlagCeremonyCourseGroup = {
  key: string;
  courseName: string;
  assignments: FlagCeremonyAssignmentView[];
};


type FlagCeremonyYearCardProps = {
  yearLevel: number;
  assignments: FlagCeremonyAssignmentView[];
  academicYear: string;
  semester: string;
  onEditCourse: (course: FlagCeremonyCourseGroup) => void;
};

function getFrequencyClass(frequency: "WEEKLY" | "MONTHLY") {
  return frequency === "WEEKLY"
    ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
    : "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300";
}

export default function FlagCeremonyCard({
  yearLevel,
  assignments,
  academicYear,
  semester,
  onEditCourse
}: FlagCeremonyYearCardProps) {
  const { mutate: removeAssignments, isPending } = useRemoveCeremonyAssignments();

  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [expandedCourses, setExpandedCourses] = useState<Set<string>>(new Set());
  
  const [selectedCourse, setSelectedCourse] = useState<FlagCeremonyCourseGroup | null>(null);
  
  const courses = useMemo<FlagCeremonyCourseGroup[]>(() => {
    const groups = new Map<string, FlagCeremonyCourseGroup>();

    assignments.forEach((assignment) => {
      const { section } = assignment;
      const key = String(section.course_id);

      const existing = groups.get(key);

      if (existing) {
        existing.assignments.push(assignment);
        return;
      }

      groups.set(key, {
        key,
        courseName: section.course.name,
        assignments: [assignment],
      });
    });

    return Array.from(groups.values()).sort((a, b) =>
      a.courseName.localeCompare(b.courseName),
    );
  }, [assignments]);

  const weeklyCount = assignments.filter(
    (assignment) => assignment.frequency === "WEEKLY",
  ).length;

  const monthlyCount = assignments.filter(
    (assignment) => assignment.frequency === "MONTHLY",
  ).length;

  function toggleCourse(key: string) {
    setExpandedCourses((current) => {
      const next = new Set(current);

      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }

      return next;
    });
  }

  const handleRemoveCourse = (course: FlagCeremonyCourseGroup) => {
    setSelectedCourse(course);
  };
  
  const confirmRemoveCourse = () => {
    if (!selectedCourse) return;
  
    const sectionId = selectedCourse.assignments[0]?.section.id;
    const frequency = selectedCourse.assignments[0]?.frequency;
  
    if (sectionId == null || !frequency) return;
  
    removeAssignments(
      {
        academicPeriodId: 1, // Replace with actual academic period ID
        sectionId,
        frequency,
      },
      {
        onSuccess: () => {
          toast.success("Course assignments removed successfully.");
          setSelectedCourse(null);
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
    <Card className="flex h-[500px] min-h-0 flex-col gap-0 overflow-hidden rounded-2xl border-stone-200 bg-white py-0 shadow-sm transition-shadow hover:shadow-md dark:border-stone-800 dark:bg-stone-950">
      <CardHeader className="shrink-0 space-y-3 px-4 pt-4 pb-4 sm:px-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-stone-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200">
              <GraduationCap className="size-5" />
            </div>

            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-semibold tracking-tight text-stone-900 dark:text-stone-100">
                  {formatYearLevel(yearLevel)}
                </h3>

                <div className="flex flex-wrap items-center gap-1.5">
                  {weeklyCount > 0 && (
                    <Badge
                      variant="secondary"
                      className={getFrequencyClass("WEEKLY")}
                    >
                      Weekly
                    </Badge>
                  )}

                  {monthlyCount > 0 && (
                    <Badge
                      variant="secondary"
                      className={getFrequencyClass("MONTHLY")}
                    >
                      <Clock3 className="mr-1 size-3" />
                      Monthly {monthlyCount}
                    </Badge>
                  )}
                </div>
              </div>

              <p className="text-xs text-stone-500 dark:text-stone-400">
                {assignments.length}{" "}
                {assignments.length === 1 ? "section" : "sections"} ·{" "}
                {courses.length}{" "}
                {courses.length === 1 ? "course" : "courses"}
              </p>
            </div>
          </div>

          <Button
            type="button"
            onClick={() => setShowCreateDialog(true)}
            className={`h-10 shrink-0 gap-2 rounded-lg px-4 text-sm font-semibold ${theme.gradient}`}
          >
            <Plus className="size-4" />
            Assign
          </Button>
        </div>
      </CardHeader>

      <div className="shrink-0 border-t border-stone-100 dark:border-stone-800" />

      <CardContent className="min-h-0 flex-1 overflow-y-auto px-4 py-1 sm:px-5">
        {courses.length > 0 ? (
          <div className="divide-y divide-stone-100 dark:divide-stone-800">
            {courses.map((course) => {
              const isExpanded = expandedCourses.has(course.key);

              const activeCourseCount = course.assignments.filter(
                (assignment) => assignment.isActive,
              ).length;

              return (
                <div key={course.key} className="py-3">
                  <div className="flex items-start gap-1">
                    <button
                      type="button"
                      onClick={() => toggleCourse(course.key)}
                      aria-expanded={isExpanded}
                      className="flex min-w-0 flex-1 items-start gap-2 rounded-lg px-1.5 py-1.5 text-left outline-none transition-colors hover:bg-stone-50 focus-visible:ring-2 focus-visible:ring-stone-400 dark:hover:bg-stone-900"
                    >
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <p className="text-sm font-semibold leading-snug text-stone-800 dark:text-stone-100">
                          {course.courseName}
                        </p>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                            {course.assignments.length}{" "}
                            {course.assignments.length === 1
                              ? "section"
                              : "sections"}
                          </span>
                        </div>
                      </div>

                      <div className="flex size-8 shrink-0 items-center justify-center text-stone-500 dark:text-stone-400">
                        {isExpanded ? (
                          <ChevronUp className="size-4" />
                        ) : (
                          <ChevronDown className="size-4" />
                        )}
                      </div>
                    </button>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          type="button"
                          aria-label={`Actions for ${course.courseName}`}
                          className="flex size-8 shrink-0 items-center justify-center rounded-md text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
                        >
                          <MoreHorizontal className="size-4" />
                        </button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuItem
                          onClick={() => onEditCourse(course)}
                        >
                          <Pencil className="mr-2 size-4" />
                          Edit
                        </DropdownMenuItem>
                       
                        <DropdownMenuItem
                          disabled={isPending}
                          className="text-red-500 hover:text-red-600 focus:text-red-600 dark:hover:text-red-400 dark:focus:text-red-400"
                          onClick={() => handleRemoveCourse(course)}
                        >
                          <Trash2 className="mr-2 size-4 !text-red-500" />
                          Remove
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {isExpanded && (
                    <div className="mt-2 grid grid-cols-5 gap-2 pl-2">
                      {course.assignments.map((assignment) => (
                        <div
                          key={assignment.id}
                          className="flex min-w-0 items-center justify-center rounded-lg border border-stone-200/80 bg-stone-50/70 px-1.5 py-2 text-center dark:border-stone-800 dark:bg-stone-900/50"
                        >
                          <p className="truncate text-xs font-medium text-stone-700 dark:text-stone-300">
                            {assignment.section.name}
                          </p>
                        </div>
                      ))}

                      {activeCourseCount === 0 && (
                        <p className="col-span-5 px-1 text-xs text-stone-500 dark:text-stone-400">
                          No active assignments for this course.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center py-8 text-center">
            <CalendarDays className="mb-3 size-8 text-stone-300 dark:text-stone-700" />

            <p className="text-sm font-medium text-stone-700 dark:text-stone-300">
              No matching assignments
            </p>

            <p className="mt-1 max-w-52 text-xs text-stone-500 dark:text-stone-400">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </CardContent>

      <div className="flex items-center justify-between border-t border-stone-100 px-4 py-2 dark:border-stone-800">
        <Badge
          variant="outline"
          className="border-stone-200 font-normal text-stone-600 dark:border-stone-800 dark:text-stone-300"
        >
          {academicYear}
        </Badge>

        <p className="text-xs text-stone-500 dark:text-stone-400">
          {semester}
        </p>
      </div>

      {showCreateDialog && (
        <CreateFlagCeremonyDialog
          academicPeriodId={1}
          yearLevel={yearLevel}
          onClose={() => setShowCreateDialog(false)}
        />
      )}

      {selectedCourse && (
        <ConfirmationDialog
          open={!!selectedCourse}
          name={
            selectedCourse
              ? `${selectedCourse.courseName} - ${formatYearLevel(yearLevel)} (${selectedCourse.assignments[0]?.frequency})`
              : ""
          }
          type="Assignments"
          onClose={() => {
            if (!isPending) {
              setSelectedCourse(null);
            }
          }}
          onConfirm={confirmRemoveCourse}
          isPending={isPending}
        />
      )}

    </Card>
  );
}