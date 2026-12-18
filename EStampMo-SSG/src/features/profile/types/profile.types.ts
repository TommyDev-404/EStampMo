export interface StudentProfile {
  fullName: string;
  studentId: string;
  email: string;
  course: string;
  yearLevel: string;
  section: string;
}

export interface ProfileErrors {
  fullName?: string;
  email?: string;
  course?: string;
  yearLevel?: string;
  section?: string;
}

export interface ProfileFieldProps {
  label: string;
  value: string;
  placeholder: string;
  editable?: boolean;
  error?: string;
  onChangeText?: (value: string) => void;
}

export interface ProfileHeaderProps {
  fullName: string;
  studentId: string;
}

export interface PersonalInformationProps {
  fullName: string;
  studentId: string;
  email: string;
  errors?: ProfileErrors;
  onFullNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
}

export interface AcademicInformationProps {
  course: string;
  yearLevel: string;
  section: string;
  courses: string[];
  yearLevels: string[];
  sections: string[];
  errors?: ProfileErrors;
  onCourseChange: (value: string) => void;
  onYearLevelChange: (value: string) => void;
  onSectionChange: (value: string) => void;
}

export interface MyProfileScreenProps {
  profile: StudentProfile;
  courses: string[];
  yearLevels: string[];
  sections: string[];
  errors?: ProfileErrors;
  saving?: boolean;
  onFullNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onCourseChange: (value: string) => void;
  onYearLevelChange: (value: string) => void;
  onSectionChange: (value: string) => void;
  onSave: () => void;
}