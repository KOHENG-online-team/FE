import { request } from "./client";
import type { ContactMethodInput } from "./auth";
import type {
  AppLanguage,
  BlockedUser,
  EnrollmentStatus,
  LanguageLevel,
  PaginatedResult,
  PublicUser,
  ResidenceType,
  StudentType,
  StudentVerificationEvidenceType,
  StudentVerificationStatus,
  UserNextStep,
} from "./types";

export interface UpdateProfileInput {
  name?: string;
  nationalityCode?: string;
  department?: string;
  schoolName?: string;
  studentType?: StudentType;
  enrollmentStatus?: EnrollmentStatus;
  admissionYear?: number;
  admissionMonth?: number;
  interestTags?: string[];
  languages?: string[];
  selectedLanguage?: AppLanguage;
}

export interface UpdateOnboardingInput {
  hasSeenIntro?: boolean;
  residenceType?: ResidenceType;
  residenceOtherText?: string;
  koreanLevel?: LanguageLevel;
  englishLevel?: LanguageLevel;
}

export interface StudentVerification {
  id: string;
  userId: string;
  evidenceType: StudentVerificationEvidenceType;
  evidenceImageUrl: string;
  status: StudentVerificationStatus;
  reviewNote: string | null;
  createdAt: string;
  updatedAt: string;
}

export type SubmitStudentVerificationResult = StudentVerification & {
  nextStep: UserNextStep;
};

export function getMe(): Promise<PublicUser> {
  return request("/users/me");
}

export function updateProfile(
  input: UpdateProfileInput,
): Promise<PublicUser> {
  return request("/users/me", { method: "PATCH", body: input });
}

export function uploadProfileImage(image: File): Promise<PublicUser> {
  const formData = new FormData();
  formData.append("image", image);
  return request("/users/me/profile-image", {
    method: "PATCH",
    body: formData,
  });
}

// 응답 형식이 명세에 없어 내 정보는 호출하는 쪽에서 다시 조회
export function deleteProfileImage(): Promise<unknown> {
  return request("/users/me/profile-image", { method: "DELETE" });
}

export function deleteAccount(): Promise<{ deleted: boolean }> {
  return request("/users/me", { method: "DELETE" });
}

export function replaceContactMethods(
  contactMethods: ContactMethodInput[],
): Promise<PublicUser> {
  return request("/users/me/contact-methods", {
    method: "PUT",
    body: { contactMethods },
  });
}

export function updateOnboarding(
  input: UpdateOnboardingInput,
): Promise<PublicUser> {
  return request("/users/me/onboarding", { method: "PATCH", body: input });
}

export function submitStudentVerification(
  evidenceType: StudentVerificationEvidenceType,
  image: File,
): Promise<SubmitStudentVerificationResult> {
  const formData = new FormData();
  formData.append("evidenceType", evidenceType);
  formData.append("image", image);
  return request("/users/me/student-verifications", {
    method: "POST",
    body: formData,
  });
}

export function blockUser(userId: string): Promise<{ blocked: true }> {
  return request(`/users/me/blocks/${userId}`, { method: "POST" });
}

export function unblockUser(userId: string): Promise<{ blocked: false }> {
  return request(`/users/me/blocks/${userId}`, { method: "DELETE" });
}

export function getBlockedUsers(
  page: number,
  limit: number,
): Promise<PaginatedResult<BlockedUser>> {
  return request("/users/me/blocks", { query: { page, limit } });
}
