
import React, { useCallback, useMemo, useState } from "react";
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
  ImageBackground,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  LockKeyhole,
  UserRound,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import BottomSheetSelector from "../auth/components/BottomSheetSelector";
import { useGetDepartments } from "@/hooks/useGetDepartments";
import { useAuth } from "@/context/AuthContext";
import type { OfficerLoginPayload } from "./api/auth-api";
import { theme } from "@/utils/theme";

const loginSchema = z.object({
  departmentId: z.number().int().positive().optional(),
  student_id: z
    .string()
    .trim()
    .min(1, "Officer ID is required.")
    .regex(
      /^\d{6}-\d{4}$/,
      "Officer ID must follow this format: 202425-1385.",
    ),
  password: z.string().min(1, "Password is required."),
});

type StaffLoginFormData = z.infer<typeof loginSchema>;

type Department = {
  id: number;
  code: string;
  name: string;
};

type FocusedInput = "student_id" | "password" | null;

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { login } = useAuth();

  const { data: departmentData = [] } = useGetDepartments();
  const departments = departmentData as Department[];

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
      departmentId: 1,
      student_id: "202425-1469",
      password: "deafult",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const isTablet = width >= 600;

  const departmentOptions = useMemo(
    () =>
      departments.map(
        (department) => `${department.code} · ${department.name}`,
      ),
    [departments],
  );

  const selectedDepartmentLabel = selectedDepartment
    ? `${selectedDepartment.code} · ${selectedDepartment.name}`
    : "";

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

  const handleDepartmentSelect = useCallback(
    (value: string) => {
      const department = departments.find(
        (item) => `${item.code} · ${item.name}` === value,
      );

      if (department) {
        handleDepartmentChange(department);
      }
    },
    [departments, handleDepartmentChange],
  );

  const onSubmit = async (data: OfficerLoginPayload) => {
    try {
      //await login(data);
      router.replace("/(app)/(tabs)/home");
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <View style={styles.container}>
      <RNStatusBar
        barStyle="light-content"
        backgroundColor={theme.bg}
        translucent
      />

      <ImageBackground
        source={require("../../../assets/images/bcc.jpg")}
        resizeMode="cover"
        style={[
          styles.brandArea,
          {
            height: height * 0.29,
            paddingTop: Math.max(insets.top, 16),
          },
        ]}
      >
        <View style={styles.imageOverlay} />

        <View style={styles.brandContent}>
          <Text style={styles.brandName}>eStampMo</Text>

          <Text style={styles.brandRole}>SSG OFFICER PORTAL</Text>

          <View style={styles.brandDivider} />

          <Text style={styles.brandCaption}>
            Manage attendance. Verify records.{"\n"}
            Serve your student community.
          </Text>
        </View>
      </ImageBackground>

      <View
        style={[
          styles.sheet,
          {
            paddingBottom: Math.max(insets.bottom, 20),
          },
        ]}
      >
        <KeyboardAwareScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingHorizontal: isTablet ? 48 : 25,
              paddingTop: 32,
              paddingBottom: 30,
              maxWidth: isTablet ? 540 : undefined,
              alignSelf: "center",
              width: "100%",
            },
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={
            Platform.OS === "ios" ? "interactive" : "on-drag"
          }
          showsVerticalScrollIndicator={false}
          bottomOffset={16}
          extraKeyboardSpace={0}
        >
          <View style={styles.headerSection}>
            <Text style={styles.welcomeLabel}>WELCOME BACK!</Text>

            <Text style={styles.appTitle}>Officer sign in.</Text>

            <Text style={styles.appSubtitle}>
              Sign in with your assigned department and officer credentials
              to access the SSG portal.
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>DEPARTMENT</Text>

              <BottomSheetSelector
                label="Select Department"
                subtitle="Choose your college or department"
                placeholder="Select department"
                value={selectedDepartmentLabel}
                options={departmentOptions}
                onSelect={handleDepartmentSelect}
                onBlur={() => setFocusedInput(null)}
                icon={
                  <Building2
                    size={19}
                    color={theme.textMuted}
                    strokeWidth={1.8}
                  />
                }
                error={errors.departmentId?.message}
              />
            </View>

            <Controller
              control={control}
              name="student_id"
              render={({ field: { onChange, onBlur, value } }) => (
                <View style={styles.field}>
                  <Text style={styles.fieldLabel}>OFFICER ID</Text>

                  <View
                    style={[
                      styles.inputContainer,
                      focusedInput === "student_id" &&
                        styles.inputFocused,
                      errors.student_id && styles.inputError,
                    ]}
                  >
                    <UserRound
                      size={19}
                      color={
                        focusedInput === "student_id"
                          ? theme.primary
                          : theme.textMuted
                      }
                      strokeWidth={1.8}
                    />

                    <TextInput
                      maxLength={11}
                      value={value}
                      onChangeText={onChange}
                      onFocus={() => setFocusedInput("student_id")}
                      onBlur={() => {
                        setFocusedInput(null);
                        onBlur();
                      }}
                      placeholder="Enter your officer ID"
                      placeholderTextColor="#A8A29E"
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
                  <Text style={styles.fieldLabel}>PASSWORD</Text>

                  <View
                    style={[
                      styles.inputContainer,
                      focusedInput === "password" &&
                        styles.inputFocused,
                      errors.password && styles.inputError,
                    ]}
                  >
                    <LockKeyhole
                      size={19}
                      color={
                        focusedInput === "password"
                          ? theme.primary
                          : theme.textMuted
                      }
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
                      placeholderTextColor="#A8A29E"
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
                          size={19}
                          color={theme.textMuted}
                        />
                      ) : (
                        <Eye
                          size={19}
                          color={theme.textMuted}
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
                  color="#FFFFFF"
                />
              ) : (
                <>
                  <Text style={styles.loginButtonText}>Sign In</Text>

                  <ArrowRight
                    size={19}
                    color="#FFFFFF"
                    strokeWidth={2}
                  />
                </>
              )}
            </Pressable>
          </View>

          <View style={styles.footer}>
            <View style={styles.footerDivider} />

            <View style={styles.footerContent}>
              <LockKeyhole size={12} color={theme.textMuted} />

              <Text style={styles.footerText}>
                Authorized SSG officers only
              </Text>
            </View>

            <View style={styles.footerDivider} />
          </View>

          <Text style={styles.copyright}>
            © 2026 eStampMo. All rights reserved.
          </Text>
        </KeyboardAwareScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.bg,
  },
  brandArea: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    overflow: "hidden",
  },
  imageOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0, 0, 0, 0.80)",
  },
  brandContent: {
    alignItems: "center",
    justifyContent: "center",
  },
  brandName: {
    color: "#FFFFFF",
    fontSize: 29,
    fontWeight: "800",
    letterSpacing: -1.1,
  },
  brandRole: {
    marginTop: 7,
    color: theme.primary,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2.5,
  },
  brandDivider: {
    width: 30,
    height: 2,
    marginTop: 17,
    backgroundColor: theme.primary,
    borderRadius: 2,
  },
  brandCaption: {
    marginTop: 13,
    color: "#E7E5E4",
    fontSize: 12,
    lineHeight: 19,
    textAlign: "center",
    fontWeight: "400",
  },
  sheet: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: "hidden",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerSection: {
    marginBottom: 30,
  },
  welcomeLabel: {
    marginBottom: 9,
    color: theme.primaryDark,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.8,
  },
  appTitle: {
    color: "#1C1917",
    fontSize: 25,
    lineHeight: 36,
    fontWeight: "800",
    letterSpacing: -1.1,
  },
  appSubtitle: {
    marginTop: 8,
    color: "#78716C",
    fontSize: 12,
    lineHeight: 19,
  },
  form: {
    width: "100%",
  },
  field: {
    marginBottom: 21,
  },
  fieldLabel: {
    marginBottom: 9,
    color: "#78716C",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  inputContainer: {
    minHeight: 55,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    backgroundColor: "#FAFAF9",
    borderWidth: 1,
    borderColor: "#E7E5E4",
    borderRadius: 13,
  },
  inputFocused: {
    borderColor: theme.primary,
    backgroundColor: "#FFFFFF",
  },
  inputError: {
    borderColor: theme.error,
  },
  input: {
    flex: 1,
    minWidth: 0,
    paddingVertical: Platform.OS === "ios" ? 15 : 11,
    color: "#1C1917",
    fontSize: 13,
    fontWeight: "500",
  },
  fieldError: {
    marginTop: 6,
    color: theme.error,
    fontSize: 11,
    fontWeight: "500",
  },
  passwordToggle: {
    alignItems: "center",
    justifyContent: "center",
    padding: 4,
  },
  loginButton: {
    minHeight: 55,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 4,
    backgroundColor: theme.primaryDark,
    borderRadius: 13,
  },
  loginButtonPressed: {
    backgroundColor: theme.borderAccent,
    opacity: 0.9,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 38,
  },
  footerDivider: {
    flex: 1,
    height: 1,
    backgroundColor: "#E7E5E4",
  },
  footerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  footerText: {
    color: "#A8A29E",
    fontSize: 10,
    fontWeight: "500",
  },
  copyright: {
    marginTop: 15,
    color: "#A8A29E",
    fontSize: 9,
    textAlign: "center",
  },
});
