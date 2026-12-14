
import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";

import type { MonthFilter as MonthFilterType } from "../types/records.types";
import { monthNames } from "../utils/records.helpers";
import { theme } from "@/utils/theme";

interface Props {
  months: [number, { attended: number; total: number }][];
  value: MonthFilterType;
  onChange: (month: MonthFilterType) => void;
}

export function MonthFilter({
  months,
  value,
  onChange,
}: Props) {
  const availableMonths = Array.from(
    new Set([
      ...months.map(([month]) => month),
      9,
      10,
      11,
    ]),
  ).sort((a, b) => a - b);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {availableMonths.map((month) => {
        const isSelected = value === month;
        const stats = months.find(([m]) => m === month)?.[1];

        return (
          <Pressable
            key={month}
            style={[
              styles.chip,
              isSelected && styles.selectedChip,
            ]}
            onPress={() => onChange(month)}
          >
            <Text
              style={[
                styles.chipText,
                isSelected && styles.selectedChipText,
              ]}
            >
              {monthNames[month].slice(0, 3)}
            </Text>

            <Text
              style={[
                styles.countText,
                isSelected && styles.selectedCountText,
              ]}
            >
              {stats?.attended ?? 0}/{stats?.total ?? 0}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 2,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: theme.surface,
  },
  selectedChip: {
    backgroundColor: theme.primaryDark,
  },
  chipText: {
    fontSize: 12,
    fontWeight: "500",
    color: theme.textMuted,
  },
  selectedChipText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  countText: {
    fontSize: 10,
    fontWeight: "600",
    color: theme.textMuted,
  },
  selectedCountText: {
    color: "#FFFFFF",
  },
});
