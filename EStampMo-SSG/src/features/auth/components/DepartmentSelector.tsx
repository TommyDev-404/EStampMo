import React, {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useRef,
} from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, X } from "lucide-react-native";

import { theme } from "@/features/utils/theme";
import { useGetDepartments } from "@/hooks/useGetDepartments";

export type Department = {
  id: number;
  code: string;
  name: string;
};

export interface DepartmentSelectorRef {
  open: () => void;
  close: () => void;
}

interface DepartmentSelectorProps {
  value: Department | null;
  onChange: (department: Department) => void;
}

const DepartmentSelector = forwardRef<
  DepartmentSelectorRef,
  DepartmentSelectorProps
>(({ value, onChange }, ref) => {
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const insets = useSafeAreaInsets();

  const { data: departments = [] } = useGetDepartments();

  const snapPoints = useMemo(() => ["58%", "72%"], []);

  useImperativeHandle(ref, () => ({
    open: () => {
      requestAnimationFrame(() => {
        bottomSheetRef.current?.present();
      });
    },
    close: () => {
      bottomSheetRef.current?.dismiss();
    },
  }));

  const handleSelect = (department: Department) => {
    onChange(department);
    bottomSheetRef.current?.dismiss();
  };

  const handleClose = () => {
    bottomSheetRef.current?.dismiss();
  };

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      enablePanDownToClose
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.indicator}
      backdropComponent={(props) => (
        <BottomSheetBackdrop
          {...props}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
          opacity={0.45}
          pressBehavior="close"
        />
      )}
    >
      <BottomSheetView
        style={[
          styles.container,
          { paddingBottom: Math.max(insets.bottom, 20) },
        ]}
      >
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Select Department</Text>
            <Text style={styles.subtitle}>
              Choose your college or department
            </Text>
          </View>

          <Pressable
            onPress={handleClose}
            hitSlop={6}
            style={({ pressed }) => [
              styles.closeButton,
              pressed && styles.pressed,
            ]}
          >
            <X
              size={18}
              color={theme.textMuted}
              strokeWidth={2}
            />
          </Pressable>
        </View>

        <FlatList
          data={departments as Department[]}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => {
            const selected = value?.id === item.id;

            return (
              <Pressable
                onPress={() => handleSelect(item)}
                style={({ pressed }) => [
                  styles.departmentItem,
                  selected && styles.departmentItemSelected,
                  pressed && styles.itemPressed,
                ]}
              >
                <View style={styles.itemContent}>
                  <Text
                    style={[
                      styles.departmentCode,
                      selected && styles.departmentTextSelected,
                    ]}
                  >
                    {item.code}
                  </Text>

                  <Text
                    style={[
                      styles.departmentText,
                      selected && styles.departmentTextSelected,
                    ]}
                  >
                    {item.name}
                  </Text>
                </View>

                <View
                  style={[
                    styles.checkContainer,
                    selected && styles.checkContainerSelected,
                  ]}
                >
                  {selected && (
                    <Check
                      size={15}
                      color={theme.surface}
                      strokeWidth={2.8}
                    />
                  )}
                </View>
              </Pressable>
            );
          }}
        />
      </BottomSheetView>
    </BottomSheetModal>
  );
});

DepartmentSelector.displayName = "DepartmentSelector";

export default DepartmentSelector;

const styles = StyleSheet.create({
  background: {
    backgroundColor: theme.surface,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
  },
  indicator: {
    width: 38,
    height: 4,
    backgroundColor: theme.border,
  },
  container: {
    flex: 1,
    paddingTop: 8,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 18,
  },
  headerContent: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    color: theme.text,
    fontSize: 17,
    fontWeight: "800",
    letterSpacing: -0.2,
  },
  subtitle: {
    marginTop: 3,
    color: theme.textMuted,
    fontSize: 10,
    fontWeight: "500",
  },
  closeButton: {
    width: 34,
    height: 34,
    marginLeft: 12,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: theme.bg,
  },
  listContent: {
    paddingBottom: 8,
  },
  departmentItemSelected: {
    backgroundColor: "#F5F5F4",
    borderColor: "#292524",
  },
  
  departmentTextSelected: {
    color: "#292524",
    fontWeight: "700",
  },
  
  checkContainerSelected: {
    backgroundColor: "#292524",
    borderColor: "#292524",
  },
  departmentItem: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginBottom: 8,
    backgroundColor: theme.bg,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 14,
  },
  itemContent: {
    flex: 1,
    paddingRight: 12,
  },
  departmentCode: {
    marginBottom: 3,
    color: theme.textMuted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  departmentText: {
    color: theme.text,
    fontSize: 13,
    fontWeight: "600",
    lineHeight: 19,
  },
  checkContainer: {
    width: 26,
    height: 26,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 8,
  },
  pressed: {
    opacity: 0.75,
  },
  itemPressed: {
    opacity: 0.8,
  },
});