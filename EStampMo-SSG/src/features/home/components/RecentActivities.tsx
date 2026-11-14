
import React from "react";
import {
  CheckCircle2,
  ChevronRight,
  Clock3,
  UserRound,
} from "lucide-react-native";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import type { RecentActivity } from "@/local_db/repositories/stampingRepository";

const COLORS = {
  text: "#1C1917",
  secondary: "#78716C",
  muted: "#A8A29E",
  surface: "#FFFFFF",
  border: "#E7E5E4",
  stone: "#F5F5F4",
  dark: "#292524",
  success: "#57534E",
  successBg: "#F5F5F4",
  warning: "#A16207",
  warningBg: "#FEFCE8",
};

interface RecentAttendanceProps {
  activities: RecentActivity[];
  onViewAll?: () => void;
}

export default function RecentActivities({
  activities,
  onViewAll,
}: RecentAttendanceProps) {
  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.title}>Recent Attendance</Text>

        <Pressable
          onPress={onViewAll}
          hitSlop={8}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.viewAllButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.viewAll}>View all</Text>
          <ChevronRight
            size={15}
            color={COLORS.dark}
            strokeWidth={2}
          />
        </Pressable>
      </View>

      <View style={styles.card}>
        {activities.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No recent attendance records.
            </Text>
          </View>
        ) : (
          activities.map((activity, index) => {
            const synced = activity.sync_status === "SYNCED";

            const stampType =
              activity.stamping_type === "FLAG_CEREMONY"
                ? "Flag Ceremony"
                : "Event";

            const stampTime = activity.stamped_at
              ? new Date(activity.stamped_at).toLocaleTimeString(
                  "en-PH",
                  {
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                    timeZone: "Asia/Manila",
                  },
                )
              : "--";

            return (
              <View
                key={activity.id}
                style={[
                  styles.row,
                  index < activities.length - 1 && styles.divider,
                ]}
              >
                <View style={styles.avatar}>
                  <UserRound
                    size={18}
                    color={COLORS.secondary}
                    strokeWidth={1.8}
                  />
                </View>

                <View style={styles.info}>
                  <Text
                    numberOfLines={1}
                    style={styles.name}
                  >
                    {activity.full_name}
                  </Text>

                  <Text
                    numberOfLines={1}
                    style={styles.details}
                  >
                    {activity.student_id}
                    <Text style={styles.dot}> · </Text>
                    {stampType}
                  </Text>
                </View>

                <View style={styles.meta}>
                  <Text style={styles.time}>{stampTime}</Text>

                  <View
                    style={[
                      styles.status,
                      synced
                        ? styles.syncedStatus
                        : styles.pendingStatus,
                    ]}
                  >
                    {synced ? (
                      <CheckCircle2
                        size={11}
                        color={COLORS.success}
                        strokeWidth={2}
                      />
                    ) : (
                      <Clock3
                        size={11}
                        color={COLORS.warning}
                        strokeWidth={2}
                      />
                    )}

                    <Text
                      style={[
                        styles.statusText,
                        synced
                          ? styles.syncedText
                          : styles.pendingText,
                      ]}
                    >
                      {synced ? "Synced" : "Pending"}
                    </Text>
                  </View>
                </View>
              </View>
            );
          })
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },
  heading: {
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.text,
    letterSpacing: -0.4,
  },
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  viewAll: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.dark,
  },
  card: {
    overflow: "hidden",
    borderRadius: 15,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  row: {
    minHeight: 68,
    paddingHorizontal: 13,
    paddingVertical: 11,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  divider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  avatar: {
    width: 39,
    height: 39,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    borderRadius: 12,
    backgroundColor: COLORS.stone,
  },
  info: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  name: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text,
  },
  details: {
    fontSize: 10,
    fontWeight: "500",
    color: COLORS.secondary,
  },
  dot: {
    color: COLORS.muted,
  },
  meta: {
    alignItems: "flex-end",
    gap: 5,
    flexShrink: 0,
  },
  time: {
    fontSize: 10,
    fontWeight: "600",
    color: COLORS.secondary,
  },
  status: {
    minHeight: 19,
    paddingHorizontal: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderRadius: 6,
  },
  syncedStatus: {
    backgroundColor: COLORS.successBg,
  },
  pendingStatus: {
    backgroundColor: COLORS.warningBg,
  },
  statusText: {
    fontSize: 9,
    fontWeight: "700",
  },
  syncedText: {
    color: COLORS.success,
  },
  pendingText: {
    color: COLORS.warning,
  },
  emptyContainer: {
    paddingVertical: 24,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 12,
    color: COLORS.secondary,
  },
  pressed: {
    opacity: 0.6,
  },
});
