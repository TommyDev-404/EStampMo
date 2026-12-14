
import { useRef } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
} from "lucide-react-native";

import { theme } from "@/utils/theme";

interface SemesterOverviewProps {
  totalStamps: number;
  monthlyStamps: number;
  outstandingBalance: number;
  unpaidFines: number;
  flagStamps: {
    completed: number;
    total: number;
  };
  eventStamps: {
    completed: number;
    total: number;
  };
  semesterLabel?: string;
  onBalancePress?: () => void;
}

export function SemesterOverview({
  totalStamps,
  monthlyStamps,
  outstandingBalance,
  unpaidFines,
  flagStamps,
  eventStamps,
  semesterLabel = "1st Semester · Current Academic Period",
  onBalancePress,
}: SemesterOverviewProps) {
  const balanceScale = useRef(new Animated.Value(1)).current;

  const animateBalance = (toValue: number) => {
    Animated.spring(balanceScale, {
      toValue,
      useNativeDriver: true,
      speed: 30,
      bounciness: 4,
    }).start();
  };

  const getPercentage = (completed: number, total: number) =>
    total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;

  const renderProgressCard = (
    title: string,
    completed: number,
    total: number,
  ) => {
    const percentage = getPercentage(completed, total);

    return (
      <View style={styles.card}>
        <View style={styles.cardContent}>
          <Text style={styles.cardLabel}>{title}</Text>

          <View style={styles.progressValue}>
            <Text style={styles.cardValue}>{completed}</Text>
            <Text style={styles.totalValue}>/{total}</Text>
          </View>

          <View style={styles.supportingInfo}>
            <CheckCircle2
              size={13}
              color={theme.primary}
              strokeWidth={2.2}
            />
            <Text style={styles.percentageValue}>{percentage}%</Text>
            <Text style={styles.footerText}>completed</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Semester Overview</Text>
        <Text style={styles.sectionSubtitle}>{semesterLabel}</Text>
      </View>

      <View style={styles.grid}>
        {/* Total Stamps */}
        <View style={styles.card}>
          <View style={styles.cardContent}>
            <Text style={styles.cardLabel}>Total Stamps</Text>

            <Text style={styles.cardValue}>{totalStamps}</Text>

            <View style={styles.supportingInfo}>
              <TrendingUp
                size={13}
                color={theme.primary}
                strokeWidth={2.2}
              />
              <Text style={styles.monthlyValue}>+{monthlyStamps}</Text>
              <Text style={styles.footerText}>this month</Text>
            </View>
          </View>
        </View>

        {/* Outstanding Balance */}
        <Animated.View
          style={[
            styles.card,
            styles.balanceCard,
            { transform: [{ scale: balanceScale }] },
          ]}
        >
          <Pressable
            onPress={onBalancePress}
            onPressIn={() => animateBalance(0.96)}
            onPressOut={() => animateBalance(1)}
            disabled={!onBalancePress}
            accessibilityRole="button"
            accessibilityLabel={`Outstanding balance: ${outstandingBalance} pesos, ${unpaidFines} unpaid fines`}
            accessibilityState={{ disabled: !onBalancePress }}
            style={styles.balancePressable}
          >
            <View style={styles.cardContent}>
              <View style={styles.balanceHeader}>
                <Text style={styles.cardLabel}>Your Balance</Text>
                <ChevronRight size={18} color={theme.textMuted} />
              </View>

              <Text style={styles.balanceValue}>
                ₱
                {outstandingBalance.toLocaleString("en-PH", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </Text>

              <View style={styles.supportingInfo}>
                <AlertCircle
                  size={13}
                  color={theme.error}
                  strokeWidth={2.2}
                />
                <Text style={styles.balanceFooter}>{unpaidFines}</Text>
                <Text style={styles.footerText}>
                  unpaid {unpaidFines === 1 ? "fine" : "fines"}
                </Text>
              </View>
            </View>
          </Pressable>
        </Animated.View>

        {/* Flag Stamps */}
        {renderProgressCard(
          "Flag Stamps",
          flagStamps.completed,
          flagStamps.total,
        )}

        {/* Event Stamps */}
        {renderProgressCard(
          "Event Stamps",
          eventStamps.completed,
          eventStamps.total,
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 16,
  },
  sectionHeader: {
    gap: 5,
  },
  sectionTitle: {
    color: theme.text,
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: -0.4,
  },
  sectionSubtitle: {
    color: theme.textMuted,
    fontSize: 12,
    fontWeight: "400",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  card: {
    width: "48%",
    flexGrow: 1,
    flexBasis: "45%",
    minHeight: 125,
    padding: 16,
    borderRadius: 18,
    backgroundColor: theme.surface,
  },
  cardContent: {
    gap: 8,
  },
  cardLabel: {
    color: theme.textMuted,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  cardValue: {
    color: theme.text,
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: -1,
  },
  balanceCard: {
    padding: 0,
    overflow: "hidden",
  },
  balancePressable: {
    flex: 1,
    padding: 16,
  },
  balanceHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 6,
  },
  balanceValue: {
    color: theme.error,
    fontSize: 27,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  supportingInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  monthlyValue: {
    color: theme.primary,
    fontSize: 11,
    fontWeight: "700",
  },
  percentageValue: {
    color: theme.primary,
    fontSize: 11,
    fontWeight: "700",
  },
  footerText: {
    color: theme.textMuted,
    fontSize: 11,
  },
  balanceFooter: {
    color: theme.error,
    fontSize: 11,
    fontWeight: "700",
  },
  progressValue: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 2,
  },
  totalValue: {
    color: theme.textMuted,
    fontSize: 16,
    fontWeight: "600",
  },
});
