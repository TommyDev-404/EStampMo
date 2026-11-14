
import { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowRight, ScanLine, Building2 } from "lucide-react-native";

import TabWrapper from "@/components/shared/TabWrapper";
import StatsGrid from "./components/StatsGrid";
import RecentActivities from "./components/RecentActivities";

import { getStudentsCount } from "@/local_db/repositories/studentsRepository";
import { getActiveEvents } from "@/local_db/repositories/eventRepository";
import {
  getPhilippineDate,
  getPhilippineTime,
} from "@/lib/phDateTime";
import { getActiveFlagCeremonies } from "@/local_db/repositories/flagCeremonyRepository";
import { useAuth } from "@/context/AuthContext";
import {
  getPendingRecordCount,
  getTotalScanCount,
  getRecentActivities,
  type RecentActivity,
} from "@/local_db/repositories/stampingRepository";
import { syncDataFromCloud } from "@/services/syncService";

type DashboardData = {
  totalScan: number;
  totalStudent: number;
  pendingCount: number;
  currentActivity: string;
  recentActivities: RecentActivity[];
};

const initialDashboard: DashboardData = {
  totalScan: 0,
  totalStudent: 0,
  pendingCount: 0,
  currentActivity: "No Active Activity",
  recentActivities: [],
};

export default function HomeTab() {
  const { ssgOfficer } = useAuth();
  const insets = useSafeAreaInsets();

  const [dashboard, setDashboard] = useState(initialDashboard);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboard = useCallback(async (): Promise<DashboardData> => {
    const date = getPhilippineDate();
    const time = getPhilippineTime();
  
    const [
      sync,
      pendingCount,
      totalScan,
      totalStudent,
      activeEvents,
      activeFlags,
      recentActivities,
    ] = await Promise.all([
      syncDataFromCloud(),
      getPendingRecordCount(),
      getTotalScanCount(),
      getStudentsCount(),
      getActiveEvents(date, time),
      getActiveFlagCeremonies(date),
      getRecentActivities(),
    ]);
  
    let currentActivity = "No Active Activity";
  
    if (activeEvents.length > 0 && activeFlags.length > 0) {
      currentActivity = `Flag Ceremony + ${activeEvents[0].name}`;
    } else if (activeEvents.length > 0) {
      currentActivity = activeEvents[0].name;
    } else if (activeFlags.length > 0) {
      currentActivity = "Flag Ceremony";
    }
  
    return {
      totalScan,
      totalStudent,
      pendingCount,
      currentActivity,
      recentActivities,
    };
  }, []);

  // Reload dashboard whenever Home receives focus.
  useFocusEffect(
    useCallback(() => {
      let active = true;

      const loadDashboard = async () => {
        try {
          const data = await fetchDashboard();

          if (active) {
            setDashboard(data);
          }
        } catch (error) {
          console.error("Failed to load dashboard:", error);
        }
      };

      void loadDashboard();

      return () => {
        active = false;
      };
    }, [fetchDashboard]),
  );

  // Pull-to-refresh handler.
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      const data = await fetchDashboard();
      setDashboard(data);
    } catch (error) {
      console.error("Failed to refresh dashboard:", error);
    } finally {
      setRefreshing(false);
    }
  }, [fetchDashboard]);

  return (
    <TabWrapper
      horizontalPadding={false}
      refreshing={refreshing}
      onRefresh={handleRefresh}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: Math.max(insets.bottom + 50, 100) },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.greetingContainer}>
          <Text style={styles.greeting}>
            Hello, {ssgOfficer?.name}!
          </Text>

          <Text style={styles.subtitle}>
            Welcome back. Here's your department overview.
          </Text>
        </View>

        <View style={styles.departmentContainer}>
          <Building2
            size={16}
            color="#57534E"
            strokeWidth={1.8}
          />

          <Text
            style={styles.departmentText}
            numberOfLines={2}
          >
            {ssgOfficer?.departmentName}
          </Text>
        </View>
      </View>

      {/* Scan Attendance */}
      <Pressable
        style={({ pressed }) => [
          styles.scanButton,
          pressed && styles.scanButtonPressed,
        ]}
        onPress={() => router.push("/scan")}
      >
        <View style={styles.scanTopRow}>
          <View style={styles.scanIcon}>
            <ScanLine
              size={25}
              color="#FFFFFF"
              strokeWidth={1.8}
            />
          </View>

          <View style={styles.scanArrow}>
            <ArrowRight
              size={19}
              color="#FFFFFF"
              strokeWidth={2}
            />
          </View>
        </View>

        <View style={styles.scanContent}>
          <Text style={styles.scanTitle}>
            Scan Attendance
          </Text>

          <Text style={styles.scanDescription}>
            Open facial recognition scanner for events and flag ceremonies.
          </Text>
        </View>
      </Pressable>

      {/* Overview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Overview
        </Text>

        <StatsGrid
          totalScan={dashboard.totalScan}
          totalStudent={dashboard.totalStudent}
          pendingCount={dashboard.pendingCount}
          currentActivity={dashboard.currentActivity}
        />
      </View>

      {/* Recent Activities */}
      <View style={styles.section}>
        <RecentActivities
          activities={dashboard.recentActivities}
          onViewAll={() => router.push("/(app)/recent-activities")}
        />
      </View>
    </TabWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    gap: 28,
  },

  header: {
    paddingTop: 16,
    gap: 16,
  },

  greetingContainer: {
    gap: 6,
  },

  greeting: {
    fontSize: 27,
    fontWeight: "800",
    color: "#1C1917",
    letterSpacing: -0.9,
  },

  subtitle: {
    fontSize: 13,
    lineHeight: 20,
    color: "#78716C",
  },

  departmentContainer: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    backgroundColor: "#F5F5F4",
    borderWidth: 1,
    borderColor: "#E7E5E4",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    maxWidth: "100%",
  },

  departmentText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#44403C",
    flexShrink: 1,
  },

  scanButton: {
    backgroundColor: "#292524",
    borderRadius: 18,
    padding: 20,
    minHeight: 155,
    justifyContent: "space-between",
    gap: 20,
  },

  scanButtonPressed: {
    opacity: 0.85,
  },

  scanTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  scanIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: "#44403C",
    alignItems: "center",
    justifyContent: "center",
  },

  scanArrow: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "#44403C",
    alignItems: "center",
    justifyContent: "center",
  },

  scanContent: {
    gap: 6,
  },

  scanTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FAFAF9",
    letterSpacing: -0.3,
  },

  scanDescription: {
    fontSize: 12,
    lineHeight: 18,
    color: "#D6D3D1",
    maxWidth: 280,
  },

  section: {
    gap: 14,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1C1917",
    letterSpacing: -0.4,
  },
});
