import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { theme } from "@/utils/theme";
import type { PersonalInformationProps } from "../types/profile.types";
import { ProfileField } from "./ProfileField";

export function PersonalInformation({
  fullName,
  studentId,
  email,
  errors,
  onFullNameChange,
  onEmailChange,
}: PersonalInformationProps) {
  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.title}>Personal Information</Text>
        <Text style={styles.subtitle}>
          Your basic student account details.
        </Text>
      </View>

      <ProfileField
        label="Full Name"
        value={fullName}
        placeholder="Enter your full name"
        onChangeText={onFullNameChange}
        error={errors?.fullName}
      />

      <ProfileField
        label="Student ID"
        value={studentId}
        placeholder="Student ID"
        editable={false}
      />

      <ProfileField
        label="Email Address"
        value={email}
        placeholder="Enter your email address"
        onChangeText={onEmailChange}
        error={errors?.email}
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