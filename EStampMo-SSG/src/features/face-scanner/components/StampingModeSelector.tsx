import { ChevronDown, ScanLine } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme } from "@/utils/theme";

type Props = {
  label: string;
  onPress: () => void;
};

export default function StampingModeSelector({
  label,
  onPress,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>STAMPING MODE</Text>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Stamping mode: ${label}`}
        accessibilityHint="Opens stamping mode options"
        onPress={onPress}
        style={({ pressed }) => [
          styles.selector,
          pressed && styles.pressed,
        ]}
      >
        <View style={styles.iconContainer}>
          <ScanLine
            size={15}
            color={theme.primary}
            strokeWidth={2}
          />
        </View>

        <Text numberOfLines={1} style={styles.value}>
          {label}
        </Text>

        <ChevronDown
          size={16}
          color={theme.textMuted}
          strokeWidth={2}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 7,
  },

  label: {
    color: theme.textMuted,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 6,
  },

  selector: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 11,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 10,
    backgroundColor: theme.surface,
  },

  pressed: {
    backgroundColor: theme.elevated,
    borderColor: theme.borderAccent,
  },

  iconContainer: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: theme.accentLight,
  },

  value: {
    flex: 1,
    color: theme.text,
    fontSize: 12,
    fontWeight: "600",
  },
});