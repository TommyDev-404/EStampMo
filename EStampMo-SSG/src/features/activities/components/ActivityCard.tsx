import React, { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ChevronDown, Clock3, MapPin } from "lucide-react-native";
import { theme } from "@/features/utils/theme";
import { Activity } from "../types/ActivityType";

interface ActivityCardProps {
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
  const sameYear = start.getFullYear() === end.getFullYear();

  if (sameYear) {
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

  if (today >= start && today <= end) {
    return "Today";
  }

  if (difference === 1) {
    return "Tomorrow";
  }

  if (difference > 1) {
    return `${difference} days to go`;
  }

  if (daysSinceEnd === 1) {
    return "Ended yesterday";
  }

  return "Event ended";
}

export default function ActivityCard({ activity }: ActivityCardProps) {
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

  const colors = {
    bg: theme.primaryLight,
    text: theme.primary,
    dot: theme.primary,
  };

  return (
    <Pressable
      onPress={() => setExpanded((value) => !value)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.main}>
        <View style={[styles.dateBox, { backgroundColor: colors.bg }]}>
          <Text style={[styles.month, { color: colors.text }]}>{month}</Text>
          <Text style={[styles.day, { color: colors.text }]}>{day}</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.name} numberOfLines={2}>
            {activity.name}
          </Text>

          <View style={styles.locationRow}>
            <MapPin
              size={13}
              color={theme.textMuted}
              strokeWidth={2}
            />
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
                countdown === "Event ended" && styles.endedCountdown,
              ]}
            >
              {countdown}
            </Text>
          </View>

          <View style={styles.categoryRow}>
            <View
              style={[
                styles.dot,
                { backgroundColor: colors.dot },
              ]}
            />
            <View
              style={[
                styles.categoryBadge,
                { backgroundColor: colors.bg },
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  { color: colors.text },
                ]}
              >
                {activity.category}
              </Text>
            </View>
          </View>
        </View>

        <ChevronDown
          size={18}
          color={theme.textMuted}
          strokeWidth={2}
          style={expanded && styles.chevronExpanded}
        />
      </View>

      {expanded && (
        <View style={styles.details}>
          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Event Date</Text>
            <Text style={styles.infoValue}>{dateRange}</Text>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoLabelRow}>
              <Clock3
                size={13}
                color={theme.textMuted}
                strokeWidth={2}
              />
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
            <Text style={styles.totalStamps}>
              {totalStamps} stamps
            </Text>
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
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 10,
    padding: 12,
    borderRadius: 16,
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
  },
  pressed: {
    opacity: 0.88,
  },
  main: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  dateBox: {
    width: 48,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  month: {
    fontSize: 10,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  day: {
    marginTop: 1,
    fontSize: 19,
    fontWeight: "900",
  },
  content: {
    flex: 1,
    minWidth: 0,
    marginLeft: 11,
    marginRight: 6,
  },
  name: {
    fontSize: 13,
    fontWeight: "800",
    color: theme.text,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 5,
  },
  location: {
    flex: 1,
    fontSize: 10,
    fontWeight: "500",
    color: theme.textMuted,
  },
  dateRow: {
    marginTop: 5,
  },
  until: {
    fontSize: 9,
    fontWeight: "600",
    color: theme.textMuted,
  },
  countdown: {
    marginTop: 3,
    fontSize: 9,
    fontWeight: "800",
    color: theme.primary,
  },
  todayCountdown: {
    color: "#16A34A",
  },
  tomorrowCountdown: {
    color: "#D97706",
  },
  endedCountdown: {
    color: theme.textMuted,
  },
  categoryRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 7,
    gap: 5,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 999,
  },
  categoryBadge: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: 8,
    fontWeight: "800",
  },
  chevronExpanded: {
    transform: [{ rotate: "180deg" }],
  },
  details: {
    marginTop: 11,
  },
  divider: {
    height: 1,
    marginBottom: 11,
    backgroundColor: theme.border,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 9,
  },
  infoLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  infoLabel: {
    fontSize: 9,
    fontWeight: "600",
    color: theme.textMuted,
  },
  infoValue: {
    fontSize: 9,
    fontWeight: "800",
    color: theme.text,
  },
  fineValue: {
    fontSize: 9,
    fontWeight: "800",
    color: "#DC2626",
  },
  stampHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
    marginBottom: 8,
  },
  stampTitle: {
    fontSize: 10,
    fontWeight: "800",
    color: theme.text,
  },
  totalStamps: {
    fontSize: 9,
    fontWeight: "800",
    color: theme.primary,
  },
  sessionCard: {
    marginBottom: 7,
    padding: 10,
    borderRadius: 11,
    backgroundColor: theme.bg,
    borderWidth: 1,
    borderColor: theme.border,
  },
  sessionTitle: {
    marginBottom: 7,
    fontSize: 9,
    fontWeight: "800",
    color: theme.text,
  },
  sessionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sessionLabel: {
    marginBottom: 2,
    fontSize: 8,
    fontWeight: "500",
    color: theme.textMuted,
  },
  sessionValue: {
    fontSize: 10,
    fontWeight: "800",
    color: theme.text,
  },
});