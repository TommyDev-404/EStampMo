
import React, { memo, useState } from "react";
import { Bell, UserRound } from "lucide-react-native";
import {
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import ProfileSidebar from "@/features/profile/ProfileSidebarTab";
import { theme } from "@/utils/theme";
import { router } from "expo-router";

const HEADER_HEIGHT = 60;

function AppHeader() {
  const insets = useSafeAreaInsets();
  const [profileSidebarVisible, setProfileSidebarVisible] = useState(false);

  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.bg}
        translucent={false}
      />

      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top,
          },
        ]}
      >
        <View style={styles.headerContent}>
          <Text style={styles.title}>eStampMo</Text>

          <View style={styles.actions}>
            <Pressable
              onPress={() => {
                router.push("/(app)/notifications");
              }}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Notifications"
              style={({ pressed }) => [
                styles.bellButton,
                pressed && styles.pressed,
              ]}
            >
              <Bell
                size={21}
                color={theme.text}
                strokeWidth={1.8}
              />
              <View style={styles.notificationBadge} />
            </Pressable>

            <Pressable
              onPress={() => setProfileSidebarVisible(true)}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Open profile menu"
              style={({ pressed }) => [
                styles.profileButton,
                pressed && styles.pressed,
              ]}
            >
              <UserRound
                size={19}
                color={theme.text}
                strokeWidth={1.8}
              />
            </Pressable>
          </View>
        </View>
      </View>

      <ProfileSidebar
        visible={profileSidebarVisible}
        onClose={() => setProfileSidebarVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    width: "100%",
    backgroundColor: theme.bg,
  },
  headerContent: {
    minHeight: HEADER_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 22,
    paddingVertical: 9,
  },
  title: {
    color: theme.text,
    fontSize: 20,
    lineHeight: 25,
    fontWeight: "800",
    letterSpacing: -0.7,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  bellButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  notificationBadge: {
    position: "absolute",
    top: 6,
    right: 7,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.primary,
    borderWidth: 1.5,
    borderColor: theme.bg,
  },
  profileButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 13,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
  },
  pressed: {
    opacity: 0.6,
  },
});

export default memo(AppHeader);
