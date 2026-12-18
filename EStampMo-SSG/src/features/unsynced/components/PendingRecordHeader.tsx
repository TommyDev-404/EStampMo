import { Pressable, StyleSheet, Text, View } from "react-native";
import { RefreshCw } from "lucide-react-native";

import { theme } from "@/utils/theme";

interface PendingRecordsHeaderProps {
  count: number;
  onSync: () => void;
  syncing?: boolean;
}

export default function PendingRecordsHeader({
  count,
  onSync,
  syncing = false,
}: PendingRecordsHeaderProps) {
  const hasPendingRecords = count > 0;
  const isDisabled = !hasPendingRecords || syncing;

  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Pending Records</Text>

          <View
            style={[
              styles.badge,
              !hasPendingRecords && styles.badgeEmpty,
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                !hasPendingRecords && styles.badgeTextEmpty,
              ]}
            >
              {count}
            </Text>
          </View>
        </View>

        <Text style={styles.subtitle}>
          {syncing
            ? "Synchronizing with the cloud..."
            : hasPendingRecords
              ? `${count} ${count === 1 ? "record" : "records"} waiting to sync`
              : "All records are synchronized"}
        </Text>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.syncButton,
          pressed && !isDisabled && styles.syncButtonPressed,
          isDisabled && styles.syncButtonDisabled,
        ]}
        onPress={onSync}
        disabled={isDisabled}
        accessibilityRole="button"
        accessibilityLabel="Sync pending records now"
        accessibilityState={{
          disabled: isDisabled,
          busy: syncing,
        }}
      >
        <RefreshCw
          size={14}
          color={theme.text}
          strokeWidth={2.2}
        />

        <Text style={styles.syncButtonText}>
          {syncing ? "Syncing..." : "Sync Now"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },

  info: {
    flex: 1,
    minWidth: 0,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  title: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: "700",
    letterSpacing: -0.3,
    color: theme.text,
  },

  subtitle: {
    marginTop: 4,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    color: theme.textMuted,
  },

  badge: {
    minWidth: 23,
    height: 23,
    paddingHorizontal: 7,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 7,
    backgroundColor: theme.primary,
  },

  badgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: theme.bg,
  },

  badgeEmpty: {
    backgroundColor: theme.elevated,
  },

  badgeTextEmpty: {
    color: theme.textMuted,
  },

  syncButton: {
    minHeight: 39,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    borderRadius: 10,
    backgroundColor: theme.primary,
  },

  syncButtonPressed: {
    backgroundColor: theme.primaryDark,
  },

  syncButtonDisabled: {
    backgroundColor: theme.elevated,
    opacity: 0.65,
  },

  syncButtonText: {
    fontSize: 11,
    fontWeight: "700",
    color: theme.text,
  },
});