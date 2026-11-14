
import { Pressable, StyleSheet, Text, View } from "react-native";
import { RefreshCw } from "lucide-react-native";

interface PendingRecordsHeaderProps {
  count: number;
  onSync: () => void;
  syncing?: boolean;
}

const COLORS = {
  text: "#1C1917",
  secondary: "#78716C",
  stone: "#F5F5F4",
  dark: "#292524",
  border: "#E7E5E4",
  white: "#FFFFFF",
};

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
            <Text style={styles.badgeText}>{count}</Text>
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
          color={COLORS.white}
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
    color: COLORS.text,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    color: COLORS.secondary,
  },
  badge: {
    minWidth: 23,
    height: 23,
    paddingHorizontal: 7,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 7,
    backgroundColor: COLORS.dark,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: COLORS.white,
  },
  badgeEmpty: {
    backgroundColor: COLORS.stone,
  },
  syncButton: {
    minHeight: 39,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    borderRadius: 10,
    backgroundColor: COLORS.dark,
  },
  syncButtonPressed: {
    backgroundColor: "#44403C",
  },
  syncButtonDisabled: {
    backgroundColor: "#A8A29E",
    opacity: 0.65,
  },
  syncButtonText: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.white,
  },
});
