import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Course {
  id: number;
  code: string;
}

interface Section {
  id: number;
  name: string;
}

interface StudentFiltersProps {
  search: string;
  courseId: string;
  yearLevel: string;
  sectionId: string;
  courses: Course[];
  sections: Section[];
  isCoursesLoading: boolean;
  isSectionsLoading: boolean;
  onSearchChange: (value: string) => void;
  onCourseChange: (value: string) => void;
  onYearLevelChange: (value: string) => void;
  onSectionChange: (value: string) => void;
}

const yearLevels = [
  { value: "1", label: "1st Year" },
  { value: "2", label: "2nd Year" },
  { value: "3", label: "3rd Year" },
  { value: "4", label: "4th Year" },
];

export default function StudentFilters({
  search,
  courseId,
  yearLevel,
  sectionId,
  courses,
  sections,
  isCoursesLoading,
  isSectionsLoading,
  onSearchChange,
  onCourseChange,
  onYearLevelChange,
  onSectionChange,
}: StudentFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative min-w-0 flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />

        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search students..."
          className="h-10 border-stone-200 bg-white pl-9 text-sm shadow-none dark:border-stone-800 dark:bg-stone-950"
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:flex">
        <Select value={yearLevel} onValueChange={onYearLevelChange}>
          <SelectTrigger className="h-10 w-full sm:w-[145px]">
            <SelectValue placeholder="All Years" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All Years</SelectItem>

            {yearLevels.map((year) => (
              <SelectItem key={year.value} value={year.value}>
                {year.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={courseId}
          onValueChange={onCourseChange}
          disabled={yearLevel === "all" || isCoursesLoading}
        >
          <SelectTrigger className="h-10 w-full sm:w-[170px]">
            <SelectValue
              placeholder={
                isCoursesLoading ? "Loading courses..." : "All Courses"
              }
            />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All Courses</SelectItem>

            {courses.map((course) => (
              <SelectItem key={course.id} value={String(course.id)}>
                {course.code}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={sectionId}
          onValueChange={onSectionChange}
          disabled={courseId === "all" || isSectionsLoading}
        >
          <SelectTrigger className="h-10 w-full sm:w-[145px]">
            <SelectValue
              placeholder={
                isSectionsLoading ? "Loading sections..." : "All Sections"
              }
            />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All Sections</SelectItem>

            {sections.map((section) => (
              <SelectItem key={section.id} value={String(section.id)}>
                {section.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}