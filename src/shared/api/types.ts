export type AppLanguage = "ko" | "en" | "zh";
export type UserRole = "USER" | "ADMIN";
export type AuthProvider = "GOOGLE" | "APPLE";
export type ContactMethodType =
  | "PHONE"
  | "KAKAO"
  | "INSTAGRAM"
  | "WECHAT"
  | "OTHER";
export type StudentType = "INTERNATIONAL" | "KOREAN";
export type EnrollmentStatus =
  | "UNDERGRADUATE"
  | "GRADUATE"
  | "LANGUAGE_TRAINEE"
  | "EXCHANGE_STUDENT"
  | "OTHER";
export type StudentVerificationStatus =
  | "NOT_SUBMITTED"
  | "PENDING"
  | "APPROVED"
  | "REJECTED";
export type UserNextStep =
  | "SCHOOL_VERIFICATION"
  | "PROFILE"
  | "VERIFICATION_PENDING"
  | "COMPLETE";
export type ResidenceType =
  | "EXCHANGE"
  | "LANGUAGE"
  | "DEGREE"
  | "KOREAN_STUDENT"
  | "OTHER";
export type LanguageLevel =
  | "NONE"
  | "BEGINNER"
  | "INTERMEDIATE"
  | "ADVANCED"
  | "NATIVE";
export type StudentVerificationEvidenceType =
  | "ENROLLMENT_OR_ADMISSION_CERTIFICATE"
  | "LIBRARY_APP_SCREENSHOT"
  | "JBNU_APP_SCREENSHOT";
export type MeetupStatus = "DRAFT" | "PUBLISHED" | "CANCELLED" | "COMPLETED";
export type ApplicationStatus =
  | "PENDING_DEPOSIT"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED";
export type AttendanceStatus = "ATTENDED" | "NO_SHOW";
export type AttendanceSource = "APPLICATION" | "MANUAL";

export interface ContactMethod {
  id: string;
  type: ContactMethodType;
  appName: string | null;
  value: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface OnboardingProfile {
  id: string;
  userId: string;
  hasSeenIntro: boolean;
  residenceType: ResidenceType | null;
  residenceOtherText: string | null;
  koreanLevel: LanguageLevel | null;
  englishLevel: LanguageLevel | null;
  createdAt: string;
  updatedAt: string;
}

/** ApiError.code로 내려오는 기능 잠금/충돌 에러 코드 (common.md, users.md, community.md 참고) */
export type FeatureLockErrorCode =
  | "SCHOOL_VERIFICATION_REQUIRED"
  | "PROFILE_INCOMPLETE"
  | "STUDENT_VERIFICATION_ALREADY_PENDING"
  | "STUDENT_VERIFICATION_ALREADY_APPROVED"
  | "OBJECT_STORAGE_UPLOAD_FAILED"
  | "OBJECT_STORAGE_NOT_CONFIGURED";

export interface PaginatedResult<T> {
  items: T[];
  page: number;
  limit: number;
  total: number;
}

export interface BlockedUser {
  user: {
    id: string;
    name: string;
    profileImageUrl: string | null;
  };
  createdAt: string;
}

export interface Country {
  code: string;
  name: string;
  nameKo: string;
}

export interface PublicUser {
  id: string;
  email: string;
  name: string | null;
  profileImageUrl: string | null;
  nationalityCode: string | null;
  nationalityName: string | null;
  schoolName: string | null;
  department: string | null;
  studentType: StudentType | null;
  enrollmentStatus: EnrollmentStatus | null;
  admissionYear: number | null;
  admissionMonth: number | null;
  interestTags: string[];
  languages: string[];
  selectedLanguage: AppLanguage;
  profileComplete: boolean;
  nextStep: UserNextStep;
  role: UserRole;
  emailVerifiedAt: string | null;
  studentVerificationStatus: StudentVerificationStatus;
  schoolVerifiedAt: string | null;
  contactMethods: ContactMethod[];
  onboardingProfile: OnboardingProfile | null;
  createdAt: string;
  updatedAt: string;
}
