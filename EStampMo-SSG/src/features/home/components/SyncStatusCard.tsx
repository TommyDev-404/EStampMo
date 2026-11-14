import React from "react";
import {
  CheckCircle2,
  CloudOff,
  ChevronRight,
} from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { EaseView } from "react-native-ease";
import { router } from "expo-router";
import { theme } from "@/features/utils/theme";

interface SyncStatusCardProps {
  unsyncedRecords?: number;
  lastSynced?: string;
}

export default function SyncStatusCard({
  unsyncedRecords = 5,
  lastSynced = "Today, 6:42 PM",
}: SyncStatusCardProps) {
  const hasUnsyncedRecords = unsyncedRecords > 0;

  return (
    <EaseView
      initialAnimate={{
        opacity: 0,
        translateY: 8,
      }}
      animate={{
        opacity: 1,
        translateY: 0,
      }}
      transition={{
        type: "timing",
        duration: 350,
        easing: "easeOut",
      }}
      style={styles.card}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Sync Status</Text>

          <View style={styles.lastSynced}>
            <CheckCircle2
              size={13}
              color="#059669"
              strokeWidth={2.2}
            />
            <Text style={styles.subtitle}>
              Last synced {lastSynced}
            </Text>
          </View>
        </View>

        {/* Status pill */}
        <View
          style={[
            styles.statusPill,
            hasUnsyncedRecords ? styles.pendingPill : styles.completePill,
          ]}
        >
          <Text
            style={[
              styles.statusText,
              hasUnsyncedRecords ? styles.pendingText : styles.completeText,
            ]}
          >
            {hasUnsyncedRecords ? "Pending" : "Up to date"}
          </Text>
        </View>
      </View>

      {/* Content */}
      {hasUnsyncedRecords ? (
        <Pressable
          onPress={() => router.push("/(app)/unsync")}
          style={({ pressed }) => [
            styles.action,
            pressed && styles.pressed,
          ]}
        >
          <View style={styles.actionLeft}>
            <View style={styles.actionIcon}>
              <CloudOff size={15} color="#B45309" strokeWidth={1.8} />
            </View>
            <View style={styles.actionText}>
              <Text style={styles.actionTitle}>
                {unsyncedRecords} records waiting to sync
              </Text>
              <Text style={styles.actionSubtitle}>
                Review and sync saved records
              </Text>
            </View>
          </View>

          <ChevronRight size={16} color="#B45309" strokeWidth={2} />
        </Pressable>
      ) : (
        <View style={styles.completeRow}>
          <Text style={styles.completeLabel}>
            All records are synchronized
          </Text>
        </View>
      )}
    </EaseView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
  },

  headerContent: {
    flex: 1,
    minWidth: 0,
  },

  title: {
    color: theme.text,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "700",
  },

  lastSynced: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 3,
  },

  subtitle: {
    color: theme.textMuted,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "500",
  },

  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginLeft: 8,
  },

  pendingPill: {
    backgroundColor: "#FFF7ED",
  },

  completePill: {
    backgroundColor: "#ECFDF5",
  },

  statusText: {
    fontSize: 11,
    fontWeight: "600",
  },

  pendingText: {
    color: "#B45309",
  },

  completeText: {
    color: "#059669",
  },

  action: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },

  actionLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 10,
  },

  actionIcon: {
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF7ED",
    borderRadius: 8,
  },

  actionText: {
    flex: 1,
  },

  actionTitle: {
    color: theme.text,
    fontSize: 13,
    lineHeight: 17,
    fontWeight: "600",
  },

  actionSubtitle: {
    marginTop: 2,
    color: theme.textMuted,
    fontSize: 12,
    lineHeight: 15,
    fontWeight: "500",
  },

  completeRow: {
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },

  completeLabel: {
    color: theme.textMuted,
    fontSize: 13,
    fontWeight: "500",
  },

  pressed: {
    opacity: 0.7,
  },
});