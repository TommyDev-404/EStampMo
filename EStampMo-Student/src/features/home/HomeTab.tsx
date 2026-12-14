
import { StyleSheet } from "react-native";
import { router } from "expo-router";

import TabWrapper from "@/components/shared/TabWrapper";
import { GreetingHeader } from "./components/GreetingHeader";
import { FlagCeremonyReminder } from "./components/FlagRaisingReminder";
import { SemesterOverview } from "./components/SemesterOverview";
import {
  UpcomingEvents,
  type UpcomingEvent,
} from "./components/UpcomingEvents";

const PREVIEW_DATA = {
  totalStamps: 24,
  monthlyStamps: 12,
  outstandingBalance: 150,
  unpaidFines: 5,
  flagStamps: {
    completed: 2,
    total: 3,
  },
  eventStamps: {
    completed: 8,
    total: 10,
  },
};

const PREVIEW_EVENTS: UpcomingEvent[] = [
  {
    id: "1",
    name: "Christmas Celebration",
    location: "BCC Main Auditorium",
    date: "2026-12-21",
  },
  {
    id: "2",
    name: "Student Leadership Seminar",
    location: "Function Hall",
    date: "2027-01-08",
  },
  {
    id: "3",
    name: "Sports Festival",
    location: "BCC Gymnasium",
    date: "2027-01-15",
  },
];

export default function HomeTab() {
  return (
    <TabWrapper
      horizontalPadding={false}
      contentContainerStyle={styles.content}
    >
      <GreetingHeader username="John Doe" />

      <FlagCeremonyReminder
        scheduleType="Weekly"
        ceremonyDate="2027-01-11"
        startTime="7:00 AM"
        endTime="8:00 AM"
      />

      {/* 
        <FlagCeremonyReminder
          scheduleType="Monthly"
          ceremonyDate="2026-12-14"
          attendanceOptional={true}
        />
      */}

      <SemesterOverview
        totalStamps={PREVIEW_DATA.totalStamps}
        monthlyStamps={PREVIEW_DATA.monthlyStamps}
        outstandingBalance={PREVIEW_DATA.outstandingBalance}
        unpaidFines={PREVIEW_DATA.unpaidFines}
        flagStamps={PREVIEW_DATA.flagStamps}
        eventStamps={PREVIEW_DATA.eventStamps}
        onBalancePress={() => router.push("/(app)/fines")}
      />

      <UpcomingEvents
        events={PREVIEW_EVENTS}
        onViewAll={() => router.push("/(app)/(tabs)/events")}
        
      />

    </TabWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    gap: 28,
    paddingBottom: 80,
  },
});
