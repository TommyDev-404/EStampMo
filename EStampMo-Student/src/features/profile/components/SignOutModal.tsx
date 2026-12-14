import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { theme } from "@/utils/theme";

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
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Sign out?</Text>

          <Text style={styles.description}>
            Are you sure you want to sign out of your account?
            You'll need to log in again to access eStampMo.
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
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>

            <Pressable
              onPress={onConfirm}
              style={({ pressed }) => [
                styles.button,
                styles.signOutButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.signOutText}>Sign Out</Text>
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
    backgroundColor: "rgba(0, 0, 0, 0.65)",
  },
  modal: {
    width: "100%",
    maxWidth: 360,
    padding: 22,
    borderRadius: 18,
    backgroundColor: theme.surface,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.text,
    letterSpacing: -0.4,
  },
  description: {
    marginTop: 8,
    fontSize: 13,
    lineHeight: 20,
    color: theme.textSub,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 24,
  },
  button: {
    flex: 1,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 11,
  },
  cancelButton: {
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
  },
  signOutButton: {
    backgroundColor: theme.primary,
  },
  cancelText: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.textSub,
  },
  signOutText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  pressed: {
    opacity: 0.75,
  },
});