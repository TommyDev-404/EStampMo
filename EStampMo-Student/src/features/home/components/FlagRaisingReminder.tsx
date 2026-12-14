
import { StyleSheet, Text, View } from "react-native";
import {
  Clock3,
  Flag,
  Info,
  Sunrise,
  BookOpen,
} from "lucide-react-native";

import { theme } from "@/utils/theme";

interface FlagCeremonyReminderProps {
  scheduleType: "Weekly" | "Monthly";
  ceremonyDate: string;
  startTime?: string;
  endTime?: string;
  reminderText?: string;
  attendanceOptional?: boolean;
}

export function FlagCeremonyReminder({
  scheduleType,
  ceremonyDate,
  startTime = "7:00 AM",
  endTime = "8:00 AM",
  reminderText = "Please arrive early and wear your proper school uniform.",
  attendanceOptional = false,
}: FlagCeremonyReminderProps) {
  const formatDate = (dateString: string) => {
    const [year, month, day] = dateString.split("-").map(Number);
    const date = new Date(year, month - 1, day);

    return {
      day: date.toLocaleDateString("en-PH", {
        weekday: "long",
      }),
      date: date.toLocaleDateString("en-PH", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    };
  };

  const { day, date } = formatDate(ceremonyDate);

  if (attendanceOptional) {
    return (
      <View style={[styles.container, styles.optionalContainer]}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.optionalIconContainer}>
              <BookOpen size={20} color={theme.text} strokeWidth={2} />
            </View>

            <View style={styles.headerText}>
              <Text style={styles.title}>Flag Ceremony</Text>
              <Text style={styles.optionalSubtitle}>
                Booklet payment period
              </Text>
            </View>
          </View>

          <View style={styles.optionalStatus}>
            <Text style={styles.statusText}>Optional</Text>
          </View>
        </View>

        <View style={styles.optionalMessage}>
          <Text style={styles.optionalTitle}>
            Attendance is currently optional
          </Text>

          <Text style={styles.optionalText}>
            Flag ceremony attendance is not required during the booklet
            payment period. You may still attend if you wish.
          </Text>
        </View>

        <View style={styles.optionalReminder}>
          <Info size={16} color="#60A5FA" strokeWidth={2} />

          <Text style={styles.optionalReminderText}>
            No attendance requirement or flag ceremony penalty applies
            during this period.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.iconContainer}>
            <Flag size={20} color="#FFFFFF" strokeWidth={2} />
          </View>

          <View style={styles.headerText}>
            <Text style={styles.title}>Flag Ceremony</Text>
            <Text style={styles.subtitle}>Upcoming schedule</Text>
          </View>
        </View>

        <View style={styles.status}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>Upcoming</Text>
        </View>
      </View>

      <View style={styles.assignment}>
        <Text style={styles.sectionLabel}>ASSIGNED SCHEDULE</Text>
        <Text style={styles.assignmentValue}>{scheduleType}</Text>
      </View>

      <View style={styles.scheduleCard}>
        <Text style={styles.sectionLabel}>NEXT CEREMONY</Text>

        <View style={styles.dateRow}>
          <Text style={styles.dayText}>{day},</Text>
          <Text style={styles.dateText}>{date}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.timeRow}>
          <View style={styles.timeInfo}>
            <Clock3 size={18} color="#FFFFFF" strokeWidth={2} />
            <Text style={styles.timeText}>
              {startTime} – {endTime}
            </Text>
          </View>

          <Sunrise size={22} color="#D1FAE5" strokeWidth={1.8} />
        </View>
      </View>

      <View style={styles.reminder}>
        <Info size={16} color="#D1FAE5" strokeWidth={2} />

        <View style={styles.reminderContent}>
          <Text style={styles.reminderTitle}>A friendly reminder</Text>
          <Text style={styles.reminderText}>{reminderText}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#047857",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(167, 243, 208, 0.2)",
    padding: 18,
    gap: 20,
    overflow: "hidden",
  },
  optionalContainer: {
    backgroundColor: theme.surface,
    borderColor: theme.border,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "rgba(255, 255, 255, 0.14)",
    alignItems: "center",
    justifyContent: "center",
  },
  optionalIconContainer: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: theme.elevated,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: {
    gap: 3,
  },
  title: {
    color: theme.text,
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  subtitle: {
    color: "#D1FAE5",
    fontSize: 12,
    fontWeight: "500",
  },
  optionalSubtitle: {
    color: theme.textMuted,
    fontSize: 12,
    fontWeight: "500",
  },
  status: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255, 255, 255, 0.14)",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#86EFAC",
  },
  statusText: {
    color: theme.text,
    fontSize: 11,
    fontWeight: "700",
  },
  optionalStatus: {
    backgroundColor: "#17263A",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },
  assignment: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionLabel: {
    color: "#D1FAE5",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.9,
  },
  assignmentValue: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  scheduleCard: {
    backgroundColor: "rgba(0, 0, 0, 0.13)",
    borderRadius: 17,
    padding: 16,
    gap: 15,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.09)",
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "baseline",
    flexWrap: "wrap",
    gap: 5,
  },
  dayText: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  dateText: {
    color: "#A7F3D0",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: -0.4,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255, 255, 255, 0.16)",
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  timeInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  timeText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  reminder: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  reminderContent: {
    flex: 1,
    gap: 4,
  },
  reminderTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  reminderText: {
    color: "#D1FAE5",
    fontSize: 11,
    lineHeight: 17,
    fontWeight: "400",
  },
  optionalMessage: {
    gap: 7,
  },
  optionalTitle: {
    color: theme.text,
    fontSize: 15,
    fontWeight: "800",
  },
  optionalText: {
    color: theme.textSub,
    fontSize: 12,
    lineHeight: 19,
  },
  optionalReminder: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 9,
    backgroundColor: "#17263A",
    padding: 12,
    borderRadius: 12,
  },
  optionalReminderText: {
    flex: 1,
    color: "#BFDBFE",
    fontSize: 11,
    lineHeight: 17,
  },
});
