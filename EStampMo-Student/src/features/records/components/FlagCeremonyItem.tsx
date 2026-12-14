
import React from "react";
import { Text, View, StyleSheet } from "react-native";

import type { FlagRecord } from "../types/records.types";
import {
  formatWeekday,
  getDate,
  monthNames,
} from "../utils/records.helpers";
import { styles } from "../constants/recordsStyles";
import { RecordStatus } from "./RecordStatus";
import { theme } from "@/utils/theme";

export function FlagCeremonyItem({
  record,
}: {
  record: FlagRecord;
}) {
  const date = getDate(record.date);

  return (
    <View style={styles.recordCard}>
      <View style={styles.dateBlock}>
        <Text style={localStyles.dateDay}>
          {date.getDate()}
        </Text>

        <Text style={styles.dateMonth}>
          {monthNames[date.getMonth()].slice(0, 3)}
        </Text>
      </View>

      <View style={styles.recordContent}>
        <Text style={styles.recordTitle}>
          Flag Ceremony
        </Text>

        <Text style={styles.recordSubtitle}>
          {formatWeekday(record.date)} · {record.startTime} - {record.endTime}
        </Text>

        {record.fine > 0 && (
          <Text style={styles.fineNote}>
            Fine: ₱{record.fine}
          </Text>
        )}
      </View>

      <RecordStatus
        status={record.status === "done" ? "Done" : "Absent"}
      />
    </View>
  );
}

const localStyles = StyleSheet.create({
  dateDay: {
    fontSize: 22,
    fontWeight: "700",
    color: theme.primary,
    lineHeight: 26,
  },
});
