import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  Bell,
  CalendarDays,
  Check,
  CircleAlert,
  Info,
  XCircle,
} from "lucide-react-native";
import type { Notification, NotificationType } from "../mockData";

interface NotificationCardProps {
  notification: Notification;
  onMarkAsRead: (id: string) => void;
}

const notificationConfig: Record<
  NotificationType,
  {
    icon: typeof Bell;
    color: string;
    backgroundColor: string;
  }
> = {
  STAMP_REMINDER: {
    icon: Bell,
    color: "#B7791F",
    backgroundColor: "#FEF3C7",
  },
  EVENT_UPCOMING: {
    icon: CalendarDays,
    color: "#57534E",
    backgroundColor: "#F5F5F4",
  },
  STAMP_RECORDED: {
    icon: Check,
    color: "#15803D",
    backgroundColor: "#DCFCE7",
  },
  MISSING_STAMP: {
    icon: CircleAlert,
    color: "#DC2626",
    backgroundColor: "#FEE2E2",
  },
  EVENT_UPDATED: {
    icon: Info,
    color: "#2563EB",
    backgroundColor: "#DBEAFE",
  },
  EVENT_CANCELLED: {
    icon: XCircle,
    color: "#DC2626",
    backgroundColor: "#FEE2E2",
  },
};

function formatNotificationTime(date: string) {
  const notificationDate = new Date(date);

  if (Number.isNaN(notificationDate.getTime())) {
    return date;
  }

  const now = new Date();
  const difference = now.getTime() - notificationDate.getTime();

  if (difference < 0) {
    return notificationDate.toLocaleDateString("en-PH", {
      timeZone: "Asia/Manila",
      month: "short",
      day: "numeric",
    });
  }

  const minutes = Math.floor(difference / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;

  return notificationDate.toLocaleDateString("en-PH", {
    timeZone: "Asia/Manila",
    month: "short",
    day: "numeric",
  });
}

export default function NotificationCard({
  notification,
  onMarkAsRead,
}: NotificationCardProps) {
  const config = notificationConfig[notification.type];
  const Icon = config.icon;

  return (
    <Pressable
      onPress={() => {
        if (!notification.isRead) {
          onMarkAsRead(notification.id);
        }
      }}
      style={({ pressed }) => [
        styles.card,
        !notification.isRead && styles.unreadCard,
        pressed && styles.pressed,
      ]}
    >
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: config.backgroundColor },
        ]}
      >
        <Icon size={18} color={config.color} strokeWidth={2.2} />
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            {!notification.isRead && <View style={styles.unreadDot} />}

            <Text
              style={[
                styles.title,
                !notification.isRead && styles.unreadTitle,
              ]}
              numberOfLines={1}
            >
              {notification.title}
            </Text>
          </View>

          <Text style={styles.time}>
            {formatNotificationTime(notification.createdAt)}
          </Text>
        </View>

        <Text style={styles.message}>
          {notification.message}
        </Text>

        {!notification.isRead && (
          <Pressable
            onPress={() => onMarkAsRead(notification.id)}
            hitSlop={8}
            style={styles.markReadButton}
          >
            <Text style={styles.markReadText}>Mark as read</Text>
          </Pressable>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    padding: 14,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E7E5E4",
  },
  unreadCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#A8A29E",
  },
  pressed: {
    opacity: 0.8,
  },
  iconContainer: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
  },
  titleRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  unreadDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#1C1917",
  },
  title: {
    flex: 1,
    fontSize: 12,
    fontWeight: "600",
    color: "#57534E",
  },
  unreadTitle: {
    color: "#1C1917",
    fontWeight: "700",
  },
  time: {
    fontSize: 9,
    fontWeight: "500",
    color: "#A8A29E",
  },
  message: {
    marginTop: 6,
    fontSize: 11,
    lineHeight: 17,
    fontWeight: "400",
    color: "#78716C",
  },
  markReadButton: {
    alignSelf: "flex-start",
    marginTop: 10,
    paddingVertical: 2,
  },
  markReadText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#292524",
  },
});