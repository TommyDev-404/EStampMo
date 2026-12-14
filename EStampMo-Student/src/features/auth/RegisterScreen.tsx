
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  GraduationCap,
  IdCard,
  Mail,
  ScanFace,
  ShieldCheck,
  UserRound,
} from "lucide-react-native";

import BottomSheetSelector from "./components/BottomSheetSelector";
import { theme } from "@/utils/theme";

const COURSES = [
  "BS Information Technology",
  "BS Computer Science",
  "BS Information Systems",
  "BS Business Administration",
  "BS Education",
  "BS Criminology",
];

const SECTIONS = [
  "1A",
  "1B",
  "1C",
  "2A",
  "2B",
  "2C",
  "3A",
  "3B",
  "4A",
  "4B",
];

const YEAR_LEVELS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
];

type RegistrationStep = 1 | 2;

type StudentDetails = {
  studentId: string;
  fullName: string;
  email: string;
  course: string;
  yearLevel: string;
  section: string;
};

type StudentField = keyof StudentDetails;
type StudentErrors = Partial<Record<StudentField, string>>;

const validateField = (
  field: StudentField,
  value: string,
): string => {
  const trimmed = value.trim();

  switch (field) {
    case "studentId":
      if (!trimmed) return "Student ID is required.";
      if (!/^\d{6}-\d{4}$/.test(trimmed)) {
        return "Use the format 000000-0000.";
      }
      return "";

    case "fullName":
      if (!trimmed) return "Full name is required.";
      if (trimmed.length < 2) return "Enter your complete name.";
      return "";

    case "email":
      if (!trimmed) return "Email address is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return "Enter a valid email address.";
      }
      return "";

    case "course":
      return trimmed ? "" : "Please select your course.";

    case "yearLevel":
      return trimmed ? "" : "Please select your year level.";

    case "section":
      return trimmed ? "" : "Please select your section.";

    default:
      return "";
  }
};

export default function RegisterScreen() {
  const router = useRouter();

  const [step, setStep] = useState<RegistrationStep>(1);

  const [student, setStudent] = useState<StudentDetails>({
    studentId: "",
    fullName: "",
    email: "",
    course: "",
    yearLevel: "",
    section: "",
  });

  const [errors, setErrors] = useState<StudentErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<StudentField, boolean>>
  >({});

  const updateStudent = (field: StudentField, value: string) => {
    setStudent((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (touched[field]) {
      setErrors((previous) => ({
        ...previous,
        [field]: validateField(field, value),
      }));
    }
  };

  const handleFieldBlur = (field: StudentField) => {
    setTouched((previous) => ({
      ...previous,
      [field]: true,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: validateField(field, student[field]),
    }));
  };

  const selectStudentValue = (field: StudentField, value: string) => {
    setStudent((previous) => ({
      ...previous,
      [field]: value,
    }));

    setTouched((previous) => ({
      ...previous,
      [field]: true,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: validateField(field, value),
    }));
  };

  const validateForm = () => {
    const nextErrors: StudentErrors = {};

    (Object.keys(student) as StudentField[]).forEach((field) => {
      const error = validateField(field, student[field]);

      if (error) {
        nextErrors[field] = error;
      }
    });

    setErrors(nextErrors);
    setTouched({
      studentId: true,
      fullName: true,
      email: true,
      course: true,
      yearLevel: true,
      section: true,
    });

    return Object.keys(nextErrors).length === 0;
  };

  const isFormValid = (Object.keys(student) as StudentField[]).every(
    (field) => !validateField(field, student[field]),
  );

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
      return;
    }

    router.back();
  };

  const handleContinue = () => {
    if (!validateForm()) return;
    setStep(2);
  };

  const renderTextField = ({
    field,
    label,
    placeholder,
    icon,
    keyboardType = "default",
    autoCapitalize = "sentences",
    maxLength,
  }: {
    field: StudentField;
    label: string;
    placeholder: string;
    icon: React.ReactNode;
    keyboardType?: "default" | "numeric" | "email-address";
    autoCapitalize?: "none" | "sentences" | "words" | "characters";
    maxLength?: number;
  }) => {
    const error = touched[field] ? errors[field] : undefined;

    return (
      <View style={styles.field}>
        <Text style={styles.fieldLabel}>{label}</Text>

        <View
          style={[
            styles.inputContainer,
            error && styles.inputError,
          ]}
        >
          {icon}

          <TextInput
            value={student[field]}
            onChangeText={(value) => updateStudent(field, value)}
            onBlur={() => handleFieldBlur(field)}
            placeholder={placeholder}
            placeholderTextColor={theme.textMuted}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            autoCorrect={false}
            maxLength={maxLength}
            selectionColor={theme.primary}
            style={styles.input}
          />
        </View>

        {!!error && (
          <Text style={styles.errorText}>{error}</Text>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.bg} />

      <View style={styles.topBar}>
        <Pressable
          onPress={handleBack}
          hitSlop={10}
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.pressed,
          ]}
        >
          <ChevronLeft
            size={23}
            color={theme.text}
            strokeWidth={2}
          />
        </Pressable>

        <Text style={styles.topBarHeading}>CREATE ACCOUNT</Text>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: step === 1 ? "50%" : "100%" },
            ]}
          />
        </View>

        <View style={styles.progressLabels}>
          <Text
            style={[
              styles.progressLabel,
              step === 1 && styles.progressLabelActive,
            ]}
          >
            Student details
          </Text>

          <Text
            style={[
              styles.progressLabel,
              step === 2 && styles.progressLabelActive,
            ]}
          >
            Face registration
          </Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {step === 1 ? (
            <View>
              <View style={styles.headingSection}>
                <Text style={styles.eyebrow}>STEP 01</Text>
                <Text style={styles.heading}>Student information</Text>
                <Text style={styles.description}>
                  Provide your personal and academic details.
                </Text>
              </View>

              <View style={styles.formSection}>
                <Text style={styles.sectionTitle}>Personal details</Text>

                {renderTextField({
                  field: "studentId",
                  label: "STUDENT ID",
                  placeholder: "000000-0000",
                  icon: <IdCard size={19} color={theme.textMuted} />,
                  keyboardType: "numeric",
                  autoCapitalize: "none",
                  maxLength: 11,
                })}

                {renderTextField({
                  field: "fullName",
                  label: "FULL NAME",
                  placeholder: "Enter your full name",
                  icon: <UserRound size={19} color={theme.textMuted} />,
                  autoCapitalize: "words",
                })}

                {renderTextField({
                  field: "email",
                  label: "EMAIL ADDRESS",
                  placeholder: "Enter your email address",
                  icon: <Mail size={19} color={theme.textMuted} />,
                  keyboardType: "email-address",
                  autoCapitalize: "none",
                })}
              </View>

              <View style={styles.formSection}>
                <Text style={styles.sectionTitle}>Academic details</Text>

                <BottomSheetSelector
                  label="COURSE / PROGRAM"
                  subtitle="Choose your course or academic program."
                  placeholder="Select your course"
                  value={student.course}
                  options={COURSES}
                  onSelect={(value) =>
                    selectStudentValue("course", value)
                  }
                  error={touched.course ? errors.course : undefined}
                  icon={
                    <GraduationCap
                      size={19}
                      color={theme.textMuted}
                    />
                  }
                />

                <View style={styles.field}>
                  <Text style={styles.fieldLabel}>YEAR LEVEL</Text>

                  <View style={styles.yearOptions}>
                    {YEAR_LEVELS.map((year) => {
                      const selected = student.yearLevel === year;
                      const hasError =
                        touched.yearLevel && !!errors.yearLevel;

                      return (
                        <Pressable
                          key={year}
                          onPress={() =>
                            selectStudentValue("yearLevel", year)
                          }
                          style={[
                            styles.yearChip,
                            selected && styles.yearChipSelected,
                            hasError && styles.yearChipError,
                          ]}
                        >
                          <Text
                            style={[
                              styles.yearChipText,
                              selected && styles.yearChipTextSelected,
                            ]}
                          >
                            {year}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>

                  {!!touched.yearLevel && !!errors.yearLevel && (
                    <Text style={styles.errorText}>
                      {errors.yearLevel}
                    </Text>
                  )}
                </View>

                <BottomSheetSelector
                  label="SECTION"
                  subtitle="Choose your assigned section."
                  placeholder="Select your section"
                  value={student.section}
                  options={SECTIONS}
                  onSelect={(value) =>
                    selectStudentValue("section", value)
                  }
                  error={touched.section ? errors.section : undefined}
                  icon={<IdCard size={19} color={theme.textMuted} />}
                />
              </View>

              <View style={styles.infoNotice}>
                <ShieldCheck size={17} color={theme.primary} />
                <Text style={styles.infoNoticeText}>
                  Make sure all information is correct before continuing.
                </Text>
              </View>

              <Pressable
                onPress={handleContinue}
                disabled={!isFormValid}
                style={({ pressed }) => [
                  styles.primaryButton,
                  !isFormValid && styles.disabledButton,
                  pressed && isFormValid && styles.pressedButton,
                ]}
              >
                <Text style={styles.primaryButtonText}>Continue</Text>
                <ArrowRight size={19} color={theme.text} />
              </Pressable>
            </View>
          ) : (
            <View>
              <View style={styles.headingSection}>
                <Text style={styles.eyebrow}>STEP 02</Text>
                <Text style={styles.heading}>Face registration</Text>
                <Text style={styles.description}>
                  Position your face inside the frame to begin.
                </Text>
              </View>

              <View style={styles.cameraCard}>
                <View style={styles.cameraHeader}>
                  <View style={styles.cameraStatus}>
                    <View style={styles.statusDot} />
                    <Text style={styles.cameraStatusText}>
                      CAMERA READY
                    </Text>
                  </View>

                  <Camera size={19} color={theme.textMuted} />
                </View>

                <View style={styles.cameraPreview}>
                  <View style={styles.cameraCornerTopLeft} />
                  <View style={styles.cameraCornerTopRight} />
                  <View style={styles.cameraCornerBottomLeft} />
                  <View style={styles.cameraCornerBottomRight} />

                  <View style={styles.facePlaceholder}>
                    <ScanFace
                      size={76}
                      color={theme.primary}
                      strokeWidth={1.1}
                    />
                  </View>

                  <View style={styles.scanLine} />

                  <Text style={styles.cameraPlaceholderText}>
                    CAMERA PREVIEW
                  </Text>
                </View>

                <View style={styles.cameraFooter}>
                  <ShieldCheck size={18} color={theme.primary} />
                  <Text style={styles.cameraFooterText}>
                    Keep your face visible and look directly at the camera.
                  </Text>
                </View>
              </View>

              <View style={styles.privacyNotice}>
                <ShieldCheck size={17} color={theme.primary} />
                <Text style={styles.infoNoticeText}>
                  Facial data will be used for identity verification and attendance.
                </Text>
              </View>

              <Pressable
                disabled
                style={[
                  styles.primaryButton,
                  styles.disabledButton,
                ]}
              >
                <Text style={styles.primaryButtonText}>
                  Start face registration
                </Text>
                <ScanFace size={19} color={theme.text} />
              </Pressable>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.bottomFooter}>
        <View style={styles.footerDivider} />

        <View style={styles.footerContent}>
          <ShieldCheck size={14} color={theme.textMuted} />
          <Text style={styles.footerText}>
            Secure student registration
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.bg,
  },
  topBar: {
    height: 66,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 22,
    paddingTop: 8,
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: 22,
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 13,
  },
  topBarHeading: {
    color: theme.textMuted,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
  },
  progressContainer: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  progressTrack: {
    height: 3,
    overflow: "hidden",
    backgroundColor: theme.elevated,
    borderRadius: 5,
  },
  progressFill: {
    height: "100%",
    backgroundColor: theme.primary,
    borderRadius: 5,
  },
  progressLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  progressLabel: {
    color: theme.textMuted,
    fontSize: 10,
    fontWeight: "600",
  },
  progressLabelActive: {
    color: theme.primary,
    fontWeight: "800",
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 30,
  },
  headingSection: {
    marginBottom: 27,
  },
  eyebrow: {
    marginBottom: 9,
    color: theme.primary,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.6,
  },
  heading: {
    color: theme.text,
    fontSize: 27,
    lineHeight: 34,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  description: {
    marginTop: 7,
    color: theme.textSub,
    fontSize: 12,
    lineHeight: 18,
  },
  formSection: {
    marginBottom: 23,
  },
  sectionTitle: {
    marginBottom: 16,
    color: theme.text,
    fontSize: 13,
    fontWeight: "800",
  },
  field: {
    marginBottom: 17,
  },
  fieldLabel: {
    marginBottom: 8,
    color: theme.textMuted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  inputContainer: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 15,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
  },
  input: {
    flex: 1,
    minWidth: 0,
    paddingVertical: Platform.OS === "ios" ? 14 : 10,
    color: theme.text,
    fontSize: 12,
    fontWeight: "500",
  },
  inputError: {
    borderColor: theme.error,
  },
  errorText: {
    marginTop: 6,
    color: theme.error,
    fontSize: 10,
    fontWeight: "500",
  },
  yearOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },
  yearChip: {
    flex: 1,
    minWidth: "21%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 7,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 11,
  },
  yearChipSelected: {
    backgroundColor: theme.accentLight,
    borderColor: theme.primaryDark,
  },
  yearChipError: {
    borderColor: theme.error,
  },
  yearChipText: {
    color: theme.textSub,
    fontSize: 10,
    fontWeight: "700",
  },
  yearChipTextSelected: {
    color: theme.accent,
  },
  infoNotice: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 22,
    padding: 13,
    backgroundColor: theme.accentLight,
    borderWidth: 1,
    borderColor: theme.borderAccent,
    borderRadius: 12,
  },
  infoNoticeText: {
    flex: 1,
    color: theme.textSub,
    fontSize: 10,
    lineHeight: 16,
  },
  primaryButton: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingHorizontal: 16,
    backgroundColor: theme.primaryDark,
    borderRadius: 13,
  },
  primaryButtonText: {
    color: theme.text,
    fontSize: 13,
    fontWeight: "800",
  },
  disabledButton: {
    backgroundColor: theme.elevated,
    opacity: 0.65,
  },
  pressedButton: {
    backgroundColor: theme.primary,
    opacity: 0.9,
  },
  pressed: {
    opacity: 0.7,
  },
  cameraCard: {
    marginBottom: 23,
    padding: 14,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 16,
  },
  cameraHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },
  cameraStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statusDot: {
    width: 7,
    height: 7,
    backgroundColor: theme.success,
    borderRadius: 5,
  },
  cameraStatusText: {
    color: theme.textMuted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  cameraPreview: {
    height: 250,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    backgroundColor: theme.bg,
    borderRadius: 12,
  },
  facePlaceholder: {
    width: 155,
    height: 190,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: theme.borderAccent,
    borderRadius: 80,
  },
  scanLine: {
    position: "absolute",
    top: "50%",
    left: "15%",
    right: "15%",
    height: 1,
    backgroundColor: theme.primary,
    opacity: 0.65,
  },
  cameraCornerTopLeft: {
    position: "absolute",
    top: 17,
    left: 17,
    width: 23,
    height: 23,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: theme.primary,
    borderTopLeftRadius: 6,
  },
  cameraCornerTopRight: {
    position: "absolute",
    top: 17,
    right: 17,
    width: 23,
    height: 23,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: theme.primary,
    borderTopRightRadius: 6,
  },
  cameraCornerBottomLeft: {
    position: "absolute",
    bottom: 17,
    left: 17,
    width: 23,
    height: 23,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderColor: theme.primary,
    borderBottomLeftRadius: 6,
  },
  cameraCornerBottomRight: {
    position: "absolute",
    bottom: 17,
    right: 17,
    width: 23,
    height: 23,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderColor: theme.primary,
    borderBottomRightRadius: 6,
  },
  cameraPlaceholderText: {
    position: "absolute",
    bottom: 13,
    color: theme.textMuted,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.3,
  },
  cameraFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 13,
  },
  cameraFooterText: {
    flex: 1,
    color: theme.textSub,
    fontSize: 10,
    lineHeight: 16,
  },
  privacyNotice: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 22,
    padding: 13,
    backgroundColor: theme.accentLight,
    borderWidth: 1,
    borderColor: theme.borderAccent,
    borderRadius: 12,
  },
  bottomFooter: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 8,
  },
  footerDivider: {
    height: 1,
    marginBottom: 13,
    backgroundColor: theme.border,
  },
  footerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  footerText: {
    color: theme.textMuted,
    fontSize: 10,
    fontWeight: "600",
  },
});
