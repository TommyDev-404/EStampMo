import React, { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useFocusEffect } from "expo-router";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  UserRound,
} from "lucide-react-native";

import { FullScreenWrapper } from "@/components/shared/FullScreenWrapper";
import {
  getRecentActivities,
  type RecentActivity,
} from "@/local_db/repositories/stampingRepository";

type ActivityFilter = "ALL" | "EVENT" | "FLAG_CEREMONY";

const FILTERS: { label: string; value: ActivityFilter }[] = [
  { label: "All", value: "ALL" },
  { label: "Events", value: "EVENT" },
  { label: "Flag Ceremony", value: "FLAG_CEREMONY" },
];

export default function ActivitiesScreen() {
  const [activities, setActivities] = useState<RecentActivity[]>([]);
  const [filter, setFilter] = useState<ActivityFilter>("ALL");
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadActivities = useCallback(async () => {
    const records = await getRecentActivities();
    setActivities(records);
  }, []);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const fetchActivities = async () => {
        try {
          const records = await getRecentActivities();

          if (isActive) {
            setActivities(records);
          }
        } catch (error) {
          console.error("Failed to load recent activities:", error);
        } finally {
          if (isActive) {
            setIsLoading(false);
          }
        }
      };

      fetchActivities();

      return () => {
        isActive = false;
      };
    }, []),
  );

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);

    try {
      await loadActivities();
    } catch (error) {
      console.error("Failed to refresh recent activities:", error);
    } finally {
      setIsRefreshing(false);
    }
  }, [loadActivities]);

  const filteredActivities = useMemo(
    () =>
      activities.filter(
        (activity) =>
          filter === "ALL" || activity.stamping_type === filter,
      ),
    [activities, filter],
  );

  const formatDate = (value: string) => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString("en-PH", {
      timeZone: "Asia/Manila",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (value: string) => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleTimeString("en-PH", {
      timeZone: "Asia/Manila",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const renderActivity = (activity: RecentActivity, index: number) => {
    const isFlagCeremony =
      activity.stamping_type === "FLAG_CEREMONY";
    const isSynced = activity.sync_status === "SYNCED";

    return (
      <View
        key={`${activity.student_id}-${activity.stamped_at}-${index}`}
        style={styles.activityItem}
      >
        <View style={styles.activityIcon}>
          {isFlagCeremony ? (
            <CalendarDays size={18} color="#44403C" />
          ) : (
            <CheckCircle2 size={18} color="#44403C" />
          )}
        </View>

        <View style={styles.activityDetails}>
          <View style={styles.nameRow}>
            <Text style={styles.studentName} numberOfLines={1}>
              {activity.full_name}
            </Text>

            <View
              style={[
                styles.statusBadge,
                isSynced ? styles.syncedBadge : styles.pendingBadge,
              ]}
            >
              <View
                style={[
                  styles.statusDot,
                  isSynced ? styles.syncedDot : styles.pendingDot,
                ]}
              />

              <Text
                style={[
                  styles.statusText,
                  isSynced ? styles.syncedText : styles.pendingText,
                ]}
              >
                {isSynced ? "Synced" : "Pending"}
              </Text>
            </View>
          </View>

          <Text style={styles.studentId}>
            {activity.student_id}
          </Text>

          <View style={styles.activityMeta}>
            <View style={styles.metaItem}>
              <View
                style={[
                  styles.typeDot,
                  isFlagCeremony
                    ? styles.flagTypeDot
                    : styles.eventTypeDot,
                ]}
              />

              <Text style={styles.metaText}>
                {isFlagCeremony ? "Flag Ceremony" : "Event"}
              </Text>
            </View>

            <View style={styles.metaDivider} />

            <View style={styles.metaItem}>
              <Clock3 size={12} color="#78716C" />
              <Text style={styles.metaText}>
                {formatTime(activity.stamped_at)}
              </Text>
            </View>
          </View>

          <Text style={styles.activityDate}>
            {formatDate(activity.stamped_at)}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <FullScreenWrapper
      title="Recent Attendance"
      subtitle="View recorded student attendance"
      refreshing={isRefreshing}
      onRefresh={handleRefresh}
      paddingTop={8}
      paddingBottom={30}
      gap={20}
    >
      <View style={styles.filterContainer}>
        {FILTERS.map((item) => {
          const isActive = filter === item.value;

          return (
            <Pressable
              key={item.value}
              onPress={() => setFilter(item.value)}
              style={[
                styles.filterButton,
                isActive && styles.activeFilterButton,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  isActive && styles.activeFilterText,
                ]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.listHeader}>
        <Text style={styles.sectionTitle}>Attendance History</Text>
        <Text style={styles.resultCount}>
          {filteredActivities.length} records
        </Text>
      </View>

      {isLoading ? (
        <View style={styles.stateContainer}>
          <ActivityIndicator size="small" color="#292524" />
          <Text style={styles.stateText}>
            Loading attendance...
          </Text>
        </View>
      ) : filteredActivities.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIcon}>
            <UserRound size={24} color="#78716C" />
          </View>

          <Text style={styles.emptyTitle}>
            No attendance records
          </Text>

          <Text style={styles.emptyDescription}>
            {filter !== "ALL"
              ? "There are no records for this attendance type."
              : "Attendance records will appear here once students are stamped."}
          </Text>
        </View>
      ) : (
        <View style={styles.activityList}>
          {filteredActivities.map(renderActivity)}
        </View>
      )}
    </FullScreenWrapper>
  );
}

const styles = StyleSheet.create({
  filterContainer: {
    flexDirection: "row",
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E7E5E4",
  },
  activeFilterButton: {
    backgroundColor: "#1C1917",
    borderColor: "#1C1917",
  },
  filterText: {
    color: "#78716C",
    fontSize: 11,
    fontWeight: "600",
  },
  activeFilterText: {
    color: "#FFFFFF",
  },
  listHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 2,
  },
  sectionTitle: {
    color: "#1C1917",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: -0.2,
  },
  resultCount: {
    color: "#A8A29E",
    fontSize: 11,
    fontWeight: "500",
  },
  activityList: {
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E7E5E4",
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 15,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F5F5F4",
  },
  activityIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#F5F5F4",
    alignItems: "center",
    justifyContent: "center",
  },
  activityDetails: {
    flex: 1,
    gap: 5,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  studentName: {
    flex: 1,
    color: "#1C1917",
    fontSize: 13,
    fontWeight: "600",
  },
  studentId: {
    color: "#78716C",
    fontSize: 11,
    fontWeight: "500",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 7,
  },
  syncedBadge: {
    backgroundColor: "#F5F5F4",
  },
  pendingBadge: {
    backgroundColor: "#FEF3C7",
  },
  statusDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  syncedDot: {
    backgroundColor: "#78716C",
  },
  pendingDot: {
    backgroundColor: "#D97706",
  },
  statusText: {
    fontSize: 9,
    fontWeight: "600",
  },
  syncedText: {
    color: "#57534E",
  },
  pendingText: {
    color: "#B45309",
  },
  activityMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginTop: 5,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  typeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  flagTypeDot: {
    backgroundColor: "#78716C",
  },
  eventTypeDot: {
    backgroundColor: "#A8A29E",
  },
  metaText: {
    color: "#78716C",
    fontSize: 10,
    fontWeight: "500",
  },
  metaDivider: {
    width: 1,
    height: 10,
    backgroundColor: "#E7E5E4",
  },
  activityDate: {
    color: "#A8A29E",
    fontSize: 10,
    marginTop: 3,
  },
  stateContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 45,
    gap: 12,
  },
  stateText: {
    color: "#78716C",
    fontSize: 12,
    fontWeight: "500",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
    paddingVertical: 40,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E7E5E4",
    backgroundColor: "#FFFFFF",
  },
  emptyIcon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: "#F5F5F4",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  emptyTitle: {
    color: "#1C1917",
    fontSize: 14,
    fontWeight: "700",
  },
  emptyDescription: {
    color: "#78716C",
    fontSize: 11,
    lineHeight: 17,
    textAlign: "center",
    marginTop: 7,
    maxWidth: 240,
  },
});