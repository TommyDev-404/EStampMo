
export type FlagCeremonyFrequency = "WEEKLY" | "MONTHLY";

export type AvailableFlagCeremonySection = {
  id: number;
  name: string;
  year_level: number;
  course_id: number;
};

export type AvailableFlagCeremonyCourse = {
  id: number;
  name: string;
  code: string;
  sections: AvailableFlagCeremonySection[];
};

export type AvailableFlagCeremonyCourses = AvailableFlagCeremonyCourse[];

export type SectionOption = {
  id: number;
  name: string;
  year_level: number;
  course_id: number;
  course: {
    id: number;
    name: string;
    code: string;
  };
};

export type AcademicSection = SectionOption;

export type FlagCeremonyAssignment = {
  id: number;
  sectionId: number;
  frequency: FlagCeremonyFrequency;
  academicYear: string;
  semester: number;
  effectiveFrom: string;
  effectiveUntil: string | null;
  isActive: boolean;
  createdAt: string;
};

export type CreateFlagCeremonyAssignmentInput = {
  sectionIds: number[];
  frequency: FlagCeremonyFrequency;
  academicYear: number;
  semester: number;
  effectiveFrom: string;
  effectiveUntil: string | null;
};

export type CreateCeremonyDatesPayload = {
  academic_period_id: number;
  ceremony_dates: string[];
};

export type CreateCeremonyAssignmentsPayload = {
  academic_period_id: number;
  section_ids: number[];
  frequency: FlagCeremonyFrequency;
};

export function formatYearLevel(yearLevel: number): string {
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

export type FlagCeremonyAssignmentView = {
  id: number;
  academicYear: string;
  semester: number;
  frequency: FlagCeremonyFrequency;
  isActive: boolean;
  effectiveFrom: string;
  effectiveUntil: string | null;
  createdAt: string;
  section: SectionOption;
};

export type UpdateCeremonyAssignmentsPayload = {
  academic_period_id: number;
  course_id: number;
  year_level: number;
  assignments: {
    section_id: number;
    frequency: "WEEKLY" | "MONTHLY";
  }[];
};

export interface FlagCeremonySummary {
  totalAssignedSections: number;
  weeklySections: number;
  monthlySections: number;
  completedCeremonies: number;
  totalCeremonies: number;
  remainingCeremonies: number;
}