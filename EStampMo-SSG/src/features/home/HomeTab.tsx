
import { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowRight, ScanLine } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import TabWrapper from "@/components/shared/TabWrapper";
import StatsGrid from "./components/StatsGrid";
import RecentActivities from "./components/RecentActivities";
import { GreetingHeader } from "./components/GreetingHeader";

import { getStudentsCount } from "@/local_db/repositories/studentsRepository";
import { getActiveEvents } from "@/local_db/repositories/eventRepository";
import {
  getPhilippineDate,
  getPhilippineTime,
} from "@/lib/phDateTime";
import { getActiveFlagCeremonies } from "@/local_db/repositories/flagCeremonyRepository";
import {
  getPendingRecordCount,
  getTotalScanCount,
  getRecentActivities,
  type RecentActivity,
} from "@/local_db/repositories/stampingRepository";
import { syncDataFromCloud } from "@/services/syncService";
import { theme } from "@/utils/theme";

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
  const insets = useSafeAreaInsets();

  const [dashboard, setDashboard] = useState(initialDashboard);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboard = useCallback(async (): Promise<DashboardData> => {
    const date = getPhilippineDate();
    const time = getPhilippineTime();

    const [
      ,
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
        {
          paddingBottom: Math.max(insets.bottom + 50, 100),
        },
      ]}
    >
      <GreetingHeader username="SSG Officer" />

      <Pressable
        onPress={() => router.push("/scan")}
        accessibilityRole="button"
        accessibilityLabel="Scan Attendance"
        style={({ pressed }) => [
          styles.scanButton,
          pressed && styles.scanButtonPressed,
        ]}
      >
        <LinearGradient
          colors={[theme.primary, theme.primaryDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.scanGradient}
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
        </LinearGradient>
      </Pressable>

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
    </TabWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    gap: 28,
  },
  scanButton: {
    minHeight: 155,
    borderRadius: 18,
    overflow: "hidden",
  },
  scanButtonPressed: {
    opacity: 0.85,
  },
  scanGradient: {
    flex: 1,
    minHeight: 155,
    justifyContent: "space-between",
    padding: 20,
    gap: 20,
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
    backgroundColor: "rgba(255,255,255,0.16)",
    alignItems: "center",
    justifyContent: "center",
  },
  scanArrow: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "rgba(255,255,255,0.16)",
    alignItems: "center",
    justifyContent: "center",
  },
  scanContent: {
    gap: 6,
  },
  scanTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: -0.3,
  },
  scanDescription: {
    fontSize: 12,
    lineHeight: 18,
    color: "rgba(255,255,255,0.82)",
    maxWidth: 280,
  },
  section: {
    gap: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: theme.text,
    letterSpacing: -0.4,
  },
});
