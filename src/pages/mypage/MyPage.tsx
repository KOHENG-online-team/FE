import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import BackButton from "../../shared/components/BackButton";
import { useToast } from "../../shared/hooks/useToast";
import { useAuth } from "../../shared/hooks/useAuth";
import chevronLeft from "../../assets/imgs/home/chevron-left.svg";
import ProfileSection from "../../features/mypage/components/ProfileSection";
import AccountActions from "../../features/mypage/components/AccountActions";
import { ROUTES } from "../../shared/lib/routes";

function MyPage() {
  const { user, refreshUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { t } = useTranslation();

  // 앱을 켜둔 사이 관리자가 학교 인증을 승인/반려했을 수 있어 진입 시 최신 상태로 갱신
  useEffect(() => {
    refreshUser().catch(() => {});
  }, [refreshUser]);

  // 한 번도 안 올렸거나 반려된 경우만 제출 가능 (백엔드도 대기/승인 상태 제출은 409로 막음)
  const handleSchoolVerify = () => {
    const status = user?.studentVerificationStatus;
    if (status === "APPROVED") {
      showToast(t("mypage.alreadyVerified"));
      return;
    }
    if (status === "PENDING") {
      showToast(t("mypage.verificationPending"));
      return;
    }
    navigate(ROUTES.verify);
  };

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <BackButton className="absolute left-4 top-13.75" />

      <ProfileSection />

      <div className="absolute inset-x-4 top-59.5 flex flex-col items-center bg-white rounded-[1.625rem] overflow-hidden">
        <button
          type="button"
          onClick={() => navigate(ROUTES.countrySelect)}
          className="flex h-13 items-center justify-between w-full px-4"
        >
          <span className="text-body text-black">{t("mypage.countryLanguage")}</span>
          <span className="flex items-center gap-4">
            <span className="text-body text-black/60">
              {user?.nationalityName || t("mypage.countryNotSelected")}
            </span>
            <img
              src={chevronLeft}
              alt=""
              className="size-3.5 -scale-x-100 opacity-30"
            />
          </span>
        </button>
        <div className="h-px self-stretch mx-4 bg-gray-30" />
        {/* 온보딩에서 가입만 하고 나간 사용자가 학교 인증을 다시 찾을 수 있도록 추가 */}
        <button
          type="button"
          onClick={handleSchoolVerify}
          className="flex h-13 items-center justify-between w-full px-4"
        >
          <span className="text-body text-black">{t("mypage.schoolVerification")}</span>
          <img
            src={chevronLeft}
            alt=""
            className="size-3.5 -scale-x-100 opacity-30"
          />
        </button>
      </div>

      <AccountActions />
    </div>
  );
}

export default MyPage;
