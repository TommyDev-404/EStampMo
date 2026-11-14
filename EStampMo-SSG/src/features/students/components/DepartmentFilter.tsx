import { theme } from "@/features/utils/theme";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

type DepartmentFilterProps = {
  departments: string[];
  activeDepartment: string;
  onSelect: (department: string) => void;
};

export default function DepartmentFilter({
  departments,
  activeDepartment,
  onSelect,
}: DepartmentFilterProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {departments.map((department) => {
        const active = activeDepartment === department;

        return (
          <Pressable
            key={department}
            onPress={() => onSelect(department)}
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
              {department}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 8,
  },
  filter: {
    minHeight: 38,
    paddingHorizontal: 15,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 19,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8E8EC",
  },
  filterActive: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  filterPressed: {
    opacity: 0.7,
  },
  text: {
    color: "#667085",
    fontSize: 12,
    fontWeight: "600",
    fontFamily: "Plus Jakarta Sans",
  },
  textActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});