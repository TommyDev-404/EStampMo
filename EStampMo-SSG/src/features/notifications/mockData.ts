export type NotificationType =
  | "STAMP_REMINDER"
  | "EVENT_UPCOMING"
  | "STAMP_RECORDED"
  | "MISSING_STAMP"
  | "EVENT_UPDATED"
  | "EVENT_CANCELLED";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string;
  isRead: boolean;
  eventId?: string;
}

export const notifications: Notification[] = [
  {
    id: "notification-1",
    type: "STAMP_REMINDER",
    title: "Stamp Reminder",
    message:
      "Your required stamp for Flag Raising Ceremony is tomorrow at 8:00 AM. Don't forget to stamp in!",
    createdAt: "2026-09-01T17:30:00",
    isRead: false,
    eventId: "up-1",
  },
  {
    id: "notification-2",
    type: "EVENT_UPCOMING",
    title: "Event Upcoming",
    message:
      "IT Week starts in 3 days at the College Activity Center. Make sure you're ready for your required stamps.",
    createdAt: "2026-09-01T14:15:00",
    isRead: false,
    eventId: "activity-1",
  },
  {
    id: "notification-3",
    type: "STAMP_RECORDED",
    title: "Stamp Recorded",
    message:
      "Your morning stamp for IT Week was recorded successfully at 7:52 AM.",
    createdAt: "2026-09-01T07:52:00",
    isRead: true,
    eventId: "activity-1",
  },
  {
    id: "notification-4",
    type: "MISSING_STAMP",
    title: "Missing Stamp",
    message:
      "You missed your afternoon out stamp for Student Leadership Summit.",
    createdAt: "2026-08-31T17:10:00",
    isRead: false,
    eventId: "activity-2",
  },
  {
    id: "notification-5",
    type: "EVENT_UPDATED",
    title: "Event Info Updated",
    message:
      "The location for Sports Festival has been changed to the University Sports Complex.",
    createdAt: "2026-08-30T11:20:00",
    isRead: true,
    eventId: "activity-3",
  },
  {
    id: "notification-6",
    type: "EVENT_CANCELLED",
    title: "Event Cancelled",
    message:
      "Career and Internship Fair scheduled for September 24 has been cancelled. No stamping is required for this event.",
    createdAt: "2026-08-29T16:45:00",
    isRead: false,
    eventId: "activity-4",
  },
  {
    id: "notification-7",
    type: "STAMP_REMINDER",
    title: "Stamp Reminder",
    message:
      "Your afternoon stamp for IT Week is tomorrow at 1:00 PM.",
    createdAt: "2026-08-28T18:00:00",
    isRead: true,
    eventId: "activity-1",
  },
  {
    id: "notification-8",
    type: "STAMP_RECORDED",
    title: "Stamp Recorded",
    message:
      "Your afternoon out stamp for Sports Festival was recorded successfully at 4:48 PM.",
    createdAt: "2026-08-27T16:48:00",
    isRead: true,
    eventId: "activity-3",
  },
];