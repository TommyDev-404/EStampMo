import React, { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import TabWrapper from "@/components/shared/TabWrapper";
import { theme } from "@/utils/theme";
import EventCard from "./components/EventCard";
import { Activity } from "./types/ActivityType";

type EventFilter = "All" | "Current" | "Done" | "Upcoming";

type EventStatus = Exclude<EventFilter, "All">;

export const activities: Activity[] = [
  {
    id: "activity-1",
    name: "IT Week",
    location: "College Activity Center",
    category: "Academic",
    startDate: "2026-09-01",
    endDate: "2026-09-04",
    startTime: "8:00 AM",
    endTime: "5:00 PM",
    fine: 320,
    stamps: {
      morningIn: "7:52 AM",
      morningOut: "11:48 AM",
      afternoonIn: "1:02 PM",
      afternoonOut: "4:56 PM",
    },
  },
  {
    id: "activity-2",
    name: "Student Leadership Summit",
    location: "University Convention Hall",
    category: "Leadership",
    startDate: "2026-09-10",
    endDate: "2026-09-10",
    startTime: "8:30 AM",
    endTime: "4:30 PM",
    fine: 80,
    stamps: {
      morningIn: "8:18 AM",
      morningOut: "12:00 PM",
      afternoonIn: "1:03 PM",
      afternoonOut: "4:25 PM",
    },
  },
  {
    id: "activity-3",
    name: "Sports Festival",
    location: "University Sports Complex",
    category: "Sports",
    startDate: "2026-09-16",
    endDate: "2026-09-18",
    startTime: "8:00 AM",
    endTime: "5:00 PM",
    fine: 240,
    stamps: {
      morningIn: "7:54 AM",
      morningOut: "11:45 AM",
      afternoonIn: "1:08 PM",
      afternoonOut: "4:42 PM",
    },
  },
  {
    id: "activity-4",
    name: "Career and Internship Fair",
    location: "Student Activity Center",
    category: "Career",
    startDate: "2026-09-24",
    endDate: "2026-09-24",
    startTime: "9:00 AM",
    endTime: "4:00 PM",
    fine: 80,
    stamps: {
      morningIn: "8:42 AM",
      morningOut: "12:00 PM",
      afternoonIn: "1:10 PM",
      afternoonOut: "3:58 PM",
    },
  },
  {
    id: "activity-5",
    name: "General Student Assembly",
    location: "University Auditorium",
    category: "Assembly",
    startDate: "2026-10-02",
    endDate: "2026-10-02",
    startTime: "8:00 AM",
    endTime: "12:00 PM",
    fine: 40,
    stamps: {
      morningIn: "7:48 AM",
      morningOut: "11:56 AM",
    },
  },
  {
    id: "activity-6",
    name: "Community Outreach Program",
    location: "Barangay Community Center",
    category: "Community",
    startDate: "2026-10-08",
    endDate: "2026-10-09",
    startTime: "8:00 AM",
    endTime: "4:30 PM",
    fine: 160,
    stamps: {
      morningIn: "7:50 AM",
      morningOut: "11:50 AM",
      afternoonIn: "1:00 PM",
      afternoonOut: "4:25 PM",
    },
  },
  {
    id: "activity-7",
    name: "Technology and Innovation Expo",
    location: "Engineering Building",
    category: "Technology",
    startDate: "2026-10-15",
    endDate: "2026-10-17",
    startTime: "8:30 AM",
    endTime: "5:00 PM",
    fine: 240,
    stamps: {
      morningIn: "8:12 AM",
      morningOut: "11:55 AM",
      afternoonIn: "1:05 PM",
      afternoonOut: "4:48 PM",
    },
  },
  {
    id: "activity-8",
    name: "Year-End Student Recognition",
    location: "University Auditorium",
    category: "Recognition",
    startDate: "2026-10-28",
    endDate: "2026-10-28",
    startTime: "1:00 PM",
    endTime: "5:00 PM",
    fine: 40,
    stamps: {
      afternoonIn: "12:42 PM",
      afternoonOut: "4:52 PM",
    },
  },
];

const filters: EventFilter[] = [
  "All",
  "Current",
  "Done",
  "Upcoming",
];

const getTodayDate = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getEventStatus = (
  event: Activity,
  today: string
): EventStatus => {
  if (today < event.startDate) return "Upcoming";
  if (today > event.endDate) return "Done";
  return "Current";
};

export default function EventsTab() {
  const insets = useSafeAreaInsets();
  const [selectedFilter, setSelectedFilter] =
    useState<EventFilter>("All");

  const today = getTodayDate();

  const eventCounts = useMemo(() => {
    return activities.reduce(
      (counts, event) => {
        const status = getEventStatus(event, today);
        counts[status] += 1;
        return counts;
      },
      {
        All: activities.length,
        Current: 0,
        Done: 0,
        Upcoming: 0,
      }
    );
  }, [today]);

  const filteredActivities = useMemo(() => {
    if (selectedFilter === "All") return activities;

    return activities.filter(
      (event) => getEventStatus(event, today) === selectedFilter
    );
  }, [selectedFilter, today]);

  return (
    <TabWrapper
      horizontalPadding={false}
      scroll={false}
    >
      <View style={styles.container}>
        <View style={styles.fixedHeader}>
          <View style={styles.filterContainer}>
            {filters.map((filter) => {
              const isSelected = selectedFilter === filter;
              const count = eventCounts[filter];

              return (
                <Pressable
                  key={filter}
                  onPress={() => setSelectedFilter(filter)}
                  style={[
                    styles.filterButton,
                    isSelected && styles.filterButtonActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      isSelected && styles.filterTextActive,
                    ]}
                  >
                    {filter}
                  </Text>

                  {(filter === "All" || count > 0) && (
                    <View
                      style={ styles.countBadge}
                    >
                      <Text style={styles.countBadgeText}>
                        {count}
                      </Text>
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>

        <FlatList
          style={styles.eventList}
          data={filteredActivities}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <EventCard activity={item} />
          )}
          ItemSeparatorComponent={() => (
            <View style={styles.separator} />
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>
                No {selectedFilter.toLowerCase()} events
              </Text>
              <Text style={styles.emptySubtitle}>
                There are no events in this category right now.
              </Text>
            </View>
          }
          contentContainerStyle={[
            styles.eventListContent,
            {
              paddingBottom: insets.bottom + 90,
            },
          ]}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </TabWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fixedHeader: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    gap: 18,
  },
  filterContainer: {
    flexDirection: "row",
    backgroundColor: theme.surface,
    borderRadius: 12,
    padding: 4,
    gap: 3,
  },
  filterButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingVertical: 10,
    borderRadius: 9,
  },
  filterButtonActive: {
    backgroundColor: theme.primaryDark,
  },
  filterText: {
    color: theme.textMuted,
    fontSize: 10,
    fontWeight: "600",
  },
  filterTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  countBadge: {
    marginTop: -12,
    marginLeft: -4,
    minWidth: 17,
    height: 17,
    paddingHorizontal: 4,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: theme.error,
  },
  countBadgeText: {
    color: theme.text,
    fontSize: 9,
    fontWeight: "700",
  },
  eventList: {
    flex: 1,
  },
  eventListContent: {
    paddingHorizontal: 16,
    paddingTop: 2,
    flexGrow: 1,
  },
  separator: {
    height: 12,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 50,
    gap: 7,
  },
  emptyTitle: {
    color: theme.text,
    fontSize: 14,
    fontWeight: "700",
  },
  emptySubtitle: {
    color: theme.textMuted,
    fontSize: 11,
    textAlign: "center",
  },
});