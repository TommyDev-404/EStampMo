
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  ChevronDown,
  ChevronUp,
  Check,
  Clock3,
  Cloud,
  CloudUpload,
  UserRound,
} from "lucide-react-native";
import { EaseView } from "react-native-ease";

import type {
  StampStatus,
  UnsyncedRecordItemProps,
} from "../types/stampingTypes";

const COLORS = {
  text: "#1C1917",
  secondary: "#78716C",
  muted: "#A8A29E",
  background: "#FAFAF9",
  surface: "#FFFFFF",
  border: "#E7E5E4",
  stone: "#F5F5F4",
  dark: "#292524",
  darkSecondary: "#44403C",
  pending: "#A16207",
  pendingBackground: "#FEFCE8",
  pendingBorder: "#FDE68A",
};

function formatYear(year: number | null): string {
  if (year == null) return "";

  const suffix =
    year % 100 >= 11 && year % 100 <= 13
      ? "th"
      : year % 10 === 1
        ? "st"
        : year % 10 === 2
          ? "nd"
          : year % 10 === 3
            ? "rd"
            : "th";

  return `${year}${suffix} Year`;
}

function formatStampingType(
  type: UnsyncedRecordItemProps["record"]["type"],
) {
  return type === "event" ? "Event Stamping" : "Flag Ceremony";
}

export default function UnsyncedRecordItem({
  record,
  index,
}: UnsyncedRecordItemProps) {
  const [expanded, setExpanded] = useState(false);

  const isFlagCeremony = record.type === "flag_ceremony";

  const pendingCount = record.sessions.filter(
    (session) => session.status === "pending",
  ).length;

  const recordedCount = record.sessions.filter(
    (session) => session.status !== "not_stamped",
  ).length;

  const stampTime = record.sessions.find(
    (session) => session.time !== null,
  )?.time;

  const flagStatus =
    record.sessions.find((session) => session.time !== null)?.status ??
    "not_stamped";

  const studentDetails = [
    record.course,
    formatYear(record.year),
    record.section,
  ]
    .filter((value) => Boolean(value?.trim()))
    .join(" · ");

  return (
    <EaseView
      initialAnimate={{ opacity: 0, translateY: 8 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{
        type: "timing",
        duration: 280 + index * 35,
        easing: "easeOut",
      }}
    >
      <View style={styles.card}>
        <Pressable
          style={({ pressed }) => [
            styles.header,
            pressed && styles.pressed,
          ]}
          onPress={() => setExpanded((previous) => !previous)}
          accessibilityRole="button"
          accessibilityLabel={`${record.studentName}, ${
            expanded ? "collapse" : "expand"
          } stamping details`}
          accessibilityState={{ expanded }}
        >
          <View style={styles.avatar}>
            <UserRound
              size={20}
              color={COLORS.darkSecondary}
              strokeWidth={1.8}
            />
          </View>

          <View style={styles.headerInfo}>
            <Text style={styles.name} numberOfLines={1}>
              {record.studentName}
            </Text>

            <Text style={styles.studentDetails} numberOfLines={2}>
              {studentDetails || "Student information unavailable"}
            </Text>

            <Text style={styles.studentId} numberOfLines={1}>
              {record.studentId} · {record.timestamp}
            </Text>
          </View>

          <View style={styles.headerRight}>
            <View
              style={[
                styles.typeBadge,
                isFlagCeremony
                  ? styles.flagCeremonyBadge
                  : styles.eventBadge,
              ]}
            >
              <Text style={styles.typeBadgeText}>
                {formatStampingType(record.type)}
              </Text>
            </View>

            <View style={styles.chevron}>
              {expanded ? (
                <ChevronUp
                  size={17}
                  color={COLORS.secondary}
                  strokeWidth={2}
                />
              ) : (
                <ChevronDown
                  size={17}
                  color={COLORS.secondary}
                  strokeWidth={2}
                />
              )}
            </View>
          </View>
        </Pressable>

        {expanded && (
          <View style={styles.details}>
            <View style={styles.divider} />

            {isFlagCeremony ? (
              <View style={styles.stampTimeContainer}>
                <View style={styles.stampTimeIcon}>
                  <Clock3
                    size={17}
                    color={COLORS.darkSecondary}
                    strokeWidth={1.8}
                  />
                </View>

                <View style={styles.stampTimeInfo}>
                  <Text style={styles.stampTimeLabel}>Stamp Time</Text>
                  <Text style={styles.stampTimeValue}>
                    {stampTime ?? "Not stamped"}
                  </Text>
                </View>

                <StatusBadge status={flagStatus} />
              </View>
            ) : (
              <>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>
                    Stamping Activity
                  </Text>

                  <Text style={styles.sectionCount}>
                    {recordedCount}/4 recorded
                  </Text>
                </View>

                {record.sessions.map((session, sessionIndex) => (
                  <View
                    key={session.label}
                    style={[
                      styles.session,
                      sessionIndex < record.sessions.length - 1 &&
                        styles.sessionSpacing,
                    ]}
                  >
                    <View style={styles.sessionIndicator}>
                      <View
                        style={[
                          styles.timelineDot,
                          session.status === "synced" && styles.syncedDot,
                          session.status === "pending" && styles.pendingDot,
                          session.status === "not_stamped" &&
                            styles.notStampedDot,
                        ]}
                      />

                      {sessionIndex < record.sessions.length - 1 && (
                        <View style={styles.timelineLine} />
                      )}
                    </View>

                    <View style={styles.sessionInfo}>
                      <Text
                        style={[
                          styles.sessionLabel,
                          session.status === "not_stamped" &&
                            styles.notStampedLabel,
                        ]}
                      >
                        {session.label}
                      </Text>

                      <Text
                        style={[
                          styles.sessionTime,
                          session.status === "not_stamped" &&
                            styles.notStampedTime,
                        ]}
                      >
                        {session.time ?? "Not stamped"}
                      </Text>
                    </View>

                    <StatusBadge status={session.status} />
                  </View>
                ))}
              </>
            )}

            <View style={styles.footer}>
              <View style={styles.footerIcon}>
                {pendingCount > 0 ? (
                  <CloudUpload
                    size={15}
                    color={COLORS.pending}
                    strokeWidth={1.9}
                  />
                ) : (
                  <Cloud
                    size={15}
                    color={COLORS.darkSecondary}
                    strokeWidth={1.9}
                  />
                )}
              </View>

              <View style={styles.footerInfo}>
                <Text style={styles.footerTitle}>
                  {pendingCount > 0
                    ? "Waiting to sync"
                    : "Everything is synced"}
                </Text>

                <Text style={styles.footerDescription}>
                  {pendingCount > 0
                    ? `${pendingCount} stamping ${
                        pendingCount === 1 ? "action" : "actions"
                      } need to be uploaded`
                    : "All recorded stamps are uploaded"}
                </Text>
              </View>
            </View>
          </View>
        )}
      </View>
    </EaseView>
  );
}

function StatusBadge({ status }: { status: StampStatus }) {
  if (status === "not_stamped") {
    return (
      <View style={styles.notStampedBadge}>
        <Text style={styles.notStampedBadgeText}>Not stamped</Text>
      </View>
    );
  }

  const synced = status === "synced";

  return (
    <View
      style={[
        styles.statusBadge,
        synced ? styles.syncedBadge : styles.pendingSessionBadge,
      ]}
    >
      {synced ? (
        <Check
          size={11}
          color={COLORS.darkSecondary}
          strokeWidth={2.5}
        />
      ) : (
        <Clock3
          size={11}
          color={COLORS.pending}
          strokeWidth={2}
        />
      )}

      <Text
        style={[
          styles.statusText,
          synced ? styles.syncedText : styles.pendingSessionText,
        ]}
      >
        {synced ? "Synced" : "Pending"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },
  header: {
    minHeight: 82,
    paddingHorizontal: 14,
    paddingVertical: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  pressed: {
    backgroundColor: COLORS.background,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.stone,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  headerInfo: {
    flex: 1,
    minWidth: 0,
    gap: 3,
  },
  name: {
    fontSize: 13,
    lineHeight: 17,
    fontWeight: "700",
    color: COLORS.text,
    letterSpacing: -0.2,
  },
  studentDetails: {
    fontSize: 10,
    lineHeight: 14,
    color: COLORS.secondary,
  },
  studentId: {
    fontSize: 10,
    lineHeight: 14,
    fontWeight: "500",
    color: COLORS.muted,
  },
  headerRight: {
    alignItems: "flex-end",
    justifyContent: "center",
    gap: 10,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 7,
    borderWidth: 1,
  },
  flagCeremonyBadge: {
    backgroundColor: COLORS.stone,
    borderColor: COLORS.border,
  },
  eventBadge: {
    backgroundColor: "#E7E5E4",
    borderColor: "#D6D3D1",
  },
  typeBadgeText: {
    fontSize: 9,
    fontWeight: "700",
    color: COLORS.darkSecondary,
  },
  chevron: {
    paddingRight: 2,
  },
  details: {
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.border,
    marginBottom: 14,
  },
  recordInfo: {
    flexDirection: "row",
    gap: 12,
    padding: 11,
    borderRadius: 10,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 14,
  },
  recordInfoText: {
    flex: 1,
    gap: 4,
    minWidth: 0,
  },
  recordLabel: {
    fontSize: 9,
    fontWeight: "500",
    color: COLORS.muted,
  },
  recordValue: {
    fontSize: 10,
    lineHeight: 15,
    fontWeight: "600",
    color: COLORS.text,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.text,
  },
  sectionCount: {
    fontSize: 9,
    fontWeight: "500",
    color: COLORS.secondary,
  },
  stampTimeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 12,
    borderRadius: 10,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  stampTimeIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  stampTimeInfo: {
    flex: 1,
    gap: 3,
  },
  stampTimeLabel: {
    fontSize: 10,
    color: COLORS.secondary,
    fontWeight: "500",
  },
  stampTimeValue: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
  },
  session: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  sessionSpacing: {
    marginBottom: 1,
  },
  sessionIndicator: {
    width: 12,
    height: 54,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 6,
  },
  timelineDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    zIndex: 1,
  },
  syncedDot: {
    backgroundColor: COLORS.darkSecondary,
    borderColor: COLORS.darkSecondary,
  },
  pendingDot: {
    backgroundColor: COLORS.pending,
    borderColor: COLORS.pending,
  },
  notStampedDot: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
  },
  timelineLine: {
    position: "absolute",
    top: 15,
    bottom: -1,
    width: 1,
    backgroundColor: COLORS.border,
  },
  sessionInfo: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  sessionLabel: {
    fontSize: 11,
    lineHeight: 15,
    fontWeight: "600",
    color: COLORS.text,
  },
  notStampedLabel: {
    color: COLORS.muted,
    fontWeight: "500",
  },
  sessionTime: {
    fontSize: 10,
    lineHeight: 14,
    color: COLORS.secondary,
  },
  notStampedTime: {
    fontStyle: "italic",
    color: COLORS.muted,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 5,
    borderRadius: 6,
  },
  syncedBadge: {
    backgroundColor: COLORS.stone,
  },
  pendingSessionBadge: {
    backgroundColor: COLORS.pendingBackground,
  },
  syncedText: {
    fontSize: 9,
    fontWeight: "700",
    color: COLORS.darkSecondary,
  },
  pendingSessionText: {
    fontSize: 9,
    fontWeight: "700",
    color: COLORS.pending,
  },
  statusText: {
    fontSize: 9,
    lineHeight: 12,
    fontWeight: "700",
  },
  notStampedBadge: {
    paddingHorizontal: 7,
    paddingVertical: 5,
    borderRadius: 6,
    backgroundColor: COLORS.stone,
  },
  notStampedBadgeText: {
    fontSize: 9,
    fontWeight: "500",
    color: COLORS.muted,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 14,
    padding: 11,
    borderRadius: 10,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  footerIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  footerInfo: {
    flex: 1,
    gap: 3,
  },
  footerTitle: {
    fontSize: 10,
    fontWeight: "700",
    color: COLORS.text,
  },
  footerDescription: {
    fontSize: 9,
    lineHeight: 13,
    color: COLORS.secondary,
  },
});
