
import { router } from "expo-router";
import {
  CalendarDays,
  ChevronRight,
  RefreshCw,
  ScanFace,
} from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { EaseView } from "react-native-ease";

const COLORS = {
  text: "#1C1917",
  secondary: "#78716C",
  muted: "#A8A29E",
  surface: "#FFFFFF",
  border: "#E7E5E4",
  stone: "#F5F5F4",
  dark: "#292524",
  darkSecondary: "#44403C",
  white: "#FAFAF9",
  lightText: "#D6D3D1",
  warning: "#A16207",
  warningBg: "#FEFCE8",
};

type StatsGridProps = {
  totalScan: number;
  totalStudent: number;
  pendingCount: number;
  currentActivity: string;
};

type Stat = {
  label: string;
  value: string;
  subtitle: string;
  icon: typeof ScanFace;
  featured?: boolean;
  fullWidth?: boolean;
  clickable?: boolean;
};

function ProgressValue({
  value,
  featured,
}: {
  value: string;
  featured?: boolean;
}) {
  const [current, total] = value.split("/");

  if (!total) {
    return (
      <Text
        style={[styles.value, featured && styles.featuredValue]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.7}
      >
        {value}
      </Text>
    );
  }

  return (
    <View style={styles.progressValue}>
      <Text
        style={[
          styles.progressCurrent,
          featured && styles.featuredValue,
        ]}
      >
        {current.trim()}
      </Text>

      <Text
        style={[
          styles.progressSeparator,
          featured && styles.featuredValue,
        ]}
      >
        /
      </Text>

      <Text
        style={[
          styles.progressTotal,
          featured && styles.featuredTotal,
        ]}
      >
        {total.trim()}
      </Text>
    </View>
  );
}

function StatCard({
  stat,
  index,
}: {
  stat: Stat;
  index: number;
}) {
  const Icon = stat.icon;
  const featured = Boolean(stat.featured);
  const isProgress = stat.value.includes("/");

  const content = (
    <View
      style={[
        styles.card,
        featured && styles.featuredCard,
        stat.fullWidth && styles.sessionCard,
      ]}
    >
      <View style={styles.container}>
        <View style={styles.top}>
          <Text
            style={[
              styles.title,
              featured && styles.featuredTitle,
            ]}
            numberOfLines={1}
          >
            {stat.label}
          </Text>

          {stat.clickable && (
            <View
              style={[
                styles.action,
                featured && styles.featuredAction,
              ]}
            >
              <ChevronRight
                size={15}
                color={featured ? COLORS.lightText : COLORS.secondary}
                strokeWidth={2}
              />
            </View>
          )}
        </View>

        <View style={styles.valueWrap}>
          {isProgress ? (
            <ProgressValue
              value={stat.value}
              featured={featured}
            />
          ) : (
            <Text
              style={[
                styles.value,
                stat.fullWidth && styles.sessionValue,
                featured && styles.featuredValue,
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
            >
              {stat.value}
            </Text>
          )}
        </View>

        <View style={styles.bottom}>
          <View
            style={[
              styles.iconContainer,
              featured && styles.featuredIconContainer,
              stat.clickable && styles.pendingIconContainer,
            ]}
          >
            <Icon
              size={13}
              color={
                featured
                  ? COLORS.white
                  : stat.clickable
                    ? COLORS.warning
                    : COLORS.secondary
              }
              strokeWidth={2}
            />
          </View>

          <Text
            style={[
              styles.subtitle,
              featured && styles.featuredSubtitle,
            ]}
            numberOfLines={1}
          >
            {stat.subtitle}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <EaseView
      initialAnimate={{ opacity: 0, translateY: 10 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{
        type: "timing",
        duration: 320,
        delay: index * 50,
        easing: "easeOut",
      }}
      style={[
        styles.animatedCard,
        stat.fullWidth && styles.fullWidthCard,
      ]}
    >
      {stat.clickable ? (
        <Pressable
          onPress={() => router.push("/(app)/unsync")}
          accessibilityRole="button"
          accessibilityLabel={`${stat.label}: ${stat.value}. View pending records.`}
          style={({ pressed }) => [
            styles.pressable,
            pressed && styles.pressed,
          ]}
        >
          {content}
        </Pressable>
      ) : (
        content
      )}
    </EaseView>
  );
}

export default function StatsGrid({
  totalScan,
  totalStudent,
  pendingCount,
  currentActivity,
}: StatsGridProps) {
  const stats: Stat[] = [
    {
      label: "Scanned Today",
      value: `${totalScan}/${totalStudent}`,
      subtitle: "Students scanned",
      icon: ScanFace,
      featured: true,
    },
    {
      label: "Pending Sync",
      value: String(pendingCount),
      subtitle:
        pendingCount === 1
          ? "Record waiting to upload"
          : "Records waiting to upload",
      icon: RefreshCw,
      clickable: true,
    },
    {
      label: "Current Session",
      value: currentActivity,
      subtitle: "Active attendance session",
      icon: CalendarDays,
      fullWidth: true,
    },
  ];

  return (
    <View style={styles.section}>
      <View style={styles.grid}>
        {stats.map((stat, index) => (
          <StatCard
            key={stat.label}
            stat={stat}
            index={index}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  animatedCard: {
    flex: 1,
    minWidth: "46%",
  },
  fullWidthCard: {
    flexBasis: "100%",
    flexGrow: 1,
  },
  card: {
    height: 128,
    minHeight: 128,
    maxHeight: 128,
    borderRadius: 15,
    overflow: "hidden",
    backgroundColor: COLORS.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  featuredCard: {
    backgroundColor: COLORS.dark,
    borderColor: COLORS.dark,
  },
  sessionCard: {
    height: 108,
    minHeight: 108,
    maxHeight: 108,
  },
  pressable: {
    flex: 1,
    borderRadius: 15,
  },
  pressed: {
    opacity: 0.75,
  },
  container: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  top: {
    flexDirection: "row",
    alignItems: "center",
    height: 22,
  },
  title: {
    flex: 1,
    color: COLORS.secondary,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  featuredTitle: {
    color: COLORS.lightText,
  },
  action: {
    width: 23,
    height: 23,
    borderRadius: 7,
    backgroundColor: COLORS.stone,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 6,
  },
  featuredAction: {
    backgroundColor: COLORS.darkSecondary,
  },
  valueWrap: {
    flex: 1,
    justifyContent: "center",
    marginVertical: 2,
  },
  value: {
    color: COLORS.text,
    fontSize: 25,
    lineHeight: 30,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  featuredValue: {
    color: COLORS.white,
  },
  sessionValue: {
    fontSize: 17,
    lineHeight: 24,
    letterSpacing: -0.4,
  },
  progressValue: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  progressCurrent: {
    color: COLORS.text,
    fontSize: 28,
    lineHeight: 32,
    fontWeight: "800",
    letterSpacing: -1,
  },
  progressSeparator: {
    marginHorizontal: 4,
    color: COLORS.muted,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: "500",
  },
  progressTotal: {
    color: COLORS.secondary,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: "600",
    letterSpacing: -0.3,
  },
  featuredTotal: {
    color: COLORS.lightText,
  },
  bottom: {
    flexDirection: "row",
    alignItems: "center",
    height: 19,
    gap: 7,
  },
  iconContainer: {
    width: 23,
    height: 23,
    borderRadius: 7,
    backgroundColor: COLORS.stone,
    alignItems: "center",
    justifyContent: "center",
  },
  featuredIconContainer: {
    backgroundColor: COLORS.darkSecondary,
  },
  pendingIconContainer: {
    backgroundColor: COLORS.warningBg,
  },
  subtitle: {
    flex: 1,
    color: COLORS.secondary,
    fontSize: 10.5,
    fontWeight: "500",
  },
  featuredSubtitle: {
    color: COLORS.lightText,
  },
});
