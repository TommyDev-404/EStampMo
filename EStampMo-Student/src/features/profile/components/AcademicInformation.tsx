import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { BookOpen, GraduationCap, Layers } from "lucide-react-native";

import { theme } from "@/utils/theme";
import BottomSheetSelector from "../../auth/components/BottomSheetSelector";

import type { AcademicInformationProps } from "../types/profile.types";

export function AcademicInformation({
  course,
  yearLevel,
  section,
  courses,
  yearLevels,
  sections,
  errors,
  onCourseChange,
  onYearLevelChange,
  onSectionChange,
}: AcademicInformationProps) {
  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.title}>Academic Information</Text>
        <Text style={styles.subtitle}>
          Manage your current course and enrollment details.
        </Text>
      </View>

      <BottomSheetSelector
        label="Course"
        subtitle="Select your current course"
        placeholder="Select course"
        value={course}
        options={courses}
        onSelect={onCourseChange}
        error={errors?.course}
        icon={<BookOpen size={17} color={theme.textSub} />}
      />

      <BottomSheetSelector
        label="Year Level"
        subtitle="Select your current year level"
        placeholder="Select year level"
        value={yearLevel}
        options={yearLevels}
        onSelect={onYearLevelChange}
        error={errors?.yearLevel}
        icon={<GraduationCap size={17} color={theme.textSub} />}
      />

      <BottomSheetSelector
        label="Section"
        subtitle="Select your current section"
        placeholder="Select section"
        value={section}
        options={sections}
        onSelect={onSectionChange}
        error={errors?.section}
        icon={<Layers size={17} color={theme.textSub} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  heading: {
    gap: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    color: theme.text,
  },
  subtitle: {
    fontSize: 11,
    color: theme.textMuted,
  },
});