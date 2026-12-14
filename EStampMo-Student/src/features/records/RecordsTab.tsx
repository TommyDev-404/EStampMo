
import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import TabWrapper from "@/components/shared/TabWrapper";
import { theme } from "@/utils/theme";

import { AttendanceSummary } from "./components/AttendanceSummary";
import { EmptyState } from "./components/EmptyState";
import { EventCard } from "./components/EventCard";
import { EventDetails } from "./components/EventDetails";
import { FlagCeremonyItem } from "./components/FlagCeremonyItem";
import { MonthFilter } from "./components/MonthFilter";
import { RecordTypeFilter } from "./components/RecordTypeFilter";

import type {
  MonthFilter as MonthFilterType,
  RecordType,
} from "./types/records.types";

import type {
  EventRecord,
  FlagRecord,
} from "./types/records.types";

import { getDate, getEventStats } from "./utils/records.helpers";

// Mock Data
const flagRecords: FlagRecord[] = [
  {
    id: "flag-1",
    title: "Monday Flag Ceremony",
    date: "2026-12-07",
    startTime: "7:00 AM",
    endTime: "8:00 AM",
    status: "done",
    fine: 0,
  },
   {
    id: "flag-1",
    title: "Monday Flag Ceremony",
    date: "2026-12-07",
    startTime: "7:00 AM",
    endTime: "8:00 AM",
    status: "done",
    fine: 0,
  },
   {
    id: "flag-1",
    title: "Monday Flag Ceremony",
    date: "2026-12-07",
    startTime: "7:00 AM",
    endTime: "8:00 AM",
    status: "done",
    fine: 0,
  },
   {
    id: "flag-1",
    title: "Monday Flag Ceremony",
    date: "2026-12-07",
    startTime: "7:00 AM",
    endTime: "8:00 AM",
    status: "done",
    fine: 0,
  },
   {
    id: "flag-1",
    title: "Monday Flag Ceremony",
    date: "2026-12-07",
    startTime: "7:00 AM",
    endTime: "8:00 AM",
    status: "done",
    fine: 0,
  },
   {
    id: "flag-1",
    title: "Monday Flag Ceremony",
    date: "2026-12-07",
    startTime: "7:00 AM",
    endTime: "8:00 AM",
    status: "done",
    fine: 0,
  },
  {
    id: "flag-2",
    title: "Monday Flag Ceremony",
    date: "2026-11-30",
    startTime: "7:00 AM",
    endTime: "8:00 AM",
    status: "absent",
    fine: 30,
  },
  {
    id: "flag-3",
    title: "Monday Flag Ceremony",
    date: "2026-11-23",
    startTime: "7:00 AM",
    endTime: "8:00 AM",
    status: "done",
    fine: 0,
  },
  {
    id: "flag-4",
    title: "Monday Flag Ceremony",
    date: "2026-11-16",
    startTime: "7:00 AM",
    endTime: "8:00 AM",
    status: "done",
    fine: 0,
  },
];

const eventRecords: EventRecord[] = [
  {
    id: "event-1",
    title: "Foundation Day",
    startDate: "2026-12-08",
    endDate: "2026-12-11",
    fine: 0,
    days: [
      {
        id: "foundation-day-1",
        date: "2026-12-08",
        stamps: [
          { id: "foundation-1", label: "Morning In", time: "7:15 AM", status: "present" },
          { id: "foundation-2", label: "Morning Out", time: "11:58 AM", status: "present" },
          { id: "foundation-3", label: "Afternoon In", time: "12:48 PM", status: "present" },
          { id: "foundation-4", label: "Afternoon Out", time: "4:32 PM", status: "present" },
        ],
      },
      {
        id: "foundation-day-2",
        date: "2026-12-09",
        stamps: [
          { id: "foundation-5", label: "Morning In", time: "7:20 AM", status: "present" },
          { id: "foundation-6", label: "Morning Out", time: "11:50 AM", status: "present" },
          { id: "foundation-7", label: "Afternoon In", time: null, status: "absent" },
          { id: "foundation-8", label: "Afternoon Out", time: "4:35 PM", status: "present" },
        ],
      },
      {
        id: "foundation-day-3",
        date: "2026-12-10",
        stamps: [
          { id: "foundation-9", label: "Morning In", time: "7:12 AM", status: "present" },
          { id: "foundation-10", label: "Morning Out", time: "11:55 AM", status: "present" },
          { id: "foundation-11", label: "Afternoon In", time: "12:52 PM", status: "present" },
          { id: "foundation-12", label: "Afternoon Out", time: null, status: "absent" },
        ],
      },
      {
        id: "foundation-day-4",
        date: "2026-12-11",
        stamps: [
          { id: "foundation-13", label: "Morning In", time: "7:25 AM", status: "present" },
          { id: "foundation-14", label: "Morning Out", time: null, status: "absent" },
          { id: "foundation-15", label: "Afternoon In", time: "12:45 PM", status: "present" },
          { id: "foundation-16", label: "Afternoon Out", time: "4:28 PM", status: "present" },
        ],
      },
    ],
  },
  {
    id: "event-2",
    title: "Intramurals",
    startDate: "2026-11-20",
    endDate: "2026-11-20",
    fine: 20,
    days: [
      {
        id: "intramurals-day-1",
        date: "2026-11-20",
        stamps: [
          { id: "intramurals-1", label: "Morning In", time: "7:30 AM", status: "present" },
          { id: "intramurals-2", label: "Morning Out", time: "11:55 AM", status: "present" },
          { id: "intramurals-3", label: "Afternoon In", time: null, status: "absent" },
          { id: "intramurals-4", label: "Afternoon Out", time: null, status: "absent" },
        ],
      },
    ],
  },
  {
    id: "event-3",
    title: "Leadership Seminar",
    startDate: "2026-11-12",
    endDate: "2026-11-12",
    fine: 20,
    days: [
      {
        id: "leadership-day-1",
        date: "2026-11-12",
        stamps: [
          { id: "leadership-1", label: "Morning In", time: null, status: "absent" },
          { id: "leadership-2", label: "Morning Out", time: null, status: "absent" },
          { id: "leadership-3", label: "Afternoon In", time: null, status: "absent" },
          { id: "leadership-4", label: "Afternoon Out", time: null, status: "absent" },
        ],
      },
    ],
  },
];

export default function RecordsTab() {
  const [recordType, setRecordType] =
    useState<RecordType>("flag_ceremony");

  const [selectedMonth, setSelectedMonth] =
    useState<MonthFilterType>("all");

  const [selectedEventId, setSelectedEventId] =
    useState<string | null>(null);

  const selectedEvent = eventRecords.find(
    (event) => event.id === selectedEventId,
  );

  const flagAttendance = flagRecords.filter(
    (record) => record.status === "done",
  ).length;

  const flagFines = flagRecords.reduce(
    (total, record) => total + record.fine,
    0,
  );

  const eventStats = eventRecords.reduce(
    (result, event) => {
      const stats = getEventStats(event);

      result.attended += stats.attended;
      result.total += stats.total;
      result.fines += event.fine;

      return result;
    },
    { attended: 0, total: 0, fines: 0 },
  );

  const availableMonths = useMemo(() => {
    const grouped = new Map<
      number,
      { attended: number; total: number }
    >();

    flagRecords.forEach((record) => {
      const month = getDate(record.date).getMonth();

      const current = grouped.get(month) ?? {
        attended: 0,
        total: 0,
      };

      current.total += 1;

      if (record.status === "done") {
        current.attended += 1;
      }

      grouped.set(month, current);
    });

    return Array.from(grouped.entries()).sort(
      ([a], [b]) => b - a,
    );
  }, []);

  const filteredFlagRecords = flagRecords.filter(
    (record) =>
      selectedMonth === "all" ||
      getDate(record.date).getMonth() === selectedMonth,
  );

  const changeRecordType = (type: RecordType) => {
    setRecordType(type);
    setSelectedEventId(null);
    setSelectedMonth("all");
  };

  return (
    <TabWrapper
      scroll={false}
      contentContainerStyle={styles.content}
    >
      {/* Record Type Filter - Fixed */}
      <RecordTypeFilter
        value={recordType}
        onChange={changeRecordType}
      />

      {recordType === "flag_ceremony" ? (
        <>
          {/* Attendance Summary - Fixed */}
          <AttendanceSummary
            attended={flagAttendance}
            total={flagRecords.length}
            fines={flagFines}
          />

          {/* Month Filter - Fixed */}
          <View>
            <MonthFilter
              months={availableMonths}
              value={selectedMonth}
              onChange={setSelectedMonth}
            />
          </View>

          {/* Attendance History - Scrollable */}
          <View style={styles.historySection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Attendance History
              </Text>

              <Text style={styles.sectionCaption}>
                {filteredFlagRecords.length} records
              </Text>
            </View>

            <ScrollView
              style={styles.historyScroll}
              contentContainerStyle={styles.historyContent}
              showsVerticalScrollIndicator={false}
            >
              {filteredFlagRecords.length > 0 ? (
                filteredFlagRecords.map((record) => (
                  <FlagCeremonyItem
                    key={record.id}
                    record={record}
                  />
                ))
              ) : (
                <EmptyState
                  message="No flag ceremony records for this month."
                />
              )}
            </ScrollView>
          </View>
        </>
      ) : selectedEvent ? (
        <EventDetails
          event={selectedEvent}
          onBack={() => setSelectedEventId(null)}
        />
      ) : (
        <>
          {/* Attendance Summary - Fixed */}
          <AttendanceSummary
            attended={eventStats.attended}
            total={eventStats.total}
            fines={eventStats.fines}
          />

          {/* Event History - Scrollable */}
          <View style={styles.historySection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Event History
              </Text>

              <Text style={styles.sectionCaption}>
                {eventRecords.length} events
              </Text>
            </View>

            <ScrollView
              style={styles.historyScroll}
              contentContainerStyle={styles.historyContent}
              showsVerticalScrollIndicator={false}
            >
              {eventRecords.length > 0 ? (
                eventRecords.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onPress={() => setSelectedEventId(event.id)}
                  />
                ))
              ) : (
                <EmptyState
                  message="No event records available."
                />
              )}
            </ScrollView>
          </View>
        </>
      )}
    </TabWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    gap: 12,
    paddingBottom: 16,
  },
  historySection: {
    flex: 1,
    minHeight: 0,
    gap: 12,
  },
  historyScroll: {
    flex: 1,
  },
  historyContent: {
    gap: 12,
    paddingHorizontal: 4,
    paddingTop: 4,
    paddingBottom: 70,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.text,
  },
  sectionCaption: {
    fontSize: 12,
    fontWeight: "500",
    color: theme.textMuted,
  },
});


