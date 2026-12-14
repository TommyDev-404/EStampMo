
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { theme } from "@/utils/theme";

interface Props {
  attended: number;
  total: number;
  fines: number;
}

export function AttendanceSummary({
  attended,
  total,
  fines,
}: Props) {
  const percentage = total
    ? Math.round((attended / total) * 100)
    : 0;

  return (
    <View style={styles.container}>
      <View style={styles.attendanceCard}>
        <Text style={styles.cardLabel}>Attendance</Text>

        <View style={styles.valueRow}>
          <Text style={styles.attendanceValue}>
            {attended}
            <Text style={styles.totalValue}> / {total}</Text>
          </Text>

          <Text style={styles.percentage}>{percentage}%</Text>
        </View>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${percentage}%` },
            ]}
          />
        </View>

        <Text style={styles.description}>Attendance rate</Text>
      </View>

      <View style={styles.fineCard}>
        <Text style={styles.cardLabel}>Total Fines</Text>

        <Text style={styles.fineValue}>
          ₱{fines.toLocaleString("en-PH")}
        </Text>

        <Text style={styles.description}>
          Outstanding record fines
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 10,
  },
  attendanceCard: {
    flex: 1,
    backgroundColor: theme.surface,
    borderRadius: 12,
    padding: 13,
    gap: 7,
  },
  fineCard: {
    flex: 1,
    backgroundColor: theme.surface,
    borderRadius: 12,
    padding: 13,
    justifyContent: "space-between",
    gap: 7,
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: theme.textMuted,
  },
  valueRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  attendanceValue: {
    fontSize: 21,
    fontWeight: "700",
    color: theme.text,
    letterSpacing: -0.5,
  },
  totalValue: {
    fontSize: 15,
    fontWeight: "500",
    color: theme.textMuted,
  },
  percentage: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.accent,
  },
  progressTrack: {
    height: 5,
    backgroundColor: theme.elevated,
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: theme.primary,
    borderRadius: 10,
  },
  fineValue: {
    fontSize: 21,
    fontWeight: "700",
    color: theme.error,
    letterSpacing: -0.5,
  },
  description: {
    fontSize: 10,
    fontWeight: "500",
    color: theme.textMuted,
  },
});
