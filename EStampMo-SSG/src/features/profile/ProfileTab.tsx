
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Dimensions,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  Bell,
  ChevronRight,
  CircleHelp,
  Database,
  Fingerprint,
  Info,
  LogOut,
  Settings,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react-native";
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system/legacy";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuth } from "@/context/AuthContext";
import { theme } from "@/features/utils/theme";
import SignOutModal from "./components/SignOutModal";

const DRAWER_WIDTH = Math.min(Dimensions.get("window").width * 0.86, 360);
const ANIMATION_DURATION = 260;

const profileData = {
  fullName: "Juan Dela Cruz",
  email: "juan.delacruz@university.edu.ph",
  officerId: "SSG-2026-00124",
  role: "SSG Officer",
  department: "College of Information Technology",
  profileImage: null as string | null,
};

type ProfileSidebarProps = {
  visible: boolean;
  onClose: () => void;
};

type MenuItemProps = {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  onPress: () => void;
  danger?: boolean;
};

function MenuItem({
  icon,
  title,
  subtitle,
  onPress,
  danger = false,
}: MenuItemProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.menuItem,
        pressed && styles.menuItemPressed,
      ]}
    >
      <View style={[styles.menuIcon, danger && styles.dangerIcon]}>
        {icon}
      </View>

      <View style={styles.menuTextContainer}>
        <Text style={[styles.menuTitle, danger && styles.dangerText]}>
          {title}
        </Text>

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
  const [profile, setProfile] = useState(profileData);
  const [showSignOut, setShowSignOut] = useState(false);
  const [clearingCache, setClearingCache] = useState(false);
  const [appLockEnabled, setAppLockEnabled] = useState(false);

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

  const handlePickProfileImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission Required",
          "Please allow photo library access to change your profile photo.",
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
      });

      const uri = result.assets?.[0]?.uri;

      if (!result.canceled && uri) {
        setProfile((current) => ({
          ...current,
          profileImage: uri,
        }));
      }
    } catch {
      Alert.alert(
        "Unable to Select Photo",
        "Something went wrong while selecting your profile photo.",
      );
    }
  };

  const clearCache = async () => {
    if (clearingCache) return;

    try {
      setClearingCache(true);

      const cacheDirectory = FileSystem.cacheDirectory;

      if (cacheDirectory) {
        const files = await FileSystem.readDirectoryAsync(cacheDirectory);

        await Promise.all(
          files.map((file) =>
            FileSystem.deleteAsync(`${cacheDirectory}${file}`, {
              idempotent: true,
            }),
          ),
        );
      }

      Alert.alert(
        "Cache Cleared",
        "Temporary cached files have been cleared successfully.",
      );
    } catch {
      Alert.alert(
        "Unable to Clear Cache",
        "Some temporary files could not be removed. Please try again.",
      );
    } finally {
      setClearingCache(false);
    }
  };

  const handleClearCache = () => {
    if (clearingCache) return;

    Alert.alert(
      "Clear Cache",
      "Temporary cached files will be removed. Your account, profile information, and offline database will not be deleted.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear Cache",
          style: "destructive",
          onPress: clearCache,
        },
      ],
    );
  };

  const handleAppLock = () => {
    const enabled = !appLockEnabled;
    setAppLockEnabled(enabled);

    Alert.alert(
      enabled ? "App Lock Enabled" : "App Lock Disabled",
      enabled
        ? "Device authentication will be required when app lock is implemented."
        : "App lock has been disabled.",
    );
  };

  const handleNotificationPreferences = () => {
    Alert.alert(
      "Notification Preferences",
      "Notification settings will be available here.",
    );
  };

  const handleSignOut = () => {
    setShowSignOut(false);
    handleClose();
    logout();
  };

  const navigateTo = (path: string) => {
    handleClose();
    router.push(path as never);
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
                  <ShieldCheck size={19} color="#FFFFFF" />
                </View>

                <View>
                  <Text style={styles.brandTitle}>eStampMo</Text>
                  <Text style={styles.brandSubtitle}>SSG Officer Portal</Text>
                </View>
              </View>

              <Pressable
                onPress={handleClose}
                hitSlop={10}
                style={styles.closeButton}
              >
                <X size={19} color="#57534E" />
              </Pressable>
            </View>

            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
            >
              <Pressable
                onPress={handlePickProfileImage}
                style={({ pressed }) => [
                  styles.profileCard,
                  pressed && styles.profileCardPressed,
                ]}
              >
                <View style={styles.avatar}>
                  {profile.profileImage ? (
                    <Image
                      source={{ uri: profile.profileImage }}
                      style={styles.avatarImage}
                    />
                  ) : (
                    <UserRound size={27} color="#FFFFFF" />
                  )}
                </View>

                <View style={styles.profileInfo}>
                  <Text style={styles.profileName} numberOfLines={1}>
                    {profile.fullName}
                  </Text>

                  <Text style={styles.profileRole}>{profile.role}</Text>

                  <Text
                    style={styles.profileDepartment}
                    numberOfLines={1}
                  >
                    {profile.department}
                  </Text>
                </View>

                <ChevronRight size={17} color="#A8A29E" />
              </Pressable>

              <MenuSection title="ACCOUNT">
                <MenuItem
                  icon={<UserRound size={18} color={theme.primary} />}
                  title="My Profile"
                  subtitle="Personal information and account"
                  onPress={() => navigateTo("/profile-details")}
                />
              </MenuSection>

              <MenuSection title="PREFERENCES">
                <MenuItem
                  icon={<Bell size={18} color={theme.primary} />}
                  title="Notifications"
                  subtitle="Manage reminders and alerts"
                  onPress={handleNotificationPreferences}
                />

                <MenuItem
                  icon={<Settings size={18} color={theme.primary} />}
                  title="App Settings"
                  subtitle="Application preferences"
                  onPress={() => navigateTo("/settings")}
                />
              </MenuSection>

              <MenuSection title="SECURITY & STORAGE">
                <MenuItem
                  icon={<Fingerprint size={18} color={theme.primary} />}
                  title="App Lock"
                  subtitle={
                    appLockEnabled
                      ? "Device authentication enabled"
                      : "Protect your account"
                  }
                  onPress={handleAppLock}
                />

                <MenuItem
                  icon={<Database size={18} color={theme.primary} />}
                  title="Clear Cache"
                  subtitle={
                    clearingCache
                      ? "Clearing temporary files..."
                      : "Free up temporary storage"
                  }
                  onPress={handleClearCache}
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
                <LogOut size={18} color="#DC2626" />
                <Text style={styles.signOutText}>Sign Out</Text>
              </Pressable>

              <Text style={styles.footerText}>
                eStampMo · SSG Officer App
              </Text>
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
    backgroundColor: "rgba(28, 25, 23, 0.42)",
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
  },
  drawer: {
    height: "100%",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 22,
    borderBottomLeftRadius: 22,
    overflow: "hidden",
    elevation: 20,
    shadowColor: "#000000",
    shadowOffset: { width: -5, height: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
  },
  drawerHeader: {
    height: 66,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#F0EEEC",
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
    backgroundColor: "#292524",
  },
  brandTitle: {
    color: "#292524",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: -0.4,
  },
  brandSubtitle: {
    marginTop: 2,
    color: "#78716C",
    fontSize: 10,
    fontWeight: "500",
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#F5F5F4",
    alignItems: "center",
    justifyContent: "center",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 20,
  },
  profileCard: {
    minHeight: 94,
    padding: 13,
    marginBottom: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#F5F3FF",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#EDE9FE",
  },
  profileCardPressed: {
    opacity: 0.75,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#5750A0",
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  profileInfo: {
    flex: 1,
    minWidth: 0,
  },
  profileName: {
    color: "#292524",
    fontSize: 13,
    fontWeight: "800",
  },
  profileRole: {
    marginTop: 3,
    color: "#6257B0",
    fontSize: 11,
    fontWeight: "700",
  },
  profileDepartment: {
    marginTop: 3,
    color: "#78716C",
    fontSize: 10,
  },
  section: {
    marginBottom: 21,
  },
  sectionTitle: {
    marginBottom: 8,
    marginLeft: 3,
    color: "#A8A29E",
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
    backgroundColor: "#F5F5F4",
  },
  menuIcon: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: "#F5F5F4",
    alignItems: "center",
    justifyContent: "center",
  },
  menuTextContainer: {
    flex: 1,
    minWidth: 0,
  },
  menuTitle: {
    color: "#292524",
    fontSize: 12,
    fontWeight: "700",
  },
  menuSubtitle: {
    marginTop: 3,
    color: "#A8A29E",
    fontSize: 10,
  },
  dangerIcon: {
    backgroundColor: "#FEF2F2",
  },
  dangerText: {
    color: "#DC2626",
  },
  drawerFooter: {
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#F0EEEC",
  },
  signOutButton: {
    height: 46,
    paddingHorizontal: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    backgroundColor: "#FEF2F2",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  signOutPressed: {
    opacity: 0.7,
  },
  signOutText: {
    color: "#DC2626",
    fontSize: 12,
    fontWeight: "800",
  },
  footerText: {
    marginTop: 12,
    marginBottom: 4,
    color: "#A8A29E",
    fontSize: 9,
    textAlign: "center",
  },
});
