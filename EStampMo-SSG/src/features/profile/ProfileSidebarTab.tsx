import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  ChevronRight,
  CircleHelp,
  Info,
  LogOut,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuth } from "@/context/AuthContext";
import { theme } from "@/utils/theme";
import SignOutModal from "./components/SignOutModal";

const DRAWER_WIDTH = Math.min(Dimensions.get("window").width * 0.86, 360);
const ANIMATION_DURATION = 260;

type ProfileSidebarProps = {
  visible: boolean;
  onClose: () => void;
};

type MenuItemProps = {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  onPress: () => void;
};

function MenuItem({ icon, title, subtitle, onPress }: MenuItemProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.menuItem,
        pressed && styles.menuItemPressed,
      ]}
    >
      <View style={styles.menuIcon}>{icon}</View>

      <View style={styles.menuTextContainer}>
        <Text style={styles.menuTitle}>{title}</Text>
        {subtitle ? (
          <Text style={styles.menuSubtitle}>{subtitle}</Text>
        ) : null}
      </View>

      <ChevronRight size={17} color={theme.textMuted} />
    </Pressable>
  );
}

function MenuSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionContent}>{children}</View>
    </View>
  );
}

export default function ProfileSidebar({
  visible,
  onClose,
}: ProfileSidebarProps) {
  const insets = useSafeAreaInsets();
  const { logout } = useAuth();

  const translateX = useRef(new Animated.Value(DRAWER_WIDTH)).current;

  const [modalVisible, setModalVisible] = useState(visible);
  const [showSignOut, setShowSignOut] = useState(false);

  const isClosing = useRef(false);

  useEffect(() => {
    if (visible) {
      isClosing.current = false;
      setModalVisible(true);

      translateX.setValue(DRAWER_WIDTH);

      Animated.timing(translateX, {
        toValue: 0,
        duration: ANIMATION_DURATION,
        useNativeDriver: true,
      }).start();
    } else if (modalVisible && !isClosing.current) {
      isClosing.current = true;

      Animated.timing(translateX, {
        toValue: DRAWER_WIDTH,
        duration: ANIMATION_DURATION,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) {
          setModalVisible(false);
          isClosing.current = false;
        }
      });
    }
  }, [visible, modalVisible, translateX]);

  const handleClose = () => {
    if (isClosing.current) return;

    isClosing.current = true;

    Animated.timing(translateX, {
      toValue: DRAWER_WIDTH,
      duration: ANIMATION_DURATION,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setModalVisible(false);
        isClosing.current = false;
        onClose();
      }
    });
  };

  const navigateTo = (path: string) => {
    handleClose();
    router.push(path as never);
  };

  const handleSignOut = () => {
    setShowSignOut(false);
    handleClose();
    router.replace("/(auth)/login");
    //logout();
  };

  return (
    <>
      <Modal
        visible={modalVisible}
        transparent
        animationType="none"
        statusBarTranslucent
        onRequestClose={handleClose}
      >
        <View style={styles.overlay}>
          <Pressable style={styles.backdrop} onPress={handleClose} />

          <Animated.View
            style={[
              styles.drawer,
              {
                width: DRAWER_WIDTH,
                paddingTop: insets.top,
                paddingBottom: insets.bottom,
                transform: [{ translateX }],
              },
            ]}
          >
            <View style={styles.drawerHeader}>
              <View style={styles.brand}>
                <View style={styles.brandIcon}>
                  <ShieldCheck size={19} color={theme.text} />
                </View>

                <View>
                  <Text style={styles.brandTitle}>eStampMo</Text>
                  <Text style={styles.brandSubtitle}>Student Portal</Text>
                </View>
              </View>

              <Pressable
                onPress={handleClose}
                hitSlop={10}
                style={styles.closeButton}
              >
                <X size={19} color={theme.textMuted} />
              </Pressable>
            </View>

            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
            >
              <MenuSection title="ACCOUNT">
                <MenuItem
                  icon={<UserRound size={18} color={theme.primary} />}
                  title="My Profile"
                  subtitle="Personal information and student details"
                  onPress={() => router.push("/(app)/profile")}
                />

                <MenuItem
                  icon={<ShieldCheck size={18} color={theme.primary} />}
                  title="Security"
                  subtitle="Account security and password"
                  onPress={() => router.push("/(app)/security")}
                />
              </MenuSection>

              <MenuSection title="SUPPORT">
                <MenuItem
                  icon={<Info size={18} color={theme.primary} />}
                  title="About eStampMo"
                  subtitle="Version 1.0.0"
                  onPress={() => navigateTo("/about")}
                />

                <MenuItem
                  icon={<CircleHelp size={18} color={theme.primary} />}
                  title="Help & Support"
                  subtitle="Get assistance with eStampMo"
                  onPress={() => navigateTo("/help&support")}
                />
              </MenuSection>
            </ScrollView>

            <View style={styles.drawerFooter}>
              <Pressable
                onPress={() => setShowSignOut(true)}
                style={({ pressed }) => [
                  styles.signOutButton,
                  pressed && styles.signOutPressed,
                ]}
              >
                <LogOut size={18} color={theme.error} />
                <Text style={styles.signOutText}>Sign Out</Text>
              </Pressable>

              <Text style={styles.footerText}>eStampMo · Student App</Text>
            </View>
          </Animated.View>
        </View>
      </Modal>

      <SignOutModal
        visible={showSignOut}
        onCancel={() => setShowSignOut(false)}
        onConfirm={handleSignOut}
      />
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.65)",
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
  },
  drawer: {
    height: "100%",
    backgroundColor: theme.elevated,
    borderTopLeftRadius: 22,
    borderBottomLeftRadius: 22,
    overflow: "hidden",
    elevation: 20,
    shadowColor: "#000000",
    shadowOffset: { width: -5, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 18,
  },
  drawerHeader: {
    height: 66,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  brandIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.primaryDark,
  },
  brandTitle: {
    color: theme.text,
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: -0.4,
  },
  brandSubtitle: {
    marginTop: 2,
    color: theme.textMuted,
    fontSize: 10,
    fontWeight: "500",
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: theme.elevated,
    alignItems: "center",
    justifyContent: "center",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 22,
    paddingBottom: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 8,
    marginLeft: 3,
    color: theme.textMuted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  sectionContent: {
    gap: 3,
  },
  menuItem: {
    minHeight: 58,
    paddingHorizontal: 9,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    borderRadius: 11,
  },
  menuItemPressed: {
    backgroundColor: theme.elevated,
  },
  menuIcon: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: theme.elevated,
    alignItems: "center",
    justifyContent: "center",
  },
  menuTextContainer: {
    flex: 1,
    minWidth: 0,
  },
  menuTitle: {
    color: theme.text,
    fontSize: 12,
    fontWeight: "700",
  },
  menuSubtitle: {
    marginTop: 3,
    color: theme.textMuted,
    fontSize: 10,
  },
  drawerFooter: {
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },
  signOutButton: {
    height: 46,
    paddingHorizontal: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    backgroundColor: "#301919",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#542525",
  },
  signOutPressed: {
    opacity: 0.7,
  },
  signOutText: {
    color: theme.error,
    fontSize: 12,
    fontWeight: "800",
  },
  footerText: {
    marginTop: 12,
    marginBottom: 4,
    color: theme.textMuted,
    fontSize: 9,
    textAlign: "center",
  },
});