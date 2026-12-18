
import React, { memo, useState } from "react";
import { router } from "expo-router";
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

const HEADER_HEIGHT = 60;

function AppHeader() {
  const insets = useSafeAreaInsets();
  const [profileSidebarVisible, setProfileSidebarVisible] = useState(false);

  const unreadCount = 5;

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
          <View style={styles.textContainer}>
            <Text style={styles.title}>eStampMo</Text>
          </View>

          <View style={styles.actions}>
            <Pressable
              onPress={() => router.push("/notifications")}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={`Notifications, ${unreadCount} unread`}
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

              {unreadCount > 0 && (
                <View style={styles.notificationBadge}>
                  {unreadCount <= 9 && (
                    <Text style={styles.badgeText}>
                      {unreadCount}
                    </Text>
                  )}
                </View>
              )}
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
  textContainer: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    color: theme.text,
    fontSize: 20,
    lineHeight: 25,
    fontWeight: "800",
    letterSpacing: -0.7,
  },
  subtitle: {
    marginTop: 2,
    color: theme.textMuted,
    fontSize: 11,
    lineHeight: 15,
    fontWeight: "500",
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
    top: 5,
    right: 6,
    minWidth: 17,
    height: 17,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: theme.error,
    borderWidth: 1.5,
    borderColor: theme.bg,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "800",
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
