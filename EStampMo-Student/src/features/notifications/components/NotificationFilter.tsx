
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";
import type { NotificationType } from "../mockData";
import { theme } from "@/utils/theme";

type NotificationFilterProps = {
  filters: NotificationType[];
  activeFilter: NotificationType | "ALL";
  onSelect: (filter: NotificationType | "ALL") => void;
};

const filterLabels: Record<NotificationType, string> = {
  STAMP_REMINDER: "Stamp Reminder",
  EVENT_UPCOMING: "Upcoming Event",
  STAMP_RECORDED: "Stamp Recorded",
  MISSING_STAMP: "Missing Stamp",
  EVENT_UPDATED: "Event Updated",
  EVENT_CANCELLED: "Event Cancelled",
};

export default function NotificationFilter({
  filters,
  activeFilter,
  onSelect,
}: NotificationFilterProps) {
  const allFilters: (NotificationType | "ALL")[] = [
    "ALL",
    ...filters,
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {allFilters.map((filter) => {
        const active = activeFilter === filter;
        const label = filter === "ALL" ? "All" : filterLabels[filter];

        return (
          <Pressable
            key={filter}
            onPress={() => onSelect(filter)}
            style={({ pressed }) => [
              styles.filter,
              active && styles.filterActive,
              pressed && styles.filterPressed,
            ]}
          >
            <Text
              numberOfLines={1}
              style={[
                styles.text,
                active && styles.textActive,
              ]}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: 4,
    gap: 8,
    alignItems: "center",
    backgroundColor: theme.bg,
  },
  filter: {
    minHeight: 36,
    paddingHorizontal: 15,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: theme.elevated,
    borderWidth: 1,
    borderColor: theme.border,
  },
  filterActive: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  filterPressed: {
    opacity: 0.75,
  },
  text: {
    color: theme.textMuted,
    fontSize: 11,
    fontWeight: "600",
    fontFamily: "Plus Jakarta Sans",
  },
  textActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
