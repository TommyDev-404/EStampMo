
import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  MapPin,
} from "lucide-react-native";

import { theme } from "@/utils/theme";

export interface UpcomingEvent {
  id: string;
  name: string;
  location: string;
  date: string;
}

interface UpcomingEventsProps {
  events: UpcomingEvent[];
  onViewAll?: () => void;
  onEventPress?: (event: UpcomingEvent) => void;
}

function formatEventDate(dateString: string) {
  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return {
    day: date.toLocaleDateString("en-PH", {
      day: "2-digit",
    }),
    month: date.toLocaleDateString("en-PH", {
      month: "short",
    }).toUpperCase(),
  };
}

export function UpcomingEvents({
  events,
  onViewAll,
  onEventPress,
}: UpcomingEventsProps) {
  const upcomingEvents = [...events]
    .filter((event) => {
      const [year, month, day] = event.date.split("-").map(Number);
      const eventDate = new Date(year, month - 1, day);
      const today = new Date();

      today.setHours(0, 0, 0, 0);

      return eventDate >= today;
    })
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.headerText}>
          <Text style={styles.title}>Upcoming Events</Text>
          <Text style={styles.subtitle}>
            Stay updated with campus activities
          </Text>
        </View>

        <Pressable
          onPress={onViewAll}
          disabled={!onViewAll}
          style={styles.viewAllButton}
          accessibilityRole="button"
          accessibilityLabel="View all events"
        >
          <Text style={styles.viewAllText}>View all</Text>
          <ArrowRight size={14} color={theme.primary} />
        </Pressable>
      </View>

      {upcomingEvents.length > 0 ? (
        <View style={styles.eventList}>
          {upcomingEvents.map((event, index) => {
            const { day, month } = formatEventDate(event.date);

            return (
              <View key={event.id}>
                <Pressable
                  onPress={() => onEventPress?.(event)}
                  disabled={!onEventPress}
                  style={({ pressed }) => [
                    styles.eventRow,
                    pressed && onEventPress && styles.eventPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={`${event.name}, ${event.location}`}
                >
                  <View style={styles.dateContainer}>
                    <Text style={styles.dateDay}>{day}</Text>
                    <Text style={styles.dateMonth}>{month}</Text>
                  </View>

                  <View style={styles.eventDetails}>
                    <Text style={styles.eventName} numberOfLines={2}>
                      {event.name}
                    </Text>

                    <View style={styles.locationRow}>
                      <MapPin
                        size={12}
                        color={theme.textMuted}
                        strokeWidth={2}
                      />
                      <Text style={styles.locationText} numberOfLines={1}>
                        {event.location}
                      </Text>
                    </View>
                  </View>

                  <ChevronRight
                    size={18}
                    color={theme.textMuted}
                    strokeWidth={1.8}
                  />
                </Pressable>

                {index !== upcomingEvents.length - 1 && (
                  <View style={styles.divider} />
                )}
              </View>
            );
          })}
        </View>
      ) : (
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <CalendarDays size={22} color={theme.textMuted} />
          </View>
          <Text style={styles.emptyTitle}>No upcoming events</Text>
          <Text style={styles.emptySubtitle}>
            Check back later for new campus activities.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 18,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  headerText: {
    flex: 1,
    gap: 5,
  },
  title: {
    color: theme.text,
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: -0.4,
  },
  subtitle: {
    color: theme.textMuted,
    fontSize: 12,
    fontWeight: "400",
  },
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 8,
  },
  viewAllText: {
    color: theme.primary,
    fontSize: 12,
    fontWeight: "700",
  },
  eventList: {
    gap: 0,
  },
  eventRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 13,
    borderRadius: 10,
  },
  eventPressed: {
    opacity: 0.65,
  },
  dateContainer: {
    width: 58,
    height: 62,
    borderRadius: 13,
    backgroundColor: theme.surface,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  dateDay: {
    color: theme.primary,
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  dateMonth: {
    color: theme.textMuted,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.7,
  },
  eventDetails: {
    flex: 1,
    gap: 6,
  },
  eventName: {
    color: theme.text,
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 19,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  locationText: {
    flex: 1,
    color: theme.textMuted,
    fontSize: 11,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.border,
    marginLeft: 72,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 28,
    gap: 8,
    backgroundColor: theme.surface,
    borderRadius: 16,
  },
  emptyIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: theme.elevated,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: {
    color: theme.text,
    fontSize: 13,
    fontWeight: "700",
  },
  emptySubtitle: {
    color: theme.textMuted,
    fontSize: 11,
    textAlign: "center",
  },
});
