import i18n from "i18next";
import { ApiError } from "../../shared/api";

export function getFeatureLockedMessage(
  error: unknown,
  fallback: string,
  notFoundMessage?: string,
): string {
  if (error instanceof ApiError) {
    if (error.code === "SCHOOL_VERIFICATION_REQUIRED")
      return i18n.t("common.schoolVerificationRequired");
    if (error.code === "PROFILE_INCOMPLETE")
      return i18n.t("common.profileIncomplete");
    if (error.status === 404 && notFoundMessage) return notFoundMessage;
  }
  return fallback;
}
