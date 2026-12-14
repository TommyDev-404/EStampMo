
import React, { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  ChevronDown,
  ChevronUp,
  Clock3,
  MapPin,
} from "lucide-react-native";

import { theme } from "@/utils/theme";
import { Activity } from "../types/ActivityType";

interface EventCardProps {
  activity: Activity;
}

function parseDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatDate(date: string) {
  return parseDate(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getDateParts(date: string) {
  const parsed = parseDate(date);

  return {
    month: parsed.toLocaleDateString("en-US", { month: "short" }),
    day: parsed.getDate().toString(),
  };
}

function getDateRange(startDate: string, endDate: string) {
  if (startDate === endDate) {
    return formatDate(startDate);
  }

  const start = parseDate(startDate);
  const end = parseDate(endDate);

  if (start.getFullYear() === end.getFullYear()) {
    return `${start.toLocaleDateString("en-US", {
      month: "short",
    })} ${start.getDate()} - ${end.toLocaleDateString("en-US", {
      month: "short",
    })} ${end.getDate()}, ${end.getFullYear()}`;
  }

  return `${formatDate(startDate)} - ${formatDate(endDate)}`;
}

function getDuration(startDate: string, endDate: string) {
  const start = parseDate(startDate);
  const end = parseDate(endDate);

  const difference = Math.round(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );

  return difference + 1;
}

function getCountdown(startDate: string, endDate: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const start = parseDate(startDate);
  const end = parseDate(endDate);

  const difference = Math.round(
    (start.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  const daysSinceEnd = Math.round(
    (today.getTime() - end.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (today >= start && today <= end) return "Today";
  if (difference === 1) return "Tomorrow";
  if (difference > 1) return `${difference} days to go`;
  if (daysSinceEnd === 1) return "Ended yesterday";

  return "Event ended";
}

export default function EventCard({ activity }: EventCardProps) {
  const [expanded, setExpanded] = useState(false);

  const { month, day } = useMemo(
    () => getDateParts(activity.startDate),
    [activity.startDate]
  );

  const dateRange = useMemo(
    () => getDateRange(activity.startDate, activity.endDate),
    [activity.startDate, activity.endDate]
  );

  const duration = useMemo(
    () => getDuration(activity.startDate, activity.endDate),
    [activity.startDate, activity.endDate]
  );

  const countdown = useMemo(
    () => getCountdown(activity.startDate, activity.endDate),
    [activity.startDate, activity.endDate]
  );

  const hasMorningStamps = Boolean(
    activity.stamps.morningIn || activity.stamps.morningOut
  );

  const hasAfternoonStamps = Boolean(
    activity.stamps.afternoonIn || activity.stamps.afternoonOut
  );

  const totalStamps = Object.values(activity.stamps).filter(Boolean).length;

  return (
    <View style={styles.card}>
      <Pressable
        onPress={() => setExpanded((previous) => !previous)}
        style={({ pressed }) => [
          styles.main,
          pressed && styles.pressed,
        ]}
      >
        <View style={styles.dateBox}>
          <Text style={styles.day}>{day}</Text>
          <Text style={styles.month}>{month}</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.name} numberOfLines={2}>
            {activity.name}
          </Text>

          <View style={styles.locationRow}>
            <MapPin size={14} color={theme.textMuted} strokeWidth={2} />
            <Text style={styles.location} numberOfLines={1}>
              {activity.location}
            </Text>
          </View>

          <View style={styles.dateRow}>
            <Text style={styles.until}>
              {dateRange}
              {duration > 1 ? ` · ${duration} days` : ""}
            </Text>

            <Text
              style={[
                styles.countdown,
                countdown === "Today" && styles.todayCountdown,
                countdown === "Tomorrow" && styles.tomorrowCountdown,
                (countdown === "Event ended" ||
                  countdown === "Ended yesterday") &&
                  styles.endedCountdown,
              ]}
            >
              {countdown}
            </Text>
          </View>
        </View>

        <View style={styles.chevronContainer}>
          {expanded ? (
            <ChevronUp
              size={19}
              color={theme.textMuted}
              strokeWidth={2}
            />
          ) : (
            <ChevronDown
              size={19}
              color={theme.textMuted}
              strokeWidth={2}
            />
          )}
        </View>
      </Pressable>

      {expanded && (
        <View style={styles.details}>
          <View style={styles.detailsDivider} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Event Date</Text>
            <Text style={styles.infoValue}>{dateRange}</Text>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoLabelRow}>
              <Clock3 size={14} color={theme.textMuted} strokeWidth={2} />
              <Text style={styles.infoLabel}>Event Time</Text>
            </View>

            <Text style={styles.infoValue}>
              {activity.startTime} - {activity.endTime}
            </Text>
          </View>

          {duration > 1 && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Duration</Text>
              <Text style={styles.infoValue}>{duration} days</Text>
            </View>
          )}

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Fine</Text>
            <Text style={styles.fineValue}>
              ₱{activity.fine.toFixed(2)}
            </Text>
          </View>

          <View style={styles.stampHeader}>
            <Text style={styles.stampTitle}>Stamping Details</Text>
            <Text style={styles.totalStamps}>{totalStamps} stamps</Text>
          </View>

          {hasMorningStamps && (
            <View style={styles.sessionCard}>
              <Text style={styles.sessionTitle}>Morning</Text>

              <View style={styles.sessionRow}>
                <View>
                  <Text style={styles.sessionLabel}>Stamp In</Text>
                  <Text style={styles.sessionValue}>
                    {activity.stamps.morningIn ?? "--"}
                  </Text>
                </View>

                <View>
                  <Text style={styles.sessionLabel}>Stamp Out</Text>
                  <Text style={styles.sessionValue}>
                    {activity.stamps.morningOut ?? "--"}
                  </Text>
                </View>
              </View>
            </View>
          )}

          {hasAfternoonStamps && (
            <View style={styles.sessionCard}>
              <Text style={styles.sessionTitle}>Afternoon</Text>

              <View style={styles.sessionRow}>
                <View>
                  <Text style={styles.sessionLabel}>Stamp In</Text>
                  <Text style={styles.sessionValue}>
                    {activity.stamps.afternoonIn ?? "--"}
                  </Text>
                </View>

                <View>
                  <Text style={styles.sessionLabel}>Stamp Out</Text>
                  <Text style={styles.sessionValue}>
                    {activity.stamps.afternoonOut ?? "--"}
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>
      )}

      <View style={styles.separator} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "transparent",
  },
  main: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 16,
  },
  pressed: {
    opacity: 0.75,
  },
  dateBox: {
    width: 52,
    height: 58,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: theme.surface,
  },
  day: {
    fontSize: 22,
    fontWeight: "900",
    color: theme.primary,
    lineHeight: 25,
  },
  month: {
    marginTop: 2,
    fontSize: 11,
    fontWeight: "700",
    color: theme.textMuted,
    textTransform: "uppercase",
  },
  content: {
    flex: 1,
    minWidth: 0,
    marginLeft: 13,
    marginRight: 8,
  },
  name: {
    fontSize: 15,
    fontWeight: "800",
    color: theme.text,
    lineHeight: 21,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 7,
  },
  location: {
    flex: 1,
    fontSize: 12,
    fontWeight: "500",
    color: theme.textMuted,
  },
  dateRow: {
    marginTop: 8,
  },
  until: {
    fontSize: 11,
    fontWeight: "600",
    color: theme.textSub,
  },
  countdown: {
    marginTop: 5,
    fontSize: 11,
    fontWeight: "700",
    color: theme.primary,
  },
  todayCountdown: {
    color: theme.success,
  },
  tomorrowCountdown: {
    color: theme.warning,
  },
  endedCountdown: {
    color: theme.textMuted,
  },
  chevronContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 3,
  },
  details: {
    marginTop: 0,
    marginBottom: 16,
    paddingLeft: 65,
  },
  detailsDivider: {
    height: 1,
    marginBottom: 14,
    backgroundColor: theme.border,
    opacity: 0.65,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
    gap: 10,
  },
  infoLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.textMuted,
  },
  infoValue: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.text,
    textAlign: "right",
  },
  fineValue: {
    fontSize: 12,
    fontWeight: "800",
    color: theme.error,
  },
  stampHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
    marginBottom: 10,
  },
  stampTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: theme.text,
  },
  totalStamps: {
    fontSize: 11,
    fontWeight: "700",
    color: theme.primary,
  },
  sessionCard: {
    marginBottom: 9,
    padding: 12,
    borderRadius: 10,
    backgroundColor: theme.surface,
  },
  sessionTitle: {
    marginBottom: 9,
    fontSize: 12,
    fontWeight: "800",
    color: theme.text,
  },
  sessionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sessionLabel: {
    marginBottom: 4,
    fontSize: 11,
    fontWeight: "500",
    color: theme.textMuted,
  },
  sessionValue: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.textSub,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.border,
    opacity: 0.65,
  },
});
