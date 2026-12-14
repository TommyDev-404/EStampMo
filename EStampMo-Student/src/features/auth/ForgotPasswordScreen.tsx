
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  ChevronLeft,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "@/utils/theme";

type Step = 1 | 2 | 3;

export default function ForgotPasswordScreen() {
  const [step, setStep] = useState<Step>(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleBack = () => {
    if (step > 1) {
      setStep((current) => (current - 1) as Step);
      return;
    }

    router.back();
  };

  const handleContinue = () => {
    if (!email.trim()) {
      Alert.alert("Email required", "Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert("Invalid email", "Please enter a valid email address.");
      return;
    }

    setStep(2);
  };

  const handleVerify = () => {
    if (code.length !== 6) {
      Alert.alert(
        "Invalid code",
        "Please enter your 6-digit verification code.",
      );
      return;
    }

    setStep(3);
  };

  const handleResetPassword = () => {
    if (password.length < 8) {
      Alert.alert(
        "Invalid password",
        "Your password must contain at least 8 characters.",
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Password mismatch", "Your passwords do not match.");
      return;
    }

    Alert.alert(
      "UI Preview",
      "The password reset flow is ready for backend integration.",
    );
  };

  const renderStepIndicator = () => (
    <View style={styles.progressContainer}>
      {[1, 2, 3].map((item, index) => {
        const active = step >= item;

        return (
          <React.Fragment key={item}>
            <View
              style={[
                styles.progressCircle,
                active && styles.progressCircleActive,
              ]}
            >
              {step > item ? (
                <CheckCircle2 size={16} color={theme.text} />
              ) : (
                <Text
                  style={[
                    styles.progressNumber,
                    active && styles.progressNumberActive,
                  ]}
                >
                  {item}
                </Text>
              )}
            </View>

            {index !== 2 && (
              <View
                style={[
                  styles.progressLine,
                  step > item && styles.progressLineActive,
                ]}
              />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Pressable
        style={({ pressed }) => [
          styles.backButton,
          pressed && styles.pressed,
        ]}
        onPress={handleBack}
        hitSlop={10}
      >
        <ChevronLeft size={23} color={theme.text} strokeWidth={2} />
      </Pressable>

      <Text style={styles.headerTitle}>FORGOT PASSWORD</Text>
    </View>
  );

  const renderEmailStep = () => (
    <>
      <View style={styles.iconContainer}>
        <Mail size={34} color={theme.primary} strokeWidth={1.8} />
      </View>

      <Text style={styles.title}>Forgot Password?</Text>
      <Text style={styles.description}>
        Don't worry. It happens. Enter your registered email address and
        we'll send you a verification code.
      </Text>

      <View style={styles.form}>
        <Text style={styles.inputLabel}>EMAIL ADDRESS</Text>

        <View style={styles.inputContainer}>
          <Mail size={19} color={theme.textMuted} />

          <TextInput
            style={styles.input}
            placeholder="Enter your email address"
            placeholderTextColor={theme.textMuted}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.pressedButton,
          ]}
          onPress={handleContinue}
        >
          <Text style={styles.primaryButtonText}>
            Send Verification Code
          </Text>
        </Pressable>
      </View>
    </>
  );

  const renderVerificationStep = () => (
    <>
      <View style={styles.iconContainer}>
        <ShieldCheck size={36} color={theme.primary} strokeWidth={1.8} />
      </View>

      <Text style={styles.title}>Check Your Email</Text>
      <Text style={styles.description}>
        We've sent a 6-digit verification code to your email address.
      </Text>

      <View style={styles.emailPreview}>
        <Mail size={17} color={theme.primary} />
        <Text style={styles.emailPreviewText} numberOfLines={1}>
          {email}
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.inputLabel}>VERIFICATION CODE</Text>

        <TextInput
          style={styles.codeInput}
          placeholder="000000"
          placeholderTextColor={theme.textMuted}
          value={code}
          onChangeText={(value) =>
            setCode(value.replace(/[^0-9]/g, "").slice(0, 6))
          }
          keyboardType="number-pad"
          maxLength={6}
          textAlign="center"
        />

        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.pressedButton,
          ]}
          onPress={handleVerify}
        >
          <Text style={styles.primaryButtonText}>Verify Code</Text>
        </Pressable>

        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>Didn't receive the code?</Text>

          <Pressable
            onPress={() =>
              Alert.alert("UI Preview", "Resend will be connected later.")
            }
          >
            <Text style={styles.resendLink}>Resend Code</Text>
          </Pressable>
        </View>
      </View>
    </>
  );

  const renderResetStep = () => (
    <>
      <View style={styles.iconContainer}>
        <LockKeyhole size={34} color={theme.primary} strokeWidth={1.8} />
      </View>

      <Text style={styles.title}>Create New Password</Text>
      <Text style={styles.description}>
        Your email has been verified. Create a strong new password for your
        student account.
      </Text>

      <View style={styles.form}>
        <Text style={styles.inputLabel}>NEW PASSWORD</Text>

        <View style={styles.inputContainer}>
          <LockKeyhole size={19} color={theme.textMuted} />

          <TextInput
            style={styles.input}
            placeholder="Enter new password"
            placeholderTextColor={theme.textMuted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
          />

          <Pressable onPress={() => setShowPassword(!showPassword)}>
            {showPassword ? (
              <EyeOff size={19} color={theme.textMuted} />
            ) : (
              <Eye size={19} color={theme.textMuted} />
            )}
          </Pressable>
        </View>

        <Text style={styles.passwordHint}>
          Use at least 8 characters.
        </Text>

        <Text style={[styles.inputLabel, styles.secondInputLabel]}>
          CONFIRM NEW PASSWORD
        </Text>

        <View style={styles.inputContainer}>
          <LockKeyhole size={19} color={theme.textMuted} />

          <TextInput
            style={styles.input}
            placeholder="Confirm new password"
            placeholderTextColor={theme.textMuted}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showConfirmPassword}
            autoCapitalize="none"
          />

          <Pressable
            onPress={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
          >
            {showConfirmPassword ? (
              <EyeOff size={19} color={theme.textMuted} />
            ) : (
              <Eye size={19} color={theme.textMuted} />
            )}
          </Pressable>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.pressedButton,
          ]}
          onPress={handleResetPassword}
        >
          <Text style={styles.primaryButtonText}>Reset Password</Text>
        </Pressable>
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {renderHeader()}

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {renderStepIndicator()}

          <View style={styles.stepLabels}>
            <Text
              style={[
                styles.stepLabel,
                step >= 1 && styles.stepLabelActive,
              ]}
            >
              Email
            </Text>

            <Text
              style={[
                styles.stepLabel,
                step >= 2 && styles.stepLabelActive,
              ]}
            >
              Verify
            </Text>

            <Text
              style={[
                styles.stepLabel,
                step >= 3 && styles.stepLabelActive,
              ]}
            >
              Reset
            </Text>
          </View>

          <View style={styles.content}>
            {step === 1 && renderEmailStep()}
            {step === 2 && renderVerificationStep()}
            {step === 3 && renderResetStep()}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <View style={styles.footerIcon}>
            <ShieldCheck size={15} color={theme.primary} />
          </View>

          <Text style={styles.footerText}>
            Secure student account recovery
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.bg,
  },
  container: {
    flex: 1,
    backgroundColor: theme.bg,
  },
  header: {
    height: 66,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 22,
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: 22,
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    color: theme.textMuted,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 26,
    paddingTop: 24,
    paddingBottom: 30,
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 35,
  },
  progressCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    alignItems: "center",
    justifyContent: "center",
  },
  progressCircleActive: {
    backgroundColor: theme.primaryDark,
    borderColor: theme.primary,
  },
  progressNumber: {
    color: theme.textMuted,
    fontSize: 12,
    fontWeight: "700",
  },
  progressNumberActive: {
    color: theme.text,
  },
  progressLine: {
    flex: 1,
    height: 2,
    backgroundColor: theme.border,
    marginHorizontal: 9,
  },
  progressLineActive: {
    backgroundColor: theme.primary,
  },
  stepLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 30,
    marginTop: 10,
  },
  stepLabel: {
    color: theme.textMuted,
    fontSize: 11,
    fontWeight: "600",
  },
  stepLabelActive: {
    color: theme.primary,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingBottom: 35,
  },
  iconContainer: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: theme.accentLight,
    borderWidth: 1,
    borderColor: theme.borderAccent,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 26,
  },
  title: {
    color: theme.text,
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: -0.7,
  },
  description: {
    color: theme.textSub,
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
    marginTop: 12,
    paddingHorizontal: 8,
  },
  form: {
    marginTop: 36,
  },
  inputLabel: {
    color: theme.textMuted,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    marginBottom: 11,
  },
  inputContainer: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 15,
    paddingHorizontal: 17,
    gap: 12,
  },
  input: {
    flex: 1,
    color: theme.text,
    fontSize: 14,
    paddingVertical: 16,
  },
  primaryButton: {
    height: 56,
    backgroundColor: theme.primaryDark,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
  },
  primaryButtonText: {
    color: theme.text,
    fontSize: 14,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.7,
  },
  pressedButton: {
    opacity: 0.85,
  },
  emailPreview: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    gap: 9,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 11,
    marginTop: 24,
    maxWidth: "100%",
  },
  emailPreviewText: {
    color: theme.text,
    fontSize: 13,
    fontWeight: "600",
    flexShrink: 1,
  },
  codeInput: {
    height: 68,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 15,
    color: theme.text,
    fontSize: 26,
    fontWeight: "700",
    letterSpacing: 12,
  },
  resendContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    marginTop: 25,
  },
  resendText: {
    color: theme.textSub,
    fontSize: 12,
  },
  resendLink: {
    color: theme.primary,
    fontSize: 12,
    fontWeight: "700",
  },
  passwordHint: {
    color: theme.textMuted,
    fontSize: 11,
    marginTop: 9,
  },
  secondInputLabel: {
    marginTop: 24,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },
  footerIcon: {
    alignItems: "center",
    justifyContent: "center",
  },
  footerText: {
    color: theme.textMuted,
    fontSize: 11,
    fontWeight: "500",
  },
});
