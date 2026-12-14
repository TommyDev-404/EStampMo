
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  Clock3,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Mail,
  X,
} from "lucide-react-native";

import { theme } from "@/utils/theme";
import { FullScreenWrapper } from "@/components/shared/FullScreenWrapper";

const DEMO_CODE = "123456";

interface PasswordInputProps {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  visible: boolean;
  onToggleVisibility: () => void;
  placeholder: string;
}

function PasswordInput({
  label,
  value,
  onChangeText,
  visible,
  onToggleVisibility,
  placeholder,
}: PasswordInputProps) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>

      <View style={styles.inputContainer}>
        <LockKeyhole size={17} color={theme.textMuted} />

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.textMuted}
          secureTextEntry={!visible}
          autoCapitalize="none"
          style={styles.input}
        />

        <Pressable onPress={onToggleVisibility} hitSlop={10}>
          {visible ? (
            <EyeOff size={18} color={theme.textMuted} />
          ) : (
            <Eye size={18} color={theme.textMuted} />
          )}
        </Pressable>
      </View>
    </View>
  );
}

export function SecurityScreen() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [verificationCode, setVerificationCode] = useState("");
  const [showVerificationModal, setShowVerificationModal] = useState(false);

  const [lastPasswordChange, setLastPasswordChange] = useState(
    "December 1, 2026",
  );

  const handleUpdatePassword = () => {
    if (!newPassword || !confirmPassword) {
      Alert.alert("Incomplete Information", "Please fill in all fields.");
      return;
    }

    if (newPassword.length < 8) {
      Alert.alert(
        "Weak Password",
        "Your new password must be at least 8 characters long.",
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert(
        "Password Mismatch",
        "Your passwords do not match.",
      );
      return;
    }

    setVerificationCode("");
    setShowVerificationModal(true);
  };

  const handleVerifyCode = () => {
    if (verificationCode.length !== 6) {
      Alert.alert(
        "Invalid Code",
        "Please enter the complete 6-digit verification code.",
      );
      return;
    }

    if (verificationCode !== DEMO_CODE) {
      Alert.alert(
        "Verification Failed",
        "The verification code you entered is incorrect.",
      );
      return;
    }

    setLastPasswordChange(
      new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    );

    setShowVerificationModal(false);
    setNewPassword("");
    setConfirmPassword("");
    setVerificationCode("");

    Alert.alert(
      "Password Updated",
      "Your password has been successfully updated.",
    );
  };

  return (
    <FullScreenWrapper  
        title="Security"
        subtitle="Manage your account password and security"
        gap={24} 
        paddingBottom={24}
    >
      <View style={styles.lastChangedCard}>
        <View style={styles.lastChangedIcon}>
          <Clock3 size={19} color={theme.primary} />
        </View>

        <View style={styles.lastChangedInfo}>
          <Text style={styles.lastChangedLabel}>
            Last password change
          </Text>
          <Text style={styles.lastChangedDate}>
            {lastPasswordChange}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeading}>
          <View style={styles.sectionIcon}>
            <KeyRound size={19} color={theme.primary} />
          </View>

          <View style={styles.sectionHeadingText}>
            <Text style={styles.sectionTitle}>Change Password</Text>
            <Text style={styles.sectionSubtitle}>
              Create a new password for your account.
            </Text>
          </View>
        </View>

        <View style={styles.form}>
          <PasswordInput
            label="New Password"
            value={newPassword}
            onChangeText={setNewPassword}
            visible={showNewPassword}
            onToggleVisibility={() =>
              setShowNewPassword(!showNewPassword)
            }
            placeholder="Enter new password"
          />

          <PasswordInput
            label="Confirm New Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            visible={showConfirmPassword}
            onToggleVisibility={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
            placeholder="Confirm new password"
          />

          <Text style={styles.passwordHint}>
            Password must contain at least 8 characters.
          </Text>

          <Pressable
            onPress={handleUpdatePassword}
            style={styles.updateButton}
          >
            <LockKeyhole size={17} color="#FFFFFF" />
            <Text style={styles.updateButtonText}>
              Update Password
            </Text>
          </Pressable>
        </View>
      </View>

      <Modal
        visible={showVerificationModal}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setShowVerificationModal(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.modalOverlay}
        >
          <View style={styles.modalCard}>
            <Pressable
              onPress={() => setShowVerificationModal(false)}
              style={styles.modalClose}
              hitSlop={10}
            >
              <X size={19} color={theme.textMuted} />
            </Pressable>

            <View style={styles.modalIcon}>
              <Mail size={27} color={theme.primary} />
            </View>

            <Text style={styles.modalTitle}>
              Email Verification
            </Text>

            <Text style={styles.modalDescription}>
              We've sent a 6-digit verification code to your registered
              email address. Enter the code below to confirm your
              password change.
            </Text>

            <Text style={styles.codeLabel}>
              VERIFICATION CODE
            </Text>

            <TextInput
              value={verificationCode}
              onChangeText={(value) =>
                setVerificationCode(
                  value.replace(/[^0-9]/g, "").slice(0, 6),
                )
              }
              keyboardType="number-pad"
              maxLength={6}
              placeholder="000000"
              placeholderTextColor={theme.textMuted}
              style={styles.codeInput}
              textAlign="center"
              autoFocus
            />

            <Text style={styles.demoHint}>
              Demo verification code: {DEMO_CODE}
            </Text>

            <Pressable
              onPress={handleVerifyCode}
              style={styles.verifyButton}
            >
              <Text style={styles.verifyButtonText}>
                Verify & Confirm
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setVerificationCode("")}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelButtonText}>
                Clear Code
              </Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </FullScreenWrapper>
  );
}

const styles = StyleSheet.create({
  lastChangedCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 14,
  },
  lastChangedIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: theme.elevated,
    alignItems: "center",
    justifyContent: "center",
  },
  lastChangedInfo: {
    flex: 1,
    gap: 4,
  },
  lastChangedLabel: {
    fontSize: 11,
    color: theme.textMuted,
  },
  lastChangedDate: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.text,
  },
  section: {
    gap: 18,
  },
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  sectionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: theme.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionHeadingText: {
    flex: 1,
    gap: 3,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: theme.text,
  },
  sectionSubtitle: {
    fontSize: 11,
    color: theme.textMuted,
  },
  form: {
    gap: 16,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: theme.textSub,
  },
  inputContainer: {
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 14,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
  },
  input: {
    flex: 1,
    fontSize: 12,
    color: theme.text,
    paddingVertical: 12,
  },
  passwordHint: {
    fontSize: 10,
    color: theme.textMuted,
    marginTop: -8,
  },
  updateButton: {
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    backgroundColor: theme.primary,
    borderRadius: 13,
    marginTop: 2,
  },
  updateButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "rgba(0, 0, 0, 0.75)",
  },
  modalCard: {
    width: "100%",
    maxWidth: 400,
    padding: 24,
    backgroundColor: theme.surface,
    borderRadius: 22,
    alignItems: "center",
  },
  modalClose: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: theme.bg,
  },
  modalIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: theme.elevated,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    marginBottom: 18,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: theme.text,
  },
  modalDescription: {
    fontSize: 11,
    lineHeight: 18,
    color: theme.textMuted,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 24,
  },
  codeLabel: {
    alignSelf: "flex-start",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
    color: theme.textSub,
    marginBottom: 10,
  },
  codeInput: {
    width: "100%",
    height: 58,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.primary,
    backgroundColor: theme.bg,
    color: theme.text,
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: 12,
  },
  demoHint: {
    fontSize: 10,
    color: theme.primary,
    marginTop: 12,
    marginBottom: 22,
  },
  verifyButton: {
    width: "100%",
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.primary,
    borderRadius: 12,
  },
  verifyButtonText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  cancelButton: {
    padding: 12,
    marginTop: 4,
  },
  cancelButtonText: {
    fontSize: 11,
    fontWeight: "600",
    color: theme.textMuted,
  },
});
