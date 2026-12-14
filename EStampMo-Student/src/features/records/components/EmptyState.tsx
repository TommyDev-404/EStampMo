import React from "react";
import { Text, View } from "react-native";
import { styles } from "../constants/recordsStyles";

export function EmptyState({ message }: { message: string }) {
  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyText}>{message}</Text>
    </View>
  );
}
