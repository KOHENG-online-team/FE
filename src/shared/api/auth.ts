import { request } from "./client";
import { clearAccessToken, setAccessToken } from "./token";
import type {
  AppLanguage,
  AuthProvider,
  ContactMethodType,
  EnrollmentStatus,
  PublicUser,
  StudentType,
  UserNextStep,
} from "./types";

export interface ContactMethodInput {
  type: ContactMethodType;
  appName?: string;
  value: string;
}

export interface SignupInput {
  email: string;
  password: string;
  selectedLanguage?: AppLanguage;
  name?: string;
  nationalityCode?: string;
  schoolName?: string;
  department?: string;
  studentType?: StudentType;
  enrollmentStatus?: EnrollmentStatus;
  admissionYear?: number;
  admissionMonth?: number;
  interestTags?: string[];
  languages?: string[];
  contactMethods?: ContactMethodInput[];
}

export interface AuthResult {
  accessToken: string;
  user: PublicUser;
  nextStep: UserNextStep;
}

export interface SignupResult extends AuthResult {
  emailVerificationRequired: boolean;
  devVerificationToken?: string;
}

export interface SocialLoginResult extends AuthResult {
  provider: AuthProvider;
  isNewUser: boolean;
}

export interface SocialLoginInput {
  identityToken: string;
  nonce?: string;
  /** 최초 가입 시 초기 프로필로 저장되는 SocialLoginDto 필드들 (name, nationalityCode 등) */
  [key: string]: unknown;
}

export async function signup(input: SignupInput): Promise<SignupResult> {
  const result = await request<SignupResult>("/auth/signup", {
    method: "POST",
    body: input,
    auth: false,
  });
  setAccessToken(result.accessToken);
  return result;
}

export async function login(
  email: string,
  password: string,
): Promise<AuthResult> {
  const result = await request<AuthResult>("/auth/login", {
    method: "POST",
    body: { email, password },
    auth: false,
  });
  setAccessToken(result.accessToken);
  return result;
}

export async function loginWithGoogle(
  input: SocialLoginInput,
): Promise<SocialLoginResult> {
  const result = await request<SocialLoginResult>("/auth/social/google", {
    method: "POST",
    body: input,
    auth: false,
  });
  setAccessToken(result.accessToken);
  return result;
}

export async function loginWithApple(
  input: SocialLoginInput,
): Promise<SocialLoginResult> {
  const result = await request<SocialLoginResult>("/auth/social/apple", {
    method: "POST",
    body: input,
    auth: false,
  });
  setAccessToken(result.accessToken);
  return result;
}

export function verifyEmail(
  token: string,
): Promise<{ verified: boolean; user: PublicUser }> {
  return request("/auth/email/verify", {
    method: "POST",
    body: { token },
    auth: false,
  });
}

export function resendVerificationEmail(
  email: string,
): Promise<{ sent: boolean; alreadyVerified?: boolean }> {
  return request("/auth/email/resend", {
    method: "POST",
    body: { email },
    auth: false,
  });
}

export function logout(): void {
  clearAccessToken();
}
