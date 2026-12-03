import { useRef, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import BackButton from "../../shared/components/BackButton";
import GlassButton from "../../shared/components/GlassButton";
import { useToast } from "../../shared/hooks/useToast";
import { ApiError } from "../../shared/api";
import { useSubmitStudentVerification } from "../../features/auth";
import { useAuth } from "../../shared/hooks/useAuth";
import { ROUTES } from "../../shared/lib/routes";

const EVIDENCE_TYPE = "ENROLLMENT_OR_ADMISSION_CERTIFICATE";
const MAX_FILE_SIZE = 5 * 1024 * 1024;

function SchoolVerify() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { refreshUser } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const submitVerification = useSubmitStudentVerification();
  const submitting = submitVerification.isPending;

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showToast(t("auth.imageOnly"));
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      showToast(t("auth.imageTooLarge"));
      return;
    }

    try {
      await submitVerification.mutateAsync({
        evidenceType: EVIDENCE_TYPE,
        image: file,
      });
      navigate(ROUTES.verifyComplete);
    } catch (error) {
      // 이미 제출(승인대기)했거나 승인된 계정은 에러로 막지 않고 최신 상태로 갱신 후 홈으로 보냄
      if (
        error instanceof ApiError &&
        (error.code === "STUDENT_VERIFICATION_ALREADY_PENDING" ||
          error.code === "STUDENT_VERIFICATION_ALREADY_APPROVED")
      ) {
        await refreshUser().catch(() => {});
        showToast(
          error.code === "STUDENT_VERIFICATION_ALREADY_PENDING"
            ? t("auth.alreadyPending")
            : t("auth.alreadyApproved"),
        );
        navigate(ROUTES.home, { replace: true });
        return;
      }

      let message = t("common.uploadFailed");
      if (error instanceof ApiError) {
        if (error.status === 400) {
          message = t("auth.imageOnly");
        } else if (error.status === 413) {
          message = t("auth.imageTooLarge");
        }
      }
      showToast(message);
    }
  }

  return (
    <div className="absolute inset-0 z-30 bg-gray-10 overflow-hidden">
      <BackButton className="absolute left-4 top-13.75" />

      <div className="absolute left-4 top-35.75 flex flex-col gap-3.5">
        <div className="flex flex-col text-title-2 font-bold text-gray-90 whitespace-nowrap">
          <p>{t("auth.verifyTitle1")}</p>
          <p>{t("auth.verifyTitle2")}</p>
        </div>
        <div className="flex flex-col text-headline-3 font-medium text-gray-70 whitespace-nowrap">
          <p>{t("auth.verifyDescription1")}</p>
          <p>{t("auth.verifyDescription2")}</p>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      <GlassButton
        label={submitting ? t("auth.uploading") : t("auth.uploadPhoto")}
        onClick={() => !submitting && fileInputRef.current?.click()}
        className="absolute left-4 right-4 bottom-[max(3rem,calc(env(safe-area-inset-bottom)+1rem))] h-12"
      />
    </div>
  );
}

export default SchoolVerify;
