import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { theme } from "@/utils/theme";
import type { ProfileFieldProps } from "../types/profile.types";

export function ProfileField({
  label,
  value,
  placeholder,
  editable = true,
  error,
  onChangeText,
}: ProfileFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        value={value}
        placeholder={placeholder}
        placeholderTextColor={theme.textMuted}
        editable={editable}
        onChangeText={onChangeText}
        style={[
          styles.input,
          !editable && styles.disabledInput,
          error && styles.errorInput,
        ]}
        selectionColor={theme.primary}
        autoCapitalize="none"
      />

      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 7,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.textSub,
  },
  input: {
    height: 48,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.border,
    backgroundColor: theme.surface,
    color: theme.text,
    fontSize: 13,
    fontWeight: "500",
  },
  disabledInput: {
    backgroundColor: theme.card,
    color: theme.textMuted,
  },
  errorInput: {
    borderColor: "#EF4444",
  },
  errorText: {
    fontSize: 11,
    color: "#EF4444",
  },
});