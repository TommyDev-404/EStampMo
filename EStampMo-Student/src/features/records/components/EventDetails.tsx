
import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ArrowLeft } from "lucide-react-native";

import type { EventRecord } from "../types/records.types";
import { formatDate } from "../utils/records.helpers";
import { RecordStatus } from "./RecordStatus";
import { theme } from "@/utils/theme";

interface Props {
  event: EventRecord;
  onBack: () => void;
}

export function EventDetails({ event, onBack }: Props) {
  const formatEventDateRange = () => {
    const startDate = new Date(event.startDate);
    const endDate = new Date(event.endDate);

    const sameYear = startDate.getFullYear() === endDate.getFullYear();
    const sameMonth =
      sameYear && startDate.getMonth() === endDate.getMonth();

    if (sameMonth) {
      const month = startDate.toLocaleDateString("en-US", {
        month: "short",
      });

      return `${month} ${startDate.getDate()} – ${month} ${endDate.getDate()}, ${endDate.getFullYear()}`;
    }

    const endOptions: Intl.DateTimeFormatOptions = {
      month: "short",
      day: "numeric",
      year: "numeric",
    };

    const startOptions: Intl.DateTimeFormatOptions = {
      month: "short",
      day: "numeric",
      year: sameYear ? undefined : "numeric",
    };

    const start = startDate.toLocaleDateString("en-US", startOptions);
    const end = endDate.toLocaleDateString("en-US", endOptions);

    return `${start} – ${end}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.pressed,
          ]}
          onPress={onBack}
          hitSlop={8}
        >
          <ArrowLeft size={19} color={theme.text} />
        </Pressable>

        <View style={styles.eventInfo}>
          <Text style={styles.eventTitle} numberOfLines={1}>
            {event.title}
          </Text>
          <Text style={styles.eventDate}>
            {formatEventDateRange()}
          </Text>
        </View>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {event.days.map((day, index) => {
          const dayAttended = day.stamps.filter(
            (stamp) => stamp.status === "present",
          ).length;

          const totalStamps = day.stamps.length;

          const dayStatus =
            dayAttended === totalStamps
              ? "Completed"
              : dayAttended === 0
                ? "Absent"
                : "Partial";

          return (
            <View key={day.id} style={styles.dayCard}>
              <View style={styles.dayHeader}>
                <View style={styles.dayInfo}>
                  <Text style={styles.dayTitle}>
                    Day {index + 1}
                  </Text>
                  <Text style={styles.dayDate}>
                    {formatDate(day.date)}
                  </Text>
                </View>

                <View style={styles.statusContainer}>
                  <RecordStatus status={dayStatus} />
                  <Text style={styles.stampCount}>
                    {dayAttended}/{totalStamps} stamps
                  </Text>
                </View>
              </View>

              <View style={styles.dayDivider} />

              <View style={styles.stampGrid}>
                {day.stamps.map((stamp) => {
                  const isPresent = stamp.status === "present";

                  return (
                    <View key={stamp.id} style={styles.stampItem}>
                      <View
                        style={[
                          styles.stampProgress,
                          {
                            backgroundColor: isPresent
                              ? theme.primary
                              : theme.error,
                          },
                        ]}
                      />

                      <Text
                        style={[
                          styles.stampTime,
                          !isPresent && styles.absentTime,
                        ]}
                        numberOfLines={1}
                      >
                        {stamp.time ?? "—"}
                      </Text>

                      <Text
                        style={styles.stampLabel}
                        numberOfLines={2}
                      >
                        {stamp.label}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 0,
    gap: 18,
  },
  pressed: {
    opacity: 0.65,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 42,
  },
  backButton: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: theme.elevated,
    borderRadius: 5,
  },
  eventInfo: {
    flex: 1,
    alignItems: "center",
    gap: 3,
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.text,
    letterSpacing: -0.2,
    textAlign: "center",
  },
  eventDate: {
    fontSize: 11,
    fontWeight: "500",
    color: theme.textMuted,
    textAlign: "center",
  },
  headerSpacer: {
    width: 34,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    gap: 14,
    paddingBottom: 32,
  },
  dayCard: {
    backgroundColor: theme.surface,
    borderRadius: 14,
    padding: 15,
    gap: 14,
  },
  dayHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  dayInfo: {
    flex: 1,
    gap: 4,
  },
  dayTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.text,
  },
  dayDate: {
    fontSize: 11,
    color: theme.textMuted,
  },
  statusContainer: {
    alignItems: "flex-end",
    gap: 5,
  },
  stampCount: {
    fontSize: 10,
    fontWeight: "600",
    color: theme.textMuted,
    fontVariant: ["tabular-nums"],
  },
  dayDivider: {
    height: 1,
    backgroundColor: theme.border,
  },
  stampGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  stampItem: {
    flex: 1,
    minWidth: 0,
    gap: 7,
  },
  stampProgress: {
    width: "100%",
    height: 4,
    borderRadius: 4,
  },
  stampTime: {
    fontSize: 11,
    fontWeight: "600",
    color: theme.text,
    fontVariant: ["tabular-nums"],
  },
  absentTime: {
    color: theme.textMuted,
  },
  stampLabel: {
    fontSize: 10,
    fontWeight: "500",
    color: theme.textMuted,
    lineHeight: 14,
  },
});
