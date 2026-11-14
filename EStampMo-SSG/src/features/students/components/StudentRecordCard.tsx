import { theme } from "@/features/utils/theme";
import {
  ChevronDown,
  ScanFace,
} from "lucide-react-native";
import { Pressable, Image, StyleSheet, Text, View } from "react-native";
import type { Student } from "../data";

type StudentRecordCardProps = {
  student: Student;
  expanded: boolean;
  onPress: () => void;
  onScanFace?: () => void;
};

export default function StudentRecordCard({
  student,
  expanded,
  onPress,
  onScanFace,
}: StudentRecordCardProps) {
  const isSynced = student.status === "synced";

  return (
    <View style={styles.card}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.mainPressable,
          pressed && styles.pressed,
        ]}
      >
        <View style={styles.mainContent}>
          <View style={styles.avatarWrapper}>
            <Image
              source={{ uri: student.image }}
              style={styles.avatar}
            />

            <View
              style={[
                styles.statusDot,
                isSynced
                  ? styles.syncedDot
                  : styles.pendingDot,
              ]}
            />
          </View>

          <View style={styles.studentInfo}>
            <Text
              numberOfLines={1}
              style={styles.name}
            >
              {student.name}
            </Text>

            <Text
              numberOfLines={1}
              style={styles.studentId}
            >
              {student.id}
            </Text>

            <Text
              numberOfLines={1}
              style={styles.course}
            >
              {student.course}
            </Text>
          </View>

          <View style={styles.rightContent}>
            <View style={styles.departmentBadge}>
              <Text
                numberOfLines={1}
                style={styles.departmentText}
              >
                {student.dept}
              </Text>
            </View>

            <View
              style={[
                styles.chevron,
                expanded && styles.chevronExpanded,
              ]}
            >
              <ChevronDown
                size={16}
                color="#98A2B3"
                strokeWidth={2.2}
              />
            </View>
          </View>
        </View>
      </Pressable>

      {expanded && (
        <View style={styles.expandedContent}>
          <View style={styles.divider} />

          <View style={styles.detailsGrid}>
            <DetailItem
              label="Year Level"
              value={student.year}
            />

            <DetailItem
              label="Department"
              value={student.dept}
            />

            <DetailItem
              label="Sync Status"
              value={isSynced ? "Synced" : "Pending"}
              valueStyle={
                isSynced
                  ? styles.syncedText
                  : styles.pendingText
              }
            />

            <DetailItem
              label="Last Updated"
              value={student.updated}
            />
          </View>

          <Pressable
            onPress={onScanFace}
            style={({ pressed }) => [
              styles.scanButton,
              pressed && styles.scanButtonPressed,
            ]}
          >
            <ScanFace
              size={18}
              color="#FFFFFF"
              strokeWidth={2.2}
            />

            <Text style={styles.scanText}>
              Scan Face for Attendance
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

type DetailItemProps = {
  label: string;
  value: string;
  valueStyle?: object;
};

function DetailItem({
  label,
  value,
  valueStyle,
}: DetailItemProps) {
  return (
    <View style={styles.detailItem}>
      <Text style={styles.detailLabel}>
        {label}
      </Text>

      <Text
        numberOfLines={1}
        style={[styles.detailValue, valueStyle]}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#EAECF0",
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    shadowColor: "#101828",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  mainPressable: {
    width: "100%",
  },
  pressed: {
    opacity: 0.96,
  },
  mainContent: {
    minHeight: 78,
    paddingHorizontal: 14,
    paddingVertical: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatarWrapper: {
    position: "relative",
    width: 48,
    height: 48,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#F2F4F7",
  },
  statusDot: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  syncedDot: {
    backgroundColor: "#12B76A",
  },
  pendingDot: {
    backgroundColor: "#F79009",
  },
  studentInfo: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    color: "#101828",
    fontSize: 14,
    lineHeight: 19,
    fontWeight: "700",
    fontFamily: "Plus Jakarta Sans",
  },
  studentId: {
    marginTop: 1,
    color: "#98A2B3",
    fontSize: 11,
    lineHeight: 15,
    fontWeight: "500",
    fontFamily: "Inter",
  },
  course: {
    marginTop: 2,
    color: "#667085",
    fontSize: 11,
    lineHeight: 15,
    fontWeight: "500",
    fontFamily: "Inter",
  },
  rightContent: {
    alignItems: "flex-end",
    justifyContent: "center",
    gap: 8,
    maxWidth: 90,
  },
  departmentBadge: {
    maxWidth: 82,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#F9F0F2",
  },
  departmentText: {
    color: theme.primary,
    fontSize: 10,
    lineHeight: 13,
    fontWeight: "700",
    fontFamily: "Plus Jakarta Sans",
  },
  chevron: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F8F9FA",
  },
  chevronExpanded: {
    backgroundColor: "#F4F5F7",
  },
  expandedContent: {
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  divider: {
    height: 1,
    marginBottom: 12,
    backgroundColor: "#F2F4F7",
  },
  detailsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  detailItem: {
    width: "48%",
    minHeight: 56,
    paddingHorizontal: 11,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: "#F0F2F5",
    borderRadius: 12,
    backgroundColor: "#FAFAFA",
  },
  detailLabel: {
    color: "#98A2B3",
    fontSize: 10,
    lineHeight: 14,
    fontWeight: "600",
    fontFamily: "Inter",
  },
  detailValue: {
    marginTop: 3,
    color: "#344054",
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "700",
    fontFamily: "Plus Jakarta Sans",
  },
  syncedText: {
    color: "#12B76A",
  },
  pendingText: {
    color: "#F79009",
  },
  scanButton: {
    height: 44,
    marginTop: 10,
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: theme.primary,
  },
  scanButtonPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
  scanText: {
    color: "#FFFFFF",
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "700",
    fontFamily: "Plus Jakarta Sans",
  },
});