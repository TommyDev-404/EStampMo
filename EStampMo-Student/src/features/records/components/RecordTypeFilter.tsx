
import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import type { RecordType } from "../types/records.types";
import { theme } from "@/utils/theme";

interface Props {
  value: RecordType;
  onChange: (value: RecordType) => void;
}

export function RecordTypeFilter({ value, onChange }: Props) {
  return (
    <View style={styles.container}>
      <Pressable
        style={[
          styles.option,
          value === "flag_ceremony" && styles.selectedOption,
        ]}
        onPress={() => onChange("flag_ceremony")}
      >
        <Text
          style={[
            styles.label,
            value === "flag_ceremony" && styles.selectedLabel,
          ]}
        >
          Flag Ceremony
        </Text>
      </Pressable>

      <Pressable
        style={[
          styles.option,
          value === "events" && styles.selectedOption,
        ]}
        onPress={() => onChange("events")}
      >
        <Text
          style={[
            styles.label,
            value === "events" && styles.selectedLabel,
          ]}
        >
          Events
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.surface,
    borderRadius: 10,
    padding: 3,
    gap: 3,
  },
  option: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  selectedOption: {
    backgroundColor: theme.primaryDark,
  },
  label: {
    fontSize: 12,
    fontWeight: "500",
    color: theme.textMuted,
  },
  selectedLabel: {
    color: theme.text,
    fontWeight: "600",
  },
});
