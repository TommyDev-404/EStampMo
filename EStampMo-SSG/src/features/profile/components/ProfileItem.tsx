
import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ChevronRight } from "lucide-react-native";

interface ProfileItemProps {
  icon: ReactNode;
  title: string;
  value?: string;
  onPress?: () => void;
  trailing?: ReactNode;
}

const COLORS = {
  text: "#1C1917",
  secondary: "#78716C",
  muted: "#A8A29E",
  stone: "#F5F5F4",
};

export default function ProfileItem({
  icon,
  title,
  value,
  onPress,
  trailing,
}: ProfileItemProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.item,
        pressed && onPress && styles.itemPressed,
      ]}
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityLabel={title}
    >
      <View style={styles.itemIcon}>{icon}</View>

      <View style={styles.itemContent}>
        <Text style={styles.itemTitle}>{title}</Text>

        {value ? (
          <Text numberOfLines={1} style={styles.itemValue}>
            {value}
          </Text>
        ) : null}
      </View>

      {trailing ?? (
        onPress ? (
          <ChevronRight
            size={17}
            color={COLORS.muted}
            strokeWidth={1.9}
          />
        ) : null
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    minHeight: 64,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  itemPressed: {
    backgroundColor: "#FAFAF9",
  },
  itemIcon: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 11,
    backgroundColor: COLORS.stone,
  },
  itemContent: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  itemTitle: {
    color: COLORS.text,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: "700",
  },
  itemValue: {
    color: COLORS.secondary,
    fontSize: 10,
    lineHeight: 15,
    fontWeight: "500",
  },
});
