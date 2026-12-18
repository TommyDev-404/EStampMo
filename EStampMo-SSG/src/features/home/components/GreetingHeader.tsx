import { theme } from "../../../utils/theme";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

interface GreetingHeaderProps {
  username: string;
}

function getGreeting() {
  const hour = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Manila",
      hour: "numeric",
      hour12: false,
    }).format(new Date()),
  );

  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 18) return "Good afternoon";

  return "Good evening";
}

function getDate() {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());
}

export function GreetingHeader({ username }: GreetingHeaderProps) {
  const [greeting, setGreeting] = useState(getGreeting);
  const [date, setDate] = useState(getDate);

  useEffect(() => {
    const updateTime = () => {
      setGreeting(getGreeting());
      setDate(getDate());
    };

    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.dateContainer}>
        <View style={styles.dateIndicator} />
        <Text style={styles.date}>{date.toUpperCase()}</Text>
      </View>

      <Text style={styles.greeting}>
        {greeting},{" "}
        <Text style={styles.name}>{username}!</Text>
      </Text>

      <Text style={styles.subtitle}>
        Manage your institution, monitor attendance, and oversee student records.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 12,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },
  dateIndicator: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: theme.primary,
  },
  date: {
    color: theme.textMuted,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  greeting: {
    color: theme.textSub,
    fontSize: 24,
    fontWeight: "600",
    letterSpacing: -0.4,
  },
  name: {
    color: theme.primary,
    fontSize: 30,
    fontWeight: "900",
    letterSpacing: -0.8,
    textTransform: "capitalize",
  },
  subtitle: {
    color: theme.textMuted,
    fontSize: 12,
    fontWeight: "400",
    marginTop: 8,
  },
});