import React, {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { X } from "lucide-react-native";
import { theme } from "@/features/utils/theme";

export type EditField =
  | "fullName"
  | "email"
  | "department";

export interface EditProfileSheetRef {
  open: (field: EditField, value: string) => void;
  close: () => void;
}

interface EditProfileSheetProps {
  onSave: (field: EditField, value: string) => void;
}

const fieldConfig: Record<
  EditField,
  {
    title: string;
    label: string;
    placeholder: string;
  }
> = {
  fullName: {
    title: "Edit Full Name",
    label: "Full Name",
    placeholder: "Enter your full name",
  },
  email: {
    title: "Edit Email Address",
    label: "Email Address",
    placeholder: "Enter your email address",
  },
  department: {
    title: "Edit Department",
    label: "Department",
    placeholder: "Enter your department",
  },
};

const EditProfileSheet = forwardRef<
  EditProfileSheetRef,
  EditProfileSheetProps
>(({ onSave }, ref) => {
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const insets = useSafeAreaInsets();

  const snapPoints = useMemo(() => ["30%"], []);

  const [field, setField] =
    useState<EditField>("fullName");

  const [inputValue, setInputValue] = useState("");

  const config = fieldConfig[field];

  useImperativeHandle(ref, () => ({
    open: (nextField, value) => {
      setField(nextField);
      setInputValue(value);

      requestAnimationFrame(() => {
        bottomSheetRef.current?.present();
      });
    },
    close: () => {
      bottomSheetRef.current?.dismiss();
    },
  }));

  const handleSave = () => {
    const trimmedValue = inputValue.trim();

    if (!trimmedValue) {
      return;
    }

    onSave(field, trimmedValue);
    bottomSheetRef.current?.dismiss();
  };

  const handleClose = () => {
    bottomSheetRef.current?.dismiss();
  };

  const keyboardType =
    field === "email"
      ? "email-address"
      : "default";

  const autoCapitalize =
    field === "email"
      ? "none"
      : "words";

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      enablePanDownToClose
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.indicator}
      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore"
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
          {
            paddingBottom: insets.bottom + 20
          },
        ]}
      >
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>
              {config.title}
            </Text>

            <Text style={styles.subtitle}>
              Update your profile information
            </Text>
          </View>

          <Pressable
            onPress={handleClose}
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

        <View style={styles.form}>
          <Text style={styles.label}>
            {config.label}
          </Text>

          <TextInput
            value={inputValue}
            onChangeText={setInputValue}
            placeholder={config.placeholder}
            placeholderTextColor={theme.textMuted}
            style={styles.input}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            autoCorrect={false}
            returnKeyType="done"
            selectionColor={theme.primary}
          />

          <Pressable
            onPress={handleSave}
            style={({ pressed }) => [
              styles.saveButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.saveText}>
              Save Changes
            </Text>
          </Pressable>
        </View>
      </BottomSheetView>
    </BottomSheetModal>
  );
});

EditProfileSheet.displayName = "EditProfileSheet";

export default EditProfileSheet;

const styles = StyleSheet.create({
  background: {
    backgroundColor: theme.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  indicator: {
    width: 38,
    backgroundColor: theme.border,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 8,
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
    fontSize: 17,
    fontWeight: "800",
    color: theme.text,
  },
  subtitle: {
    marginTop: 3,
    fontSize: 10,
    fontWeight: "500",
    color: theme.textMuted,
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
  form: {
    gap: 9,
  },
  label: {
    fontSize: 10,
    fontWeight: "700",
    color: theme.text,
  },
  input: {
    height: 48,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    backgroundColor: theme.bg,
    fontSize: 13,
    fontWeight: "600",
    color: theme.text,
  },
  saveButton: {
    height: 46,
    marginTop: 8,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: theme.primary,
  },
  saveText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  pressed: {
    opacity: 0.8,
  },
});