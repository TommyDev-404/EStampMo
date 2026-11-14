import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { LogOut } from "lucide-react-native";
import { theme } from "@/features/utils/theme";

interface SignOutModalProps {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function SignOutModal({
  visible,
  onCancel,
  onConfirm,
}: SignOutModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.iconContainer}>
            <LogOut
              size={24}
              color={theme.primary}
              strokeWidth={2.2}
            />
          </View>

          <Text style={styles.title}>
            Sign out of eStampMo?
          </Text>

          <Text style={styles.description}>
            Are you sure you want to sign out of your account?
            You will need to sign in again to access your
            student records and activities.
          </Text>

          <View style={styles.actions}>
            <Pressable
              onPress={onCancel}
              style={({ pressed }) => [
                styles.button,
                styles.cancelButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.cancelText}>
                Cancel
              </Text>
            </Pressable>

            <Pressable
              onPress={onConfirm}
              style={({ pressed }) => [
                styles.button,
                styles.signOutButton,
                pressed && styles.pressed,
              ]}
            >
              <LogOut
                size={15}
                color="#FFFFFF"
                strokeWidth={2.4}
              />

              <Text style={styles.signOutText}>
                Sign Out
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
  },
  modal: {
    width: "100%",
    maxWidth: 380,
    padding: 22,
    borderRadius: 22,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
  },
  iconContainer: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
    borderRadius: 16,
    backgroundColor: theme.primaryLight,
  },
  title: {
    fontSize: 17,
    fontWeight: "800",
    color: theme.text,
    letterSpacing: -0.3,
  },
  description: {
    marginTop: 7,
    fontSize: 11.5,
    lineHeight: 18,
    fontWeight: "500",
    color: theme.textSub,
  },
  actions: {
    flexDirection: "row",
    gap: 9,
    marginTop: 22,
  },
  button: {
    flex: 1,
    height: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  cancelButton: {
    backgroundColor: theme.bg,
    borderWidth: 1,
    borderColor: theme.border,
  },
  signOutButton: {
    gap: 6,
    backgroundColor: theme.primary,
  },
  cancelText: {
    fontSize: 11.5,
    fontWeight: "700",
    color: theme.textSub,
  },
  signOutText: {
    fontSize: 11.5,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
});