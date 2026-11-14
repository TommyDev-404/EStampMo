import React, { useMemo, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { EaseView } from "react-native-ease";

import { FullScreenWrapper } from "@/components/shared/FullScreenWrapper";
import NotificationCard from "./components/NotificationCard";
import NotificationFilter from "./components/NotificationFilter";
import {
  notifications as initialNotifications,
  NotificationType,
} from "./mockData";
import { theme } from "../utils/theme";

export default function NotificationsTab() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState<NotificationType | "ALL">(
    "ALL",
  );

  const notificationFilters = useMemo(
    () =>
      Array.from(
        new Set(notifications.map((notification) => notification.type)),
      ),
    [notifications],
  );

  const filteredNotifications = useMemo(() => {
    if (activeFilter === "ALL") {
      return notifications;
    }

    return notifications.filter(
      (notification) => notification.type === activeFilter,
    );
  }, [notifications, activeFilter]);

  const markAsRead = (id: string) => {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === id
          ? {
              ...notification,
              isRead: true,
            }
          : notification,
      ),
    );
  };

  return (
    <FullScreenWrapper
      title="Notifications"
      subtitle="Stay updated with your latest activities"
      useScrollView={false}
      gap={0}
      contentStyle={{ flex: 1, minHeight: 0 }}
    >
      <View style={styles.container}>
        <View style={styles.filterContainer}>
          <NotificationFilter
            filters={notificationFilters}
            activeFilter={activeFilter}
            onSelect={setActiveFilter}
          />
        </View>

        <FlatList
          style={styles.list}
          data={filteredNotifications}
          keyExtractor={(notification) => notification.id}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
          renderItem={({ item, index }) => (
            <EaseView
              initialAnimate={{
                opacity: 0,
                translateY: 12,
              }}
              animate={{
                opacity: 1,
                translateY: 0,
              }}
              transition={{
                type: "timing",
                duration: 400,
                easing: "easeOut",
                delay: 60 + index * 60,
              }}
            >
              <NotificationCard
                notification={item}
                onMarkAsRead={markAsRead}
              />
            </EaseView>
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </View>
    </FullScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 0,
    paddingHorizontal: 15,
    paddingTop: 14,
  },
  filterContainer: {
    backgroundColor: "#FFFFFF",
    marginBottom: 12,
  },
  list: {
    flex: 1,
    minHeight: 0,
    backgroundColor: theme.bg,
  },
  content: {
    paddingTop: 2,
    paddingBottom: 120,
  },
  separator: {
    height: 9,
  },
});