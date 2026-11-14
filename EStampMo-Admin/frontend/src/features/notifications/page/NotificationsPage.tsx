import { Check } from "lucide-react";
import { useState } from "react";

import PageHeader from "@/components/shared/PageHeader";
import { NotificationsFilters } from "@/features/notifications/components/NotificationsFilter";
import { NotificationsList } from "@/features/notifications/components/NotificationsList";
import type { Notifications } from "../types/NotifTypes";

const sampleNotifications: Notifications[] = [
  {
    id: 1,
    recipient_id: 1,
    category: "ATTENDANCE",
    title: "Flag ceremony attendance updated",
    description:
      "47 students have been marked present for today's 8:00 AM flag ceremony.",
    is_read: false,
    created_at: new Date("2026-09-15T20:58:00"),
  },
  {
    id: 2,
    recipient_id: 1,
    category: "EVENT",
    title: "New event created",
    description:
      "Intramurals has been scheduled for September 5–7, 2026 at the University Sports Complex.",
    is_read: false,
    created_at: new Date("2026-09-15T20:42:00"),
  },
  {
    id: 3,
    recipient_id: 1,
    category: "FINE",
    title: "Expected fine collection updated",
    description:
      "The expected fine collection for Intramurals is now ₱54,000 based on 108 remaining students.",
    is_read: false,
    created_at: new Date("2026-09-15T20:28:00"),
  },
  {
    id: 4,
    recipient_id: 1,
    category: "STUDENT",
    title: "Student record updated",
    description:
      "The student record for Rustom Galicia has been updated successfully.",
    is_read: true,
    created_at: new Date("2026-09-15T20:00:00"),
  },
  {
    id: 5,
    recipient_id: 1,
    category: "OFFICER",
    title: "New officer account created",
    description:
      "A new scanning officer account has been created for the College of Computing.",
    is_read: true,
    created_at: new Date("2026-09-15T19:20:00"),
  },
  {
    id: 6,
    recipient_id: 1,
    category: "ATTENDANCE",
    title: "Attendance sync completed",
    description:
      "All 128 attendance records from the latest flag ceremony scan have been synchronized.",
    is_read: true,
    created_at: new Date("2026-09-15T18:30:00"),
  },
  {
    id: 7,
    recipient_id: 1,
    category: "FINE",
    title: "Fine payment recorded",
    description:
      "A ₱320 event fine has been marked as paid for a student record.",
    is_read: true,
    created_at: new Date("2026-09-15T17:10:00"),
  },
  {
    id: 8,
    recipient_id: 1,
    category: "SYSTEM",
    title: "System synchronization completed",
    description:
      "The student and attendance databases have been synchronized successfully.",
    is_read: true,
    created_at: new Date("2026-09-15T16:30:00"),
  },
  {
    id: 9,
    recipient_id: 1,
    category: "EVENT",
    title: "Event is starting tomorrow",
    description:
      "Organizational Day is scheduled for tomorrow at the Student Center.",
    is_read: true,
    created_at: new Date("2026-09-14T18:00:00"),
  },
  {
    id: 10,
    recipient_id: 1,
    category: "SYSTEM",
    title: "Scheduled maintenance",
    description:
      "The system will undergo scheduled maintenance tonight from 10:00 PM to 11:00 PM.",
    is_read: true,
    created_at: new Date("2026-09-14T15:30:00"),
  },
];

export function NotificationsPage() {
  const [filter, setFilter] = useState("All");

  const unreadCount = sampleNotifications.filter(
    (notification) => !notification.is_read,
  ).length;

  const typeCounts = [
    "ATTENDANCE",
    "EVENT",
    "FINE",
    "STUDENT",
    "OFFICER",
    "SYSTEM",
  ].map((category) => ({
    category,
    count: sampleNotifications.filter(
      (notification) => notification.category === category,
    ).length,
  }));

  const filteredNotifications =
    filter === "All"
      ? sampleNotifications
      : sampleNotifications.filter(
          (notification) => notification.category === filter,
        );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Notifications"
        subtitle={
          unreadCount === 0
            ? "You have no new notifications"
            : `${unreadCount} unread notification${
                unreadCount > 1 ? "s" : ""
              }`
        }
        icon={Check}
        actionName="Mark all read"
      />

      <NotificationsFilters
        filter={filter}
        setFilter={setFilter}
        typeCounts={typeCounts}
        allCount={sampleNotifications.length}
      />

      <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
        <NotificationsList
          notifications={filteredNotifications}
          isLoading={false}
        />
      </div>
    </div>
  );
}