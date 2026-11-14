import React from "react";
import { CalendarDays, Flag } from "lucide-react-native";
import type { LucideIcon } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "@/features/utils/theme";

interface SyncStatsProps {
  flag: number;
  events: number;
}

interface Stat {
  value: number;
  label: string;
  icon: LucideIcon;
}

export default function SyncStats({ flag, events }: SyncStatsProps) {
  const stats: Stat[] = [
    {
      value: flag,
      label: "Flag Ceremony",
      icon: Flag,
    },
    {
      value: events,
      label: "Events",
      icon: CalendarDays,
    },
  ];

  return (
    <View style={styles.container}>

      <View style={styles.stats}>
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <View key={stat.label} style={styles.card}>
              <View style={styles.iconBox}>
                <Icon size={16} color={theme.textMuted} strokeWidth={2} />
              </View>

              <View style={styles.info}>
                <Text style={styles.value}>{stat.value}</Text>
                <Text style={styles.label}>{stat.label}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 9,
  },
  title: {
    fontSize: 13,
    fontWeight: "800",
    color: theme.text,
  },
  stats: {
    flexDirection: "row",
    gap: 8,
  },
  card: {
    flex: 1,
    minHeight: 58,
    paddingHorizontal: 11,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 13,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
  },
  iconBox: {
    width: 31,
    height: 31,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 9,
    borderRadius: 9,
    backgroundColor: theme.bg,
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  value: {
    fontSize: 16,
    lineHeight: 19,
    fontWeight: "900",
    color: theme.text,
  },
  label: {
    marginTop: 2,
    fontSize: 8.5,
    lineHeight: 11,
    fontWeight: "600",
    color: theme.textMuted,
  },
});