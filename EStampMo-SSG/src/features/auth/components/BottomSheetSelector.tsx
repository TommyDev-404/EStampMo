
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
import { theme } from "@/utils/theme";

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

        <ChevronDown size={18} color={theme.textMuted} />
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
              <Text style={styles.sheetTitle}>{label}</Text>

              <Text style={styles.sheetSubtitle}>
                {subtitle}
              </Text>
            </View>

            <Pressable
              onPress={close}
              hitSlop={8}
              style={styles.closeButton}
            >
              <X size={18} color={theme.textMuted} />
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
                        color="#FFFFFF"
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
  selector: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 15,
    backgroundColor: "#FAFAF9",
    borderWidth: 1,
    borderColor: "#E7E5E4",
    borderRadius: 12,
  },
  selectorError: {
    borderColor: theme.error,
  },
  selectorValue: {
    flex: 1,
    color: "#1C1917",
    fontSize: 12,
    fontWeight: "500",
  },
  placeholder: {
    color: theme.textMuted,
    fontWeight: "400",
  },
  errorText: {
    marginTop: 6,
    color: theme.error,
    fontSize: 10,
    fontWeight: "500",
  },
  sheetBackground: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
  },
  sheetIndicator: {
    width: 38,
    height: 4,
    backgroundColor: theme.textSub,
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
    color: theme.border,
    fontSize: 18,
    fontWeight: "800",
  },
  sheetSubtitle: {
    marginTop: 5,
    color: theme.textMuted,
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
    backgroundColor: "#FAFAF9",
  },
  sheetList: {
    paddingBottom: 12,
  },
  option: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    marginBottom: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E7E5E4",
    borderRadius: 12,
  },
  optionSelected: {
    backgroundColor: theme.primaryLight,
    borderColor: theme.primary,
  },
  optionText: {
    flex: 1,
    paddingRight: 12,
    color: "#1C1917",
    fontSize: 12,
    fontWeight: "500",
  },
  optionTextSelected: {
    color: theme.primaryDark,
    fontWeight: "700",
  },
  checkContainer: {
    width: 26,
    height: 26,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FAFAF9",
    borderWidth: 1,
    borderColor: "#E7E5E4",
    borderRadius: 8,
  },
  checkContainerSelected: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
});
