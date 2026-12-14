import React, { useEffect, useRef } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import type { BottomTabBarProps } from "expo-router/build/react-navigation/bottom-tabs";
import type { LucideIcon } from "lucide-react-native";
import {
  House,
  CalendarDays,
  ClipboardList,
  Bot,
} from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { theme } from "../../utils/theme";

type TabConfig = {
  icon: LucideIcon;
  label: string;
};

const TAB_CONFIG: Record<string, TabConfig> = {
  home: {
    icon: House,
    label: "Home",
  },
  events: {
    icon: CalendarDays,
    label: "Events",
  },
  records: {
    icon: ClipboardList,
    label: "Records",
  },
};

function TabItem({
  route,
  focused,
  onPress,
  onLongPress,
}: {
  route: BottomTabBarProps["state"]["routes"][number];
  focused: boolean;
  onPress: () => void;
  onLongPress: () => void;
}) {
  const config = TAB_CONFIG[route.name];
  const Icon = config.icon;

  const progress = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(progress, {
      toValue: focused ? 1 : 0,
      friction: 8,
      tension: 100,
      useNativeDriver: true,
    }).start();
  }, [focused, progress]);

  const scale = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0.9, 1],
  });

  const backgroundOpacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      accessibilityLabel={config.label}
      style={({ pressed }) => [
        styles.tab,
        pressed && styles.tabPressed,
      ]}
    >
      <Animated.View
        style={[
          styles.iconContainer,
          {
            transform: [{ scale }],
          },
        ]}
      >
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            styles.activeIconBackground,
            { opacity: backgroundOpacity },
          ]}
        />
        <Icon
          size={20}
          color={focused ? theme.primary : theme.textMuted}
          strokeWidth={focused ? 2.3 : 1.8}
        />
      </Animated.View>

      <Text
        numberOfLines={1}
        style={[
          styles.label,
          focused && styles.activeLabel,
        ]}
      >
        {config.label}
      </Text>
    </Pressable>
  );
}

export default function CustomTabBar({
  state,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  const handleTabPress = (
    route: (typeof state.routes)[number],
    focused: boolean,
  ) => {
    const event = navigation.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    });

    if (!focused && !event.defaultPrevented) {
      navigation.navigate(route.name);
    }
  };

  const handleTabLongPress = (
    route: (typeof state.routes)[number],
  ) => {
    navigation.emit({
      type: "tabLongPress",
      target: route.key,
    });
  };

  const mainRoutes = state.routes.filter(
    (route) => TAB_CONFIG[route.name],
  );

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.outerContainer,
        {
          paddingBottom: Math.max(insets.bottom, 6) + 8,
        },
      ]}
    >
      <View style={styles.navigationLayout}>
        <View style={styles.tabBarContainer}>
          {mainRoutes.map((route) => {
            const focused =
              state.routes[state.index]?.key === route.key;

            return (
              <TabItem
                key={route.key}
                route={route}
                focused={focused}
                onPress={() => handleTabPress(route, focused)}
                onLongPress={() => handleTabLongPress(route)}
              />
            );
          })}
        </View>

        <Pressable
          onPress={() => router.push("/chatbot")}
          accessibilityRole="button"
          accessibilityLabel="Open Chatbot"
          style={({ pressed }) => [
            styles.chatbotButton,
            pressed && styles.tabPressed,
          ]}
        >
          <Bot
            size={24}
            color={theme.bg}
            strokeWidth={2}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    backgroundColor: "transparent",
    zIndex: 100,
  },
  navigationLayout: {
    width: "94%",
    maxWidth: 350,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  tabBarContainer: {
    flex: 1,
    height: 62,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: theme.bg,
    borderRadius: 20,
    paddingHorizontal: 5,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 8,
  },
  chatbotButton: {
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.primary,
    borderRadius: 16,
    shadowColor: theme.primaryDark,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  tab: {
    flex: 1,
    height: 54,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    borderRadius: 14,
  },
  tabPressed: {
    opacity: 0.7,
  },
  iconContainer: {
    width: 38,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    overflow: "hidden",
  },
  activeIconBackground: {
    backgroundColor: theme.accentLight,
    borderRadius: 10,
  },
  label: {
    color: theme.textMuted,
    fontSize: 10,
    lineHeight: 13,
    fontWeight: "500",
  },
  activeLabel: {
    color: theme.primary,
    fontWeight: "700",
  },
});