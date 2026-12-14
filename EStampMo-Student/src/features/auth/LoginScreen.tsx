
import React, { useState } from "react";
import {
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
import {
  Eye,
  EyeOff,
  LockKeyhole,
  UserRound,
  ArrowRight,
} from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { theme } from "@/utils/theme";

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focusedInput, setFocusedInput] = useState<
    "student_id" | "password" | null
  >(null);

  const isTablet = width >= 600;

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

          <Text style={styles.brandRole}>STUDENT PORTAL</Text>

          <View style={styles.brandDivider} />

          <Text style={styles.brandCaption}>
            Your attendance. Your records.{"\n"}All in one place.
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
        >
          <View style={styles.headerSection}>
            <Text style={styles.welcomeLabel}>WELCOME BACK!</Text>

            <Text style={styles.appTitle}>
              Sign in to your account.
            </Text>

            <Text style={styles.appSubtitle}>
              Enter credentials to access your student account and manage
              your attendance records.
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>STUDENT ID</Text>

              <View
                style={[
                  styles.inputContainer,
                  focusedInput === "student_id" && styles.inputFocused,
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
                  value={studentId}
                  onChangeText={setStudentId}
                  onFocus={() => setFocusedInput("student_id")}
                  onBlur={() => setFocusedInput(null)}
                  placeholder="Enter your student ID"
                  placeholderTextColor={theme.textMuted}
                  autoCapitalize="none"
                  keyboardType="numeric"
                  autoComplete="username"
                  style={styles.input}
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.fieldLabel}>PASSWORD</Text>

              <View
                style={[
                  styles.inputContainer,
                  focusedInput === "password" && styles.inputFocused,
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
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setFocusedInput("password")}
                  onBlur={() => setFocusedInput(null)}
                  placeholder="Enter your password"
                  placeholderTextColor={theme.textMuted}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoComplete="password"
                  style={styles.input}
                />

                <Pressable
                  onPress={() =>
                    setShowPassword((previous) => !previous)
                  }
                  hitSlop={10}
                  style={styles.passwordToggle}
                >
                  {showPassword ? (
                    <EyeOff size={19} color={theme.textMuted} />
                  ) : (
                    <Eye size={19} color={theme.textMuted} />
                  )}
                </Pressable>
              </View>

              <Pressable
                style={styles.forgotPassword}
                onPress={() => router.push("/(auth)/forgot-password")}
              >
                <Text style={styles.forgotPasswordText}>
                  Forgot password?
                </Text>
              </Pressable>
            </View>

            <Pressable
              onPress={() => {
                router.replace("/(app)/(tabs)/home");
              }}
              style={({ pressed }) => [
                styles.loginButton,
                pressed && styles.loginButtonPressed,
              ]}
            >
              <Text style={styles.loginButtonText}>Sign In</Text>

              <ArrowRight
                size={19}
                color={theme.text}
                strokeWidth={2}
              />
            </Pressable>

            <View style={styles.registerSection}>
              <Text style={styles.registerText}>
                Don't have an account?
              </Text>

              <Pressable
                onPress={() => router.push("/(auth)/register")}
              >
                <Text style={styles.registerLink}>Create account</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.footer}>
            <View style={styles.footerDivider} />

            <View style={styles.footerContent}>
              <LockKeyhole size={12} color={theme.textMuted} />

              <Text style={styles.footerText}>
                Secure student access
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
    backgroundColor: theme.surface,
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
    color: theme.text,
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
    color: theme.textSub,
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
  input: {
    flex: 1,
    minWidth: 0,
    paddingVertical: Platform.OS === "ios" ? 15 : 11,
    color: "#1C1917",
    fontSize: 13,
    fontWeight: "500",
  },
  passwordToggle: {
    alignItems: "center",
    justifyContent: "center",
    padding: 4,
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginTop: 12,
  },
  forgotPasswordText: {
    color: theme.primaryDark,
    fontSize: 11,
    fontWeight: "700",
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
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  registerSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 5,
    marginTop: 25,
  },
  registerText: {
    color: "#78716C",
    fontSize: 12,
  },
  registerLink: {
    color: theme.primaryDark,
    fontSize: 12,
    fontWeight: "800",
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
