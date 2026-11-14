import React, { useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import TabWrapper from "@/components/shared/TabWrapper";
import StudentSearchBar from "./components/StudentSearchBar";
import DepartmentFilter from "./components/DepartmentFilter";
import StudentRecordCard from "./components/StudentRecordCard";
import { departments, students } from "./data";

export default function StudentsTab() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");
  const [activeDept, setActiveDept] = useState("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return students.filter((student) => {
      const matchesSearch =
        !query ||
        student.name.toLowerCase().includes(query) ||
        student.id.toLowerCase().includes(query);

      const matchesDepartment =
        activeDept === "All" ||
        student.dept === activeDept;

      return matchesSearch && matchesDepartment;
    });
  }, [search, activeDept]);

  const handleExpand = (id: string) => {
    setExpandedId((current) =>
      current === id ? null : id
    );
  };

  const bottomPadding = Math.max(insets.bottom + 120, 100);

  return (
    <TabWrapper
      scroll={false}
      horizontalPadding={false}
    >
      <View style={styles.container}>
        <View style={styles.filters}>
          <StudentSearchBar
            value={search}
            onChangeText={setSearch}
          />

          <DepartmentFilter
            departments={departments}
            activeDepartment={activeDept}
            onSelect={setActiveDept}
          />
        </View>

        <FlatList
          data={filteredStudents}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <StudentRecordCard
              student={item}
              expanded={expandedId === item.id}
              onPress={() => handleExpand(item.id)}
              onScanFace={() => {
                console.log("Scan face:", item.id);
              }}
            />
          )}
          contentContainerStyle={
            filteredStudents.length
              ? [
                  styles.listContent,
                  { paddingBottom: bottomPadding },
                ]
              : [
                  styles.emptyList,
                  { paddingBottom: bottomPadding },
                ]
          }
          ItemSeparatorComponent={() => (
            <View style={styles.separator} />
          )}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>🔍</Text>

              <Text style={styles.emptyTitle}>
                No students found
              </Text>

              <Text style={styles.emptyDescription}>
                Try adjusting your search or filter
              </Text>
            </View>
          }
        />
      </View>
    </TabWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  filters: {
    paddingTop: 6,
    backgroundColor: "#FFFFFF",
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  separator: {
    height: 8,
  },
  emptyList: {
    flexGrow: 1,
    paddingHorizontal: 16,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  emptyIcon: {
    marginBottom: 12,
    fontSize: 40,
  },
  emptyTitle: {
    color: "#475569",
    fontSize: 15,
    fontWeight: "700",
    fontFamily: "Plus Jakarta Sans",
  },
  emptyDescription: {
    marginTop: 4,
    color: "#94A3B8",
    fontSize: 13,
    textAlign: "center",
    fontFamily: "Inter",
  },
});