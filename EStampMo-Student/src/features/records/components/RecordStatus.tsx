import React from "react";
import { Text, View } from "react-native";
import { colors } from "../constants/recordsTheme";
import { styles } from "../constants/recordsStyles";

export function RecordStatus({ status }: { status: string }) {
  const statusColor = status === "Done" || status === "Completed"
    ? { text: colors.success, background: colors.successBackground }
    : status === "Partial"
      ? { text: colors.warning, background: "#422006" }
      : { text: colors.danger, background: colors.dangerBackground };

  return (
    <View style={[styles.statusBadge, { backgroundColor: statusColor.background }]}>
      <Text style={[styles.statusText, { color: statusColor.text }]}>{status}</Text>
    </View>
  );
}
