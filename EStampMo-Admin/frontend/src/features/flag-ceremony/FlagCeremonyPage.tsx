
import { useState } from "react";
import {
  CalendarCheck,
  CalendarDays,
  Users,
} from "lucide-react";

import FlagCeremonyCard, {
  type FlagCeremonyCourseGroup,
} from "./components/FlagCeremonyCard";
import FlagCeremonyFilters from "./components/FlagCeremonyFilter";
import EditFlagCeremonyCourseDialog from "./components/EditFlagCeremonyAssignment";
import FlagCeremonySummaryCard from "./components/SummaryCard";
import FlagCeremonyDateConfig from "./components/FlagCeremonyDateConfig";

import { useGetCeremonySummary, useSectionAssignments } from "./hook/useFlagCeremony";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

const ACADEMIC_PERIOD_ID = 1;
const YEAR_LEVELS = [1, 2, 3, 4];

type Frequency = "WEEKLY" | "MONTHLY";

function getSemesterLabel(semester: number): string {
  const suffix =
    semester === 1
      ? "st"
      : semester === 2
        ? "nd"
        : semester === 3
          ? "rd"
          : "th";

  return `${semester}${suffix} Semester`;
}

export function FlagCeremonyPage() {
  const [filters, setFilters] = useState<Frequency>("WEEKLY");
  const [editingCourse, setEditingCourse] = useState<FlagCeremonyCourseGroup | null>(null);
  const [courseDialogOpen, setCourseDialogOpen] = useState(false);

  const { data: assignments = [], isLoading: assignmentLoading, isError: assignmentError } = useSectionAssignments(ACADEMIC_PERIOD_ID, filters);
  const { data: ceremonySummary } = useGetCeremonySummary(ACADEMIC_PERIOD_ID);

  const currentAssignment = assignments[0];

  const academicYear = currentAssignment?.academicYear ?? "No academic year";

  const semester = currentAssignment?.semester;

  const semesterLabel = semester
    ? getSemesterLabel(semester)
    : "No semester";

  const handleEditCourse = (course: FlagCeremonyCourseGroup) => {
    setEditingCourse(course);
    setCourseDialogOpen(true);
  };

  const handleCourseDialogChange = (open: boolean) => {
    setCourseDialogOpen(open);

    if (!open) {
      setEditingCourse(null);
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="dates" className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
              Flag Ceremony
            </h1>

            <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
              Manage attendance requirements and ceremony schedules.
            </p>
          </div>

          <TabsList className="grid h-10 w-full grid-cols-2 sm:w-auto">
            <TabsTrigger value="dates">
              Configure Dates
            </TabsTrigger>

            <TabsTrigger value="assignments">
              Assign Sections
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Summary */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <FlagCeremonySummaryCard
            label="Total Assigned Sections"
            value={ceremonySummary?.totalAssignedSections ?? 0}
            description="All active section assignments"
            icon={Users}
          />
          
          <FlagCeremonySummaryCard
            label="Weekly Sections"
            value={ceremonySummary?.weeklySections ?? 0}
            description="Sections assigned weekly"
            icon={CalendarCheck}
          />

          <FlagCeremonySummaryCard
            label="Monthly Sections"
            value={ceremonySummary?.monthlySections ?? 0}
            description="Sections assigned monthly"
            icon={CalendarDays}
          />

          <FlagCeremonySummaryCard
            label="Flag Ceremonies"
            value={`${ceremonySummary?.completedCeremonies ?? 0} / ${ceremonySummary?.totalCeremonies ?? 0}`}
            description="8 remaining this semester"
            icon={CalendarDays}
          />
        </div>

        {/* Configure Dates */}
        <TabsContent value="dates">
          <FlagCeremonyDateConfig />
        </TabsContent>

        {/* Assignments */}
        <TabsContent value="assignments" className="space-y-6">
          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                  Section Assignments
                </h2>

                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                  {assignments.length}{" "}
                  {assignments.length === 1
                    ? "assignment"
                    : "assignments"}{" "}
                  found
                </p>

                <p className="mt-1 text-xs text-stone-400">
                  {academicYear} · {semesterLabel}
                </p>
              </div>

              <FlagCeremonyFilters
                filters={filters}
                onChange={setFilters}
              />
            </div>

            {assignmentLoading && (
              <p className="text-sm text-stone-500 dark:text-stone-400">
                Loading assignments...
              </p>
            )}

            {assignmentError && (
              <p className="text-sm text-red-500">
                Unable to load assignments. Please try again.
              </p>
            )}

            <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
              {YEAR_LEVELS.map((yearLevel) => {
                const assignmentsForYearLevel = assignments.filter(
                  (assignment) => assignment.section.year_level === yearLevel,
                );

                return (
                  <FlagCeremonyCard
                    key={yearLevel}
                    yearLevel={yearLevel}
                    assignments={assignmentsForYearLevel}
                    academicYear={academicYear}
                    semester={semesterLabel}
                    onEditCourse={handleEditCourse}
                  />
                );
              })}
            </div>

          </div>
        </TabsContent>

      </Tabs>

      {courseDialogOpen && editingCourse && (
        <EditFlagCeremonyCourseDialog
          open={courseDialogOpen}
          course={editingCourse}
          academicPeriodId={ACADEMIC_PERIOD_ID}
          onOpenChange={handleCourseDialogChange}
        />
      )}
    </div>
  );
}
