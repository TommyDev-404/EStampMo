import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";
import { Bot, ChevronLeft } from "lucide-react-native";
import { theme } from "@/utils/theme";

export default function AiHeader() {
  return (
    <View style={styles.header}>
      <Pressable
        onPress={() => router.back()}
        style={({ pressed }) => [
          styles.backButton,
          pressed && styles.pressed,
        ]}
        hitSlop={8}
      >
        <ChevronLeft
          size={22}
          color={theme.text}
          strokeWidth={2}
        />
      </Pressable>

      <View style={styles.botIcon}>
        <Bot
          size={21}
          color={theme.primary}
          strokeWidth={2}
        />
        <View style={styles.onlineDot} />
      </View>

      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>eStampMo Assistant</Text>

          <View style={styles.aiBadge}>
            <Text style={styles.aiBadgeText}>AI</Text>
          </View>
        </View>

        <View style={styles.statusRow}>
          <Text style={styles.statusText}>
            Online · Ready to help
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 13,
    backgroundColor: theme.bg,
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  botIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.surface,
    position: "relative",
  },
  onlineDot: {
    position: "absolute",
    right: 1,
    bottom: 1,
    width: 9,
    height: 9,
    borderRadius: 999,
    backgroundColor: theme.primary,
    borderWidth: 2,
    borderColor: theme.bg,
  },
  info: {
    flex: 1,
    marginLeft: 11,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.text,
    letterSpacing: -0.2,
  },
  aiBadge: {
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: theme.surface,
  },
  aiBadgeText: {
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.5,
    color: theme.primary,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    marginRight: 6,
    backgroundColor: theme.primary,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "500",
    color: theme.textMuted,
  },
  pressed: {
    opacity: 0.6,
  },
});