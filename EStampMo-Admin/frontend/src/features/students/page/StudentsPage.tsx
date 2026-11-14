
import { useState } from "react";

import StudentFilters from "../components/StudentFilters";
import StudentTable from "../components/StudentsTable";
import { useGetStudents } from "../hooks/useStudents";
import {
  useGetAvailableCourses,
  useGetAvailableSections,
} from "@/features/flag-ceremony/hook/useFlagCeremony";

const ACADEMIC_PERIOD_ID = 1;

export function StudentsPage() {
  const [search, setSearch] = useState("");
  const [courseId, setCourseId] = useState("all");
  const [yearLevel, setYearLevel] = useState("all");
  const [sectionId, setSectionId] = useState("all");

  const selectedYearLevel =
    yearLevel === "all" ? 0 : Number(yearLevel);

  const {
    data: availableCourses = [],
    isLoading: coursesLoading,
  } = useGetAvailableCourses(
    ACADEMIC_PERIOD_ID,
    selectedYearLevel,
  );

  const isSelectedCourseAvailable =
    courseId === "all" ||
    coursesLoading ||
    availableCourses.some(
      (course) => String(course.id) === courseId,
    );

  const effectiveCourseId = isSelectedCourseAvailable
    ? courseId
    : "all";

  const selectedCourseId =
    effectiveCourseId === "all"
      ? 0
      : Number(effectiveCourseId);

  const {
    data: availableSections = [],
    isLoading: sectionsLoading,
  } = useGetAvailableSections(
    ACADEMIC_PERIOD_ID,
    selectedCourseId,
    selectedYearLevel,
  );

  const { data: students = [], isLoading } = useGetStudents({
    search,
    courseId: selectedCourseId || undefined,
    yearLevel: selectedYearLevel || undefined,
    sectionId:
      sectionId === "all" ? undefined : Number(sectionId),
  });

  const handleYearLevelChange = (value: string) => {
    setYearLevel(value);
    setSectionId("all");
  };

  const handleCourseChange = (value: string) => {
    setCourseId(value);
    setSectionId("all");
  };

  return (
	  <div className="space-y-5">
		  <div className="flex items-center justify-between gap-6">
			<div className="min-w-0">
				<h1 className="text-xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
					Manage Students
				</h1>

				<p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
					Manage registered students and their stamping records.
				</p>
			</div>

			<div className="shrink-0 rounded-xl border border-stone-200 bg-white px-4 py-2.5 shadow-sm dark:border-stone-800 dark:bg-stone-950">
				<p className="text-[10px] font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500">
					Total Students
				</p>

				<p className="mt-0.5 text-lg font-bold leading-none text-stone-900 dark:text-stone-100">
					{students.length.toLocaleString()}
				</p>
			</div>
		  </div>
		  
			<StudentFilters
				search={search}
				courseId={effectiveCourseId}
				yearLevel={yearLevel}
				sectionId={sectionId}
				courses={availableCourses}
				sections={availableSections}
				isCoursesLoading={coursesLoading}
				isSectionsLoading={sectionsLoading}
				onSearchChange={setSearch}
				onCourseChange={handleCourseChange}
				onYearLevelChange={handleYearLevelChange}
				onSectionChange={setSectionId}
			/>

			<StudentTable
				students={students}
				isLoading={isLoading}
			/>
    </div>
  );
}
