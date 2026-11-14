
import React, { useCallback, useRef, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
  StatusBar as RNStatusBar,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ChevronDown,
  Eye,
  EyeOff,
  LockKeyhole,
  ScanLine,
  UserRound,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import DepartmentSelector, {
  Department,
  DepartmentSelectorRef,
} from "@/features/auth/components/DepartmentSelector";
import { useAuth } from "@/context/AuthContext";
import { OfficerLoginPayload } from "../api/auth-api";

const SHEET_RATIO = 0.78;

const COLORS = {
  background: "#292524",
  backgroundSecondary: "#44403C",
  surface: "#FFFFFF",
  text: "#1C1917",
  secondary: "#78716C",
  muted: "#A8A29E",
  border: "#292524",
  lightBorder: "#E7E5E4",
  error: "#B91C1C",
  white: "#FFFFFF",
};

const loginSchema = z.object({
  departmentId: z.number().int().positive("Department is required."),
  student_id: z.string().trim().min(1, "Student ID is required."),
  password: z.string().min(1, "Password is required."),
});

type StaffLoginFormData = z.infer<typeof loginSchema>;

type FocusedInput = "student_id" | "password" | "department" | null;

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { login } = useAuth();

  const departmentSelectorRef = useRef<DepartmentSelectorRef>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [selectedDepartment, setSelectedDepartment] =
    useState<Department | null>(null);
  const [focusedInput, setFocusedInput] = useState<FocusedInput>(null);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<StaffLoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      departmentId: 0,
      student_id: "",
      password: "",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const isTablet = width >= 600;
  const sheetHeight = height * SHEET_RATIO;
  const brandAreaHeight = height - sheetHeight;

  const openDepartmentSelector = useCallback(() => {
    if (!isSubmitting) {
      setFocusedInput("department");
      departmentSelectorRef.current?.open();
    }
  }, [isSubmitting]);

  const handleDepartmentChange = useCallback(
    (department: Department) => {
      setSelectedDepartment(department);
      setFocusedInput(null);

      setValue("departmentId", department.id, {
        shouldDirty: true,
        shouldTouch: true,
        shouldValidate: true,
      });
    },
    [setValue],
  );

  const onSubmit = async (data: OfficerLoginPayload) => {
    try {
      await login(data);
      router.replace("/(app)/(tabs)/home");
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <View style={styles.container}>
      <RNStatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
        translucent
      />

      <View style={styles.brandBackground}>
        <View
          style={[
            styles.brandArea,
            {
              height: brandAreaHeight,
              paddingTop: Math.max(insets.top, 16),
            },
          ]}
          pointerEvents="none"
        >
          <View style={styles.brandIcon}>
            <ScanLine
              size={23}
              color={COLORS.white}
              strokeWidth={2}
            />
          </View>

          <Text
            style={[
              styles.brandName,
              { fontSize: isTablet ? 26 : 24 },
            ]}
          >
            eStampMo
          </Text>

          <Text style={styles.brandRole}>
            SSG OFFICER PORTAL
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.sheet,
          {
            height: sheetHeight,
            paddingBottom: Math.max(insets.bottom, 10),
          },
        ]}
      >
        <View style={styles.handleArea}>
          <View style={styles.handle} />
        </View>

        <KeyboardAwareScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingHorizontal: isTablet ? 40 : 22,
              paddingBottom: Math.max(insets.bottom + 18, 26),
            },
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={
            Platform.OS === "ios" ? "interactive" : "on-drag"
          }
          showsVerticalScrollIndicator={false}
          bottomOffset={12}
          extraKeyboardSpace={0}
        >
          <View style={styles.headerSection}>
            <Text style={styles.appTitle}>
              Welcome back
            </Text>

            <Text style={styles.appSubtitle}>
              Sign in to access your officer account.
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>
                DEPARTMENT
              </Text>

              <Pressable
                onPress={openDepartmentSelector}
                disabled={isSubmitting}
                style={[
                  styles.inputContainer,
                  styles.departmentInput,
                  focusedInput === "department" && styles.inputFocused,
                  errors.departmentId && styles.inputError,
                ]}
              >
                <Text
                  numberOfLines={1}
                  style={[
                    styles.departmentText,
                    !selectedDepartment && styles.placeholder,
                  ]}
                >
                  {selectedDepartment?.name ?? "Select department"}
                </Text>

                <ChevronDown
                  size={17}
                  color={COLORS.text}
                  strokeWidth={1.8}
                />
              </Pressable>

              {errors.departmentId?.message ? (
                <Text style={styles.fieldError}>
                  {errors.departmentId.message}
                </Text>
              ) : null}
            </View>

            <Controller
              control={control}
              name="student_id"
              render={({ field: { onChange, onBlur, value } }) => (
                <View style={styles.field}>
                  <Text style={styles.fieldLabel}>
                    OFFICER ID
                  </Text>

                  <View
                    style={[
                      styles.inputContainer,
                      focusedInput === "student_id" && styles.inputFocused,
                      errors.student_id && styles.inputError,
                    ]}
                  >
                    <UserRound
                      size={17}
                      color={COLORS.secondary}
                      strokeWidth={1.8}
                    />

                    <TextInput
                      value={value}
                      onChangeText={onChange}
                      onFocus={() => setFocusedInput("student_id")}
                      onBlur={() => {
                        setFocusedInput(null);
                        onBlur();
                      }}
                      placeholder="Enter your ID"
                      placeholderTextColor={COLORS.muted}
                      autoCapitalize="none"
                      autoComplete="username"
                      keyboardType="numeric"
                      textContentType="username"
                      editable={!isSubmitting}
                      returnKeyType="next"
                      style={styles.input}
                    />
                  </View>

                  {errors.student_id?.message ? (
                    <Text style={styles.fieldError}>
                      {errors.student_id.message}
                    </Text>
                  ) : null}
                </View>
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <View style={styles.field}>
                  <Text style={styles.fieldLabel}>
                    PASSWORD
                  </Text>

                  <View
                    style={[
                      styles.inputContainer,
                      focusedInput === "password" && styles.inputFocused,
                      errors.password && styles.inputError,
                    ]}
                  >
                    <LockKeyhole
                      size={17}
                      color={COLORS.secondary}
                      strokeWidth={1.8}
                    />

                    <TextInput
                      value={value}
                      onChangeText={onChange}
                      onFocus={() => setFocusedInput("password")}
                      onBlur={() => {
                        setFocusedInput(null);
                        onBlur();
                      }}
                      placeholder="Enter your password"
                      placeholderTextColor={COLORS.muted}
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                      autoComplete="password"
                      textContentType="password"
                      editable={!isSubmitting}
                      returnKeyType="done"
                      onSubmitEditing={handleSubmit(onSubmit)}
                      style={styles.input}
                    />

                    <Pressable
                      onPress={() =>
                        setShowPassword((previous) => !previous)
                      }
                      disabled={isSubmitting}
                      hitSlop={10}
                      accessibilityRole="button"
                      accessibilityLabel={
                        showPassword ? "Hide password" : "Show password"
                      }
                      style={styles.passwordToggle}
                    >
                      {showPassword ? (
                        <EyeOff
                          size={18}
                          color={COLORS.secondary}
                          strokeWidth={1.8}
                        />
                      ) : (
                        <Eye
                          size={18}
                          color={COLORS.secondary}
                          strokeWidth={1.8}
                        />
                      )}
                    </Pressable>
                  </View>

                  {errors.password?.message ? (
                    <Text style={styles.fieldError}>
                      {errors.password.message}
                    </Text>
                  ) : null}
                </View>
              )}
            />

            <Pressable
              onPress={handleSubmit(onSubmit)}
              disabled={isSubmitting}
              style={({ pressed }) => [
                styles.loginButton,
                pressed && !isSubmitting && styles.loginButtonPressed,
                isSubmitting && styles.loginButtonDisabled,
              ]}
            >
              {isSubmitting ? (
                <ActivityIndicator
                  size="small"
                  color={COLORS.white}
                />
              ) : (
                <Text style={styles.loginButtonText}>
                  Sign In
                </Text>
              )}
            </Pressable>

            <View style={styles.footer}>
              <View style={styles.footerDivider} />

              <Text style={styles.footerText}>
                Authorized SSG officers only
              </Text>

              <View style={styles.footerDivider} />
            </View>
          </View>
        </KeyboardAwareScrollView>
      </View>

      <DepartmentSelector
        ref={departmentSelectorRef}
        value={selectedDepartment}
        onChange={handleDepartmentChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  brandBackground: {
    ...StyleSheet.absoluteFill,
    backgroundColor: COLORS.background,
  },
  brandArea: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  brandIcon: {
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 9,
    borderRadius: 14,
    backgroundColor: COLORS.backgroundSecondary,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  brandName: {
    color: COLORS.white,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  brandRole: {
    marginTop: 8,
    color: "#D6D3D1",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.8,
  },
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    borderTopWidth: 1,
    borderColor: COLORS.lightBorder,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: -5,
    },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 14,
    zIndex: 10,
    overflow: "hidden",
  },
  handleArea: {
    height: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  handle: {
    width: 32,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.lightBorder,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 22,
  },
  headerSection: {
    marginBottom: 26,
  },
  appTitle: {
    color: COLORS.text,
    fontSize: 23,
    fontWeight: "800",
    letterSpacing: -0.7,
  },
  appSubtitle: {
    marginTop: 6,
    color: COLORS.secondary,
    fontSize: 12,
    fontWeight: "400",
  },
  form: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
  },
  field: {
    marginBottom: 16,
  },
  fieldLabel: {
    marginBottom: 8,
    color: COLORS.secondary,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.9,
  },
  inputContainer: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    paddingHorizontal: 16,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.lightBorder,
    borderRadius: 13,
  },
  departmentInput: {
    justifyContent: "space-between",
  },
  inputFocused: {
    borderColor: COLORS.border,
  },
  inputError: {
    borderColor: COLORS.error,
    backgroundColor: COLORS.surface,
  },
  input: {
    flex: 1,
    minWidth: 0,
    paddingVertical: Platform.OS === "ios" ? 14 : 10,
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "500",
  },
  departmentText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "500",
  },
  placeholder: {
    color: COLORS.muted,
  },
  fieldError: {
    marginTop: 6,
    color: COLORS.error,
    fontSize: 11,
    fontWeight: "500",
  },
  passwordToggle: {
    alignItems: "center",
    justifyContent: "center",
    padding: 4,
  },
  loginButton: {
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 5,
    backgroundColor: COLORS.background,
    borderRadius: 13,
  },
  loginButtonPressed: {
    backgroundColor: COLORS.backgroundSecondary,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 25,
  },
  footerDivider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.lightBorder,
  },
  footerText: {
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: "500",
  },
});
