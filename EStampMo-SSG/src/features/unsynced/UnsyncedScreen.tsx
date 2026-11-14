
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Inbox } from "lucide-react-native";

import { FullScreenWrapper } from "@/components/shared/FullScreenWrapper";
import { theme } from "@/features/utils/theme";
import { getPendingRecords } from "@/local_db/repositories/stampingRepository";
import { getAllStudents } from "@/local_db/repositories/studentsRepository";
import { syncStampingRecords } from "@/services/syncService";

import SyncStats from "./components/SyncStats";
import PendingRecordsHeader from "./components/PendingRecordHeader";
import UnsyncedRecordItem from "./components/UnsyncedRecordItem";

import type {
  StampColumn,
  StampStatus,
  StampSyncStatusColumn,
  UnsyncedRecord,
} from "./types/stampingTypes";

type SyncType = UnsyncedRecord["type"];
type GroupedCount = Record<SyncType, number>;

const COLORS = {
  text: "#1C1917",
  secondary: "#78716C",
  muted: "#A8A29E",
  background: "#FAFAF9",
  surface: "#FFFFFF",
  border: "#E7E5E4",
  stone: "#F5F5F4",
  dark: "#292524",
};

const STAMP_CONFIG: {
  column: StampColumn;
  statusColumn: StampSyncStatusColumn;
  label: string;
}[] = [
  {
    column: "morning_in",
    statusColumn: "morning_in_sync_status",
    label: "Morning In",
  },
  {
    column: "morning_out",
    statusColumn: "morning_out_sync_status",
    label: "Morning Out",
  },
  {
    column: "afternoon_in",
    statusColumn: "afternoon_in_sync_status",
    label: "Afternoon In",
  },
  {
    column: "afternoon_out",
    statusColumn: "afternoon_out_sync_status",
    label: "Afternoon Out",
  },
];

function formatStampTime(timestamp: string | null): string | null {
  if (!timestamp) return null;

  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleTimeString("en-PH", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function formatStampDate(stampDate: string): string {
  const date = new Date(`${stampDate}T12:00:00`);

  if (Number.isNaN(date.getTime())) return stampDate;

  return date.toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getStampStatus(
  timestamp: string | null,
  syncStatus: string,
): StampStatus {
  if (!timestamp) return "not_stamped";

  return syncStatus === "SYNCED" ? "synced" : "pending";
}

export default function UnsyncedScreen() {
  const [pendingRecords, setPendingRecords] = useState<UnsyncedRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  const loadPendingRecords = useCallback(async () => {
    try {
      const [students, records] = await Promise.all([
        getAllStudents(),
        getPendingRecords(),
      ]);

      const studentMap = new Map(
        students.map((student) => [student.student_id, student]),
      );

      const mappedRecords: UnsyncedRecord[] = records
        .map((record) => {
          const student = studentMap.get(record.student_id);

          const sessions = STAMP_CONFIG.map((config) => {
            const timestamp = record[config.column];
            const syncStatus = record[config.statusColumn];

            return {
              label: config.label,
              time: formatStampTime(timestamp),
              status: getStampStatus(timestamp, syncStatus),
            };
          });

          const type: UnsyncedRecord["type"] =
            record.stamping_type === "EVENT"
              ? "event"
              : "flag_ceremony";

          return {
            id: record.id,
            type,
            studentId: record.student_id,
            studentName: student?.full_name ?? record.student_id,
            course: student?.course ?? "N/A",
            year: student?.year != null ? Number(student.year) : null,
            department: student?.department ?? "N/A",
            section: student?.section ?? "N/A",

            eventName:
              type === "event"
                ? `Event #${record.event_id}`
                : `Flag Ceremony #${record.ceremony_date_id}`,

            timestamp: formatStampDate(record.stamp_date),
            sessions,
          };
        })
        .filter((record) =>
          record.sessions.some((session) => session.status === "pending"),
        );

      setPendingRecords(mappedRecords);
    } catch (error) {
      console.error("[Unsynced] Failed to load pending records:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPendingRecords();
  }, [loadPendingRecords]);

  const groupedCount = useMemo(
    () =>
      pendingRecords.reduce<GroupedCount>(
        (acc, record) => {
          acc[record.type] += 1;
          return acc;
        },
        {
          event: 0,
          flag_ceremony: 0,
        },
      ),
    [pendingRecords],
  );

  const handleSync = async () => {
    if (syncing) return;

    setSyncing(true);

    try {
      console.log("[Unsynced] Sync action requested.");

      await syncStampingRecords();
      await loadPendingRecords();
    } catch (error) {
      console.error("[Unsynced] Sync failed:", error);
    } finally {
      setSyncing(false);
    }
  };

  return (
    <FullScreenWrapper
      title="Pending Sync"
      useScrollView={false}
      subtitle={`${pendingRecords.length} stamping actions waiting to sync`}
      gap={0}
      contentStyle={styles.wrapperContent}
    >
      <View style={styles.content}>
        {/* Summary and Sync Action */}
        <View style={styles.topSection}>
          <SyncStats
            flag={groupedCount.flag_ceremony}
            events={groupedCount.event}
          />

          <PendingRecordsHeader
            count={pendingRecords.length}
            onSync={handleSync}
            syncing={syncing}
          />
        </View>

        {/* Pending Records */}
        <View style={styles.recordsSection}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator
                size="small"
                color={COLORS.dark}
              />
              <Text style={styles.loadingText}>
                Loading pending records...
              </Text>
            </View>
          ) : pendingRecords.length > 0 ? (
            <ScrollView
              style={styles.scrollView}
              contentContainerStyle={styles.recordsList}
              showsVerticalScrollIndicator={false}
              nestedScrollEnabled
              keyboardShouldPersistTaps="handled"
            >
              {pendingRecords.map((record, index) => (
                <UnsyncedRecordItem
                  key={record.id}
                  record={record}
                  index={index}
                />
              ))}
            </ScrollView>
          ) : (
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIcon}>
                <Inbox
                  size={25}
                  color={COLORS.secondary}
                  strokeWidth={1.7}
                />
              </View>

              <Text style={styles.emptyTitle}>
                All caught up
              </Text>

              <Text style={styles.emptyDescription}>
                There are no pending stamping actions waiting to sync.
                All your attendance records are up to date.
              </Text>
            </View>
          )}
        </View>
      </View>
    </FullScreenWrapper>
  );
}

const styles = StyleSheet.create({
  wrapperContent: {
    flex: 1,
    minHeight: 0,
  },

  content: {
    flex: 1,
    minHeight: 0,
    paddingHorizontal: 20,
    paddingTop: 16,
    backgroundColor: COLORS.background,
  },

  topSection: {
    gap: 18,
  },

  recordsSection: {
    flex: 1,
    minHeight: 0,
    marginTop: 18,
  },

  scrollView: {
    flex: 1,
  },

  recordsList: {
    gap: 12,
    paddingBottom: 20,
  },

  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },

  loadingText: {
    fontSize: 12,
    fontWeight: "500",
    color: COLORS.secondary,
  },

  emptyContainer: {
    flex: 1,
    minHeight: 220,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    backgroundColor: COLORS.surface,
  },

  emptyIcon: {
    width: 54,
    height: 54,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.stone,
    marginBottom: 16,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
    letterSpacing: -0.3,
  },

  emptyDescription: {
    fontSize: 12,
    lineHeight: 19,
    fontWeight: "400",
    color: COLORS.secondary,
    textAlign: "center",
    marginTop: 7,
    maxWidth: 270,
  },
});
