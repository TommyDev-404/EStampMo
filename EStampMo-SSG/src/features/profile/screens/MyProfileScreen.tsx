
import React, { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Camera, UserRound } from "lucide-react-native";

import { theme } from "@/utils/theme";
import { FullScreenWrapper } from "@/components/shared/FullScreenWrapper";

import { PersonalInformation } from "../components/PersonalInformation";
import { AcademicInformation } from "../components/AcademicInformation";

import type { StudentProfile } from "../types/profile.types";

const sampleProfile: StudentProfile = {
  fullName: "Juan Dela Cruz",
  studentId: "123456-7890",
  email: "juan.delacruz@example.com",
  course: "Bachelor of Science in Information Technology",
  yearLevel: "2nd Year",
  section: "BSIT 2A",
};

const courses = [
  "Bachelor of Science in Information Technology",
  "Bachelor of Science in Computer Science",
  "Bachelor of Science in Business Administration",
  "Bachelor of Elementary Education",
];

const yearLevels = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
];

const sections = [
  "BSIT 2A",
  "BSIT 2B",
  "BSIT 2C",
];

export function MyProfileScreen() {
  const [profileImage, setProfileImage] = useState<string | null>(null);

  const [fullName, setFullName] = useState(sampleProfile.fullName);
  const [email, setEmail] = useState(sampleProfile.email);

  const [course, setCourse] = useState(sampleProfile.course);
  const [yearLevel, setYearLevel] = useState(sampleProfile.yearLevel);
  const [section, setSection] = useState(sampleProfile.section);

  const handleChangeProfileImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permission Required",
        "Please allow gallery access to change your profile picture.",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const handleSaveChanges = () => {
    Alert.alert("Profile", "Sample profile changes saved.");
  };

  return (
    <FullScreenWrapper
      title="My Profile"
      subtitle="Manage your student information"
      gap={20}
      paddingBottom={24}
    >
      <View style={styles.profileImageContainer}>
        <View style={styles.profileImage}>
          {profileImage ? (
            <Image
              source={{ uri: profileImage }}
              style={styles.image}
            />
          ) : (
            <UserRound
              size={52}
              color={theme.textMuted}
              strokeWidth={1.5}
            />
          )}
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleChangeProfileImage}
          style={styles.cameraButton}
        >
          <Camera
            size={17}
            color="#FFFFFF"
            strokeWidth={2}
          />
        </TouchableOpacity>
      </View>

      <PersonalInformation
        fullName={fullName}
        studentId={sampleProfile.studentId}
        email={email}
        onFullNameChange={setFullName}
        onEmailChange={setEmail}
      />

      <View style={styles.divider} />

      <AcademicInformation
        course={course}
        yearLevel={yearLevel}
        section={section}
        courses={courses}
        yearLevels={yearLevels}
        sections={sections}
        onCourseChange={setCourse}
        onYearLevelChange={setYearLevel}
        onSectionChange={setSection}
      />

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handleSaveChanges}
        style={styles.saveButton}
      >
        <Text style={styles.saveButtonText}>Save Changes</Text>
      </TouchableOpacity>
    </FullScreenWrapper>
  );
}

const styles = StyleSheet.create({
  profileImageContainer: {
    alignSelf: "center",
    position: "relative",
    marginTop: 4,
    marginBottom: 4,
  },
  profileImage: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: theme.surface,
    borderWidth: 2,
    borderColor: theme.border,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 56,
  },
  cameraButton: {
    position: "absolute",
    right: 0,
    bottom: 2,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.primary,
    borderWidth: 3,
    borderColor: theme.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  divider: {
    height: 1,
    backgroundColor: theme.border,
  },
  saveButton: {
    height: 50,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.primary,
    marginTop: 2,
  },
  saveButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});
