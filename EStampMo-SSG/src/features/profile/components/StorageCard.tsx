import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Database, Trash2 } from "lucide-react-native";
import { theme } from "@/features/utils/theme";

interface StorageCardProps {
  clearingCache: boolean;
  onClearCache: () => void;
}

export default function StorageCard({
  clearingCache,
  onClearCache,
}: StorageCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.info}>
          <View style={styles.icon}>
            <Database
              size={17}
              color={theme.primary}
              strokeWidth={2}
            />
          </View>

          <View style={styles.text}>
            <Text style={styles.title}>
              Offline Database
            </Text>

            <Text style={styles.subtitle}>
              847 student records • 1,204 embeddings
            </Text>
          </View>
        </View>

        <View style={styles.amount}>
          <Text style={styles.used}>68.4 MB</Text>

          <Text style={styles.limit}>of 256 MB</Text>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <View style={styles.progressFill} />
      </View>

      <View style={styles.footer}>
        <Text style={styles.meta}>Used: 26.7%</Text>

        <Text style={styles.meta}>
          Available: 187.6 MB
        </Text>
      </View>

      <Pressable
        onPress={onClearCache}
        disabled={clearingCache}
        style={({ pressed }) => [
          styles.clearButton,
          pressed && styles.clearPressed,
          clearingCache && styles.clearDisabled,
        ]}
      >
        <Trash2
          size={15}
          color="#DC2626"
          strokeWidth={2.1}
        />

        <Text style={styles.clearText}>
          {clearingCache
            ? "Clearing Cache..."
            : "Clear Cache"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  info: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  icon: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: "#FDF2F4",
  },
  text: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    color: "#1E293B",
    fontSize: 12,
    lineHeight: 17,
    fontWeight: "700",
    fontFamily: "Plus Jakarta Sans",
  },
  subtitle: {
    marginTop: 1,
    color: "#94A3B8",
    fontSize: 9,
    lineHeight: 14,
    fontWeight: "500",
    fontFamily: "Inter",
  },
  amount: {
    alignItems: "flex-end",
  },
  used: {
    color: theme.primary,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: "800",
    fontFamily: "Plus Jakarta Sans",
  },
  limit: {
    marginTop: 1,
    color: "#94A3B8",
    fontSize: 9,
    lineHeight: 13,
    fontWeight: "500",
    fontFamily: "Inter",
  },
  progressTrack: {
    height: 8,
    marginTop: 14,
    overflow: "hidden",
    borderRadius: 4,
    backgroundColor: "#F1F5F9",
  },
  progressFill: {
    width: "27%",
    height: "100%",
    borderRadius: 4,
    backgroundColor: theme.primary,
  },
  footer: {
    marginTop: 6,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  meta: {
    color: "#94A3B8",
    fontSize: 9,
    lineHeight: 13,
    fontWeight: "500",
    fontFamily: "Inter",
  },
  clearButton: {
    height: 40,
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    borderRadius: 11,
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  clearPressed: {
    opacity: 0.72,
  },
  clearDisabled: {
    opacity: 0.5,
  },
  clearText: {
    color: "#DC2626",
    fontSize: 11,
    lineHeight: 15,
    fontWeight: "800",
    fontFamily: "Plus Jakarta Sans",
  },
});