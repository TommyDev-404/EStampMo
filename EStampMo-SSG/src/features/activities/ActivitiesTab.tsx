import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import TabWrapper from "@/components/shared/TabWrapper";
import { theme } from "@/features/utils/theme";
import ActivityCard from "./components/ActivityCard";
import { Activity } from "./types/ActivityType";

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

export default function ActivitiesTab() {
  const insets = useSafeAreaInsets();

  return (
    <TabWrapper horizontalPadding={false} scroll={false}>
        <FlatList
          data={activities}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ActivityCard activity={item} />
          )}
          contentContainerStyle={[
            styles.list,
            {
              paddingBottom: insets.bottom + 80,
            },
          ]}
          showsVerticalScrollIndicator={false}
        />
    </TabWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  title: {
    fontSize: 10,
    fontWeight: "800",
    color: theme.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.7,
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 10,
  },
});