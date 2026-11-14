import React, { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

interface ProfileSectionProps {
  title: string;
  children: ReactNode;
}

export default function ProfileSection({
  title,
  children,
}: ProfileSectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>

      <View style={styles.sectionCard}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 14,
  },
  sectionTitle: {
    marginBottom: 9,
    marginLeft: 3,
    color: "#94A3B8",
    fontSize: 11,
    lineHeight: 15,
    fontWeight: "800",
    fontFamily: "Plus Jakarta Sans",
    textTransform: "uppercase",
    letterSpacing: 0.7,
  },
  sectionCard: {
    overflow: "hidden",
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0F2F5",
    shadowColor: "#101828",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
});