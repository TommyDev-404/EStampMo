
import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
} from "lucide-react-native";

import { FullScreenWrapper } from "@/components/shared/FullScreenWrapper";
import { theme } from "@/utils/theme";

const fineBreakdown = [
  {
    id: "flag",
    title: "Flag Ceremony",
    absentCount: 2,
    feePerStamp: 30,
  },
  {
    id: "events",
    title: "Event Attendance",
    absentCount: 12,
    feePerStamp: 20,
  },
];

const formatCurrency = (amount: number) =>
  `₱${amount.toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function FinesDetailsScreen() {
  const totalFines = useMemo(
    () =>
      fineBreakdown.reduce(
        (total, item) =>
          total + item.absentCount * item.feePerStamp,
        0
      ),
    []
  );

  const handlePayment = () => {
    // Navigate to payment screen
  };

  return (
    <FullScreenWrapper
      title="Fines Details"
      subtitle="Review your outstanding fees"
      gap={20}
      paddingTop={14}
      paddingBottom={20}
    >
      {/* Outstanding Balance */}
      <View style={styles.balanceContainer}>
        <Text style={styles.balanceLabel}>
          Total Outstanding Fines
        </Text>

        <Text style={styles.balanceAmount}>
          {formatCurrency(totalFines)}
        </Text>

        <View style={styles.balanceStatus}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>
            UNPAID BALANCE
          </Text>
        </View>
      </View>

      {/* Fee Distribution */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Fee Distribution
          </Text>

          <Text style={styles.categoryCount}>
            {fineBreakdown.length} Categories
          </Text>
        </View>

        <Text style={styles.sectionSubtitle}>
          Breakdown of your outstanding fines
        </Text>

        <View style={styles.breakdownCard}>
          {fineBreakdown.map((item, index) => {
            const amount =
              item.absentCount * item.feePerStamp;

            return (
              <React.Fragment key={item.id}>
                <View style={styles.feeRow}>
                  <View style={styles.feeInfo}>
                    <Text style={styles.feeTitle}>
                      {item.title}
                    </Text>

                    <Text style={styles.feeDescription}>
                      {item.absentCount} absent ×{" "}
                      {formatCurrency(item.feePerStamp)} per stamp
                    </Text>
                  </View>

                  <Text style={styles.feeAmount}>
                    {formatCurrency(amount)}
                  </Text>
                </View>

                {index !== fineBreakdown.length - 1 && (
                  <View style={styles.rowDivider} />
                )}
              </React.Fragment>
            );
          })}
        </View>
      </View>

      <View style={styles.bottomSection}>
        {/* Payment Reminder */}
        <View style={styles.paymentNote}>
          <CheckCircle2
            size={15}
            color={theme.textMuted}
            strokeWidth={1.8}
          />

          <Text style={styles.paymentNoteText}>
            Please review your outstanding fines carefully
            before proceeding with your payment.
          </Text>
        </View>

        {/* Pay Now Button */}
        <TouchableOpacity
          style={styles.payButton}
          activeOpacity={0.85}
          onPress={handlePayment}
        >
          <CreditCard
            size={19}
            color="#FFFFFF"
            strokeWidth={2}
          />

          <Text style={styles.payButtonText}>
            Pay Now
          </Text>

          <ArrowRight
            size={18}
            color="#FFFFFF"
            strokeWidth={2}
          />
        </TouchableOpacity>
      </View>
    </FullScreenWrapper>
  );
}

const styles = StyleSheet.create({
  balanceContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 28,
    gap: 12,
  },
  balanceLabel: {
    color: "#A8A29E",
    fontSize: 13,
    fontWeight: "500",
  },
  balanceAmount: {
    color: "#f60e0e",
    fontSize: 40,
    fontWeight: "800",
    letterSpacing: -1.5,
  },
  balanceStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "#292524",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 2,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F59E0B",
  },
  statusText: {
    color: "#A8A29E",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  section: {
    gap: 10,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    color: theme.text,
    fontSize: 15,
    fontWeight: "700",
  },
  categoryCount: {
    color: theme.textMuted,
    fontSize: 10,
    fontWeight: "600",
  },
  sectionSubtitle: {
    color: theme.textMuted,
    fontSize: 11,
    marginTop: -5,
  },
  breakdownCard: {
    backgroundColor: "#1C1917",
    borderRadius: 16,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#292524",
    marginTop: 3,
  },
  feeRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 19,
    gap: 12,
  },
  feeInfo: {
    flex: 1,
    gap: 6,
  },
  feeTitle: {
    color: "#FAFAF9",
    fontSize: 13,
    fontWeight: "700",
  },
  feeDescription: {
    color: "#78716C",
    fontSize: 11,
    fontWeight: "500",
  },
  feeAmount: {
    color: "#FAFAF9",
    fontSize: 14,
    fontWeight: "700",
  },
  rowDivider: {
    height: 1,
    backgroundColor: "#292524",
  },
  bottomSection: {
    marginTop: "auto",
    gap: 15,
    paddingTop: 12,
  },
  paymentNote: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 9,
    paddingHorizontal: 4,
  },
  paymentNoteText: {
    flex: 1,
    color: "#78716C",
    fontSize: 10,
    lineHeight: 16,
    fontWeight: "500",
  },
  payButton: {
    height: 54,
    borderRadius: 14,
    backgroundColor: "#059669",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 11,
  },
  payButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
});
