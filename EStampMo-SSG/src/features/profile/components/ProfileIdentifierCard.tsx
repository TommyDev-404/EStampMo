
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Camera, Copy, ShieldCheck } from "lucide-react-native";

interface ProfileIdentityCardProps {
  fullName: string;
  email: string;
  role: string;
  department: string;
  officerId: string;
  profileImage: string | null;
  onPickImage: () => void;
  onCopyOfficerId?: () => void;
}

const COLORS = {
  text: "#1C1917",
  secondary: "#78716C",
  muted: "#A8A29E",
  surface: "#FFFFFF",
  background: "#FAFAF9",
  stone: "#F5F5F4",
  border: "#E7E5E4",
  dark: "#292524",
  darkSecondary: "#44403C",
};

export default function ProfileIdentityCard({
  fullName,
  email,
  role,
  department,
  officerId,
  profileImage,
  onPickImage,
  onCopyOfficerId,
}: ProfileIdentityCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.identity}>
        <Pressable
          onPress={onPickImage}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel="Change profile picture"
          style={({ pressed }) => [
            styles.avatarContainer,
            pressed && styles.avatarPressed,
          ]}
        >
          {profileImage ? (
            <Image
              source={{ uri: profileImage }}
              style={styles.avatar}
            />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <ShieldCheck
                size={32}
                color="#FFFFFF"
                strokeWidth={1.8}
              />
            </View>
          )}

          <View style={styles.cameraButton}>
            <Camera
              size={13}
              color="#FFFFFF"
              strokeWidth={2.3}
            />
          </View>
        </Pressable>

        <View style={styles.identityContent}>
          <Text numberOfLines={1} style={styles.profileName}>
            {fullName}
          </Text>

          <Text numberOfLines={1} style={styles.profileEmail}>
            {email}
          </Text>

          <View style={styles.profileBadges}>
            <View style={styles.roleBadge}>
              <ShieldCheck
                size={11}
                color={COLORS.darkSecondary}
                strokeWidth={2.2}
              />
              <Text style={styles.roleText}>{role}</Text>
            </View>

            <View style={styles.departmentBadge}>
              <Text
                numberOfLines={1}
                style={styles.departmentText}
              >
                {department}
              </Text>
            </View>
          </View>

          <View style={styles.officerIdRow}>
            <Text style={styles.officerIdLabel}>OFFICER ID</Text>

            <Text
              numberOfLines={1}
              style={styles.officerId}
            >
              {officerId}
            </Text>

            <Pressable
              onPress={onCopyOfficerId}
              disabled={!onCopyOfficerId}
              hitSlop={6}
              accessibilityRole="button"
              accessibilityLabel="Copy officer ID"
              style={({ pressed }) => [
                styles.copyButton,
                pressed && styles.copyPressed,
                !onCopyOfficerId && styles.copyDisabled,
              ]}
            >
              <Copy
                size={12}
                color={COLORS.darkSecondary}
                strokeWidth={2.2}
              />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 18,
    borderRadius: 18,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },
  identity: {
    minHeight: 126,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  avatarContainer: {
    position: "relative",
    width: 64,
    height: 64,
    flexShrink: 0,
    borderRadius: 18,
    backgroundColor: COLORS.dark,
  },
  avatarPressed: {
    opacity: 0.8,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  avatarPlaceholder: {
    width: 64,
    height: 64,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 18,
    backgroundColor: COLORS.dark,
    borderWidth: 2,
    borderColor: COLORS.darkSecondary,
  },
  cameraButton: {
    position: "absolute",
    right: -4,
    bottom: -4,
    width: 25,
    height: 25,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 9,
    backgroundColor: COLORS.darkSecondary,
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
  identityContent: {
    flex: 1,
    minWidth: 0,
  },
  profileName: {
    color: COLORS.text,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: "800",
    letterSpacing: -0.4,
  },
  profileEmail: {
    marginTop: 2,
    color: COLORS.secondary,
    fontSize: 10.5,
    lineHeight: 16,
    fontWeight: "500",
  },
  profileBadges: {
    marginTop: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderRadius: 7,
    backgroundColor: COLORS.stone,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  roleText: {
    color: COLORS.darkSecondary,
    fontSize: 9.5,
    lineHeight: 14,
    fontWeight: "700",
  },
  departmentBadge: {
    maxWidth: 135,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 7,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  departmentText: {
    color: COLORS.secondary,
    fontSize: 9.5,
    lineHeight: 14,
    fontWeight: "600",
  },
  officerIdRow: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  officerIdLabel: {
    color: COLORS.muted,
    fontSize: 8,
    lineHeight: 12,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  officerId: {
    flexShrink: 1,
    color: COLORS.darkSecondary,
    fontSize: 10,
    lineHeight: 14,
    fontWeight: "700",
  },
  copyButton: {
    width: 23,
    height: 23,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 1,
    borderRadius: 7,
    backgroundColor: COLORS.stone,
  },
  copyDisabled: {
    opacity: 0.4,
  },
  copyPressed: {
    opacity: 0.65,
    transform: [{ scale: 0.92 }],
  },
});
