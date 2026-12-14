
import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ArrowRight, Clock3 } from "lucide-react-native";

import type { EventRecord } from "../types/records.types";
import {
  formatShortDate,
  getEventStats,
} from "../utils/records.helpers";
import { RecordStatus } from "./RecordStatus";
import { theme } from "@/utils/theme";

interface Props {
  event: EventRecord;
  onPress: () => void;
}

export function EventCard({ event, onPress }: Props) {
  const stats = getEventStats(event);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title} numberOfLines={1}>
            {event.title}
          </Text>

          <Text style={styles.date}>
            {formatShortDate(event.startDate)}
            {event.startDate !== event.endDate
              ? ` - ${formatShortDate(event.endDate)}`
              : ""}
          </Text>
        </View>

        <RecordStatus status={stats.status} />
      </View>

      <View style={styles.divider} />

      {/* Attendance */}
      <View style={styles.attendanceSection}>
        <View style={styles.attendanceHeader}>
          <Text style={styles.sectionLabel}>
            Attendance
          </Text>

          <Text style={styles.percentage}>
            {stats.percentage}%
          </Text>
        </View>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${stats.percentage}%` },
            ]}
          />
        </View>

        <Text style={styles.stampCount}>
          {stats.attended} of {stats.total} stamps completed
        </Text>
      </View>

      {/* Schedule */}
      <View style={styles.scheduleSection}>
        <View style={styles.scheduleItem}>
          <Clock3
            size={15}
            color={theme.textMuted}
            strokeWidth={1.8}
          />

          <View style={styles.scheduleInfo}>
            <Text style={styles.scheduleLabel}>
              Start Time
            </Text>
            <Text style={styles.scheduleValue}>
              {event.startTime ?? "Not available"}
            </Text>
          </View>
        </View>

        <View style={styles.scheduleItem}>
          <Clock3
            size={15}
            color={theme.textMuted}
            strokeWidth={1.8}
          />

          <View style={styles.scheduleInfo}>
            <Text style={styles.scheduleLabel}>
              End Time
            </Text>
            <Text style={styles.scheduleValue}>
              {event.endTime ?? "Not available"}
            </Text>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          View attendance details
        </Text>

        <ArrowRight
          size={15}
          color={theme.primary}
          strokeWidth={2}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.surface,
    borderRadius: 14,
    padding: 16,
    gap: 14,
  },
  pressed: {
    opacity: 0.75,
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  titleContainer: {
    flex: 1,
    gap: 5,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.text,
    letterSpacing: 0.1,
  },
  date: {
    fontSize: 12,
    color: theme.textMuted,
  },
  divider: {
    height: 1,
    backgroundColor: theme.border,
  },

  // Attendance
  attendanceSection: {
    gap: 8,
  },
  attendanceHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "500",
    color: theme.textMuted,
  },
  percentage: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.primary,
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
  stampCount: {
    fontSize: 11,
    color: theme.textMuted,
  },

  // Schedule
  scheduleSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    paddingVertical: 2,
  },
  scheduleItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  scheduleInfo: {
    flex: 1,
    gap: 3,
  },
  scheduleLabel: {
    fontSize: 10,
    fontWeight: "500",
    color: theme.textMuted,
  },
  scheduleValue: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.text,
  },

  // Footer
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },
  footerText: {
    fontSize: 11,
    fontWeight: "600",
    color: theme.primary,
  },
});
