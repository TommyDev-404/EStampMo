
import React, { useMemo, useRef } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  BottomSheetBackdrop,
  BottomSheetFlatList,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { Check, ChevronDown, X } from "lucide-react-native";

const COLORS = {
  background: "#0C0A09",
  surface: "#1C1917",
  elevated: "#292524",
  border: "#44403C",
  text: "#FAFAF9",
  secondary: "#A8A29E",
  muted: "#78716C",
  primary: "#10B981",
};

type BottomSheetSelectorProps = {
  label: string;
  subtitle: string;
  placeholder: string;
  value: string;
  options: string[];
  onSelect: (value: string) => void;
  icon?: React.ReactNode;
  error?: string;
  onBlur?: () => void;
};

export default function BottomSheetSelector({
  label,
  subtitle,
  placeholder,
  value,
  options,
  onSelect,
  icon,
  error,
  onBlur,
}: BottomSheetSelectorProps) {
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const insets = useSafeAreaInsets();

  const snapPoints = useMemo(() => ["55%", "85%"], []);

  const open = () => {
    onBlur?.();
    requestAnimationFrame(() => bottomSheetRef.current?.present());
  };

  const close = () => bottomSheetRef.current?.dismiss();

  const handleSelect = (option: string) => {
    onSelect(option);
    close();
  };

  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>

      <Pressable
        onPress={open}
        style={[
          styles.selector,
          error && styles.selectorError,
        ]}
      >
        {icon}

        <Text
          numberOfLines={1}
          style={[
            styles.selectorValue,
            !value && styles.placeholder,
          ]}
        >
          {value || placeholder}
        </Text>

        <ChevronDown size={18} color={COLORS.secondary} />
      </Pressable>

      {!!error && (
        <Text style={styles.errorText}>{error}</Text>
      )}

      <BottomSheetModal
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        enablePanDownToClose
        enableDynamicSizing={false}
        backgroundStyle={styles.sheetBackground}
        handleIndicatorStyle={styles.sheetIndicator}
        backdropComponent={(props) => (
          <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            opacity={0.5}
            pressBehavior="close"
          />
        )}
      >
        <BottomSheetView
          style={[
            styles.sheetContainer,
            { paddingBottom: Math.max(insets.bottom, 20) },
          ]}
        >
          <View style={styles.sheetHeader}>
            <View style={styles.sheetHeaderContent}>
              <Text style={styles.sheetTitle}>
                Select {label.toLowerCase()}
              </Text>

              <Text style={styles.sheetSubtitle}>
                {subtitle}
              </Text>
            </View>

            <Pressable
              onPress={close}
              hitSlop={8}
              style={styles.closeButton}
            >
              <X size={18} color={COLORS.secondary} />
            </Pressable>
          </View>

          <BottomSheetFlatList
            data={options}
            keyExtractor={(item) => item}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.sheetList}
            renderItem={({ item }) => {
              const selected = value === item;

              return (
                <Pressable
                  onPress={() => handleSelect(item)}
                  style={[
                    styles.option,
                    selected && styles.optionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      selected && styles.optionTextSelected,
                    ]}
                  >
                    {item}
                  </Text>

                  <View
                    style={[
                      styles.checkContainer,
                      selected && styles.checkContainerSelected,
                    ]}
                  >
                    {selected && (
                      <Check
                        size={15}
                        color={COLORS.text}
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
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: 17,
  },
  fieldLabel: {
    marginBottom: 8,
    color: COLORS.secondary,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  selector: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 15,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
  },
  selectorError: {
    borderColor: "#EF4444",
  },
  selectorValue: {
    flex: 1,
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "500",
  },
  placeholder: {
    color: COLORS.muted,
    fontWeight: "400",
  },
  errorText: {
    marginTop: 6,
    color: "#F87171",
    fontSize: 10,
    fontWeight: "500",
  },
  sheetBackground: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
  },
  sheetIndicator: {
    width: 38,
    height: 4,
    backgroundColor: COLORS.border,
  },
  sheetContainer: {
    flex: 1,
    paddingTop: 12,
    paddingHorizontal: 20,
  },
  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 22,
  },
  sheetHeaderContent: {
    flex: 1,
    minWidth: 0,
  },
  sheetTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "800",
  },
  sheetSubtitle: {
    marginTop: 5,
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: "500",
  },
  closeButton: {
    width: 36,
    height: 36,
    marginLeft: 12,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: COLORS.background,
  },
  sheetList: {
    paddingBottom: 12,
  },
  option: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 10,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
  },
  optionSelected: {
    backgroundColor: "#064E3B",
    borderColor: COLORS.primary,
  },
  optionText: {
    flex: 1,
    paddingRight: 12,
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "600",
  },
  optionTextSelected: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  checkContainer: {
    width: 26,
    height: 26,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
  },
  checkContainerSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
});
