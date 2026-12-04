import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ActionSheet from "../../shared/components/ActionSheet";
import { Login } from "../../features/auth";
import type { StudentVerificationStatus } from "../../shared/api/types";
import type { SocialLoginResult } from "../../shared/api/auth";
import { ROUTES } from "../../shared/lib/routes";

// nextStep만 보면 프로필 미완성일 때 인증을 이미 제출했어도 /verify로 가서 재제출(409)에 막힘.
// 승인 대기여도 홈은 쓸 수 있으므로 제출 이력이 있으면 홈으로 보냄
function routeForVerificationStatus(status: StudentVerificationStatus): string {
  switch (status) {
    case "PENDING":
    case "APPROVED":
      return ROUTES.home;
    default:
      return ROUTES.verify;
  }
}

function Onboarding8() {
  const { t } = useTranslation();
  const location = useLocation();
  // 온보딩 건너뛰기로 들어오면 버튼 시트 없이 로그인 화면부터 보여줌
  const skipped = location.state?.showLogin === true;
  const [exiting, setExiting] = useState(skipped);
  const [showLogin, setShowLogin] = useState(skipped);
  const [returning, setReturning] = useState(false);
  const navigate = useNavigate();

  const handleShowLogin = () => {
    setExiting(true);
    setTimeout(() => setShowLogin(true), 400);
  };

  // "돌아가기"는 온보딩 1단계부터 다시 보여줌
  const handleRestart = () => {
    setExiting(true);
    setTimeout(() => navigate(ROUTES.onboarding(1)), 400);
  };

  const handleBackFromLogin = () => {
    setShowLogin(false);
    setExiting(false);
    setReturning(true);
  };

  // replace로 이동해 로그인 후 뒤로가기로 로그인 화면에 돌아오지 않게 함
  const handleLoginSuccess = (result: SocialLoginResult) => {
    navigate(routeForVerificationStatus(result.user.studentVerificationStatus), {
      replace: true,
    });
  };

  return (
    <>
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          left: "-9.4375rem",
          top: "-0.25rem",
          width: "43.25rem",
          height: "43.25rem",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(200,230,255,0.2) 40%, transparent 70%)",
        }}
      />

      <p className="text8-appear absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        {t("onboarding.joinUs")}
      </p>

      <ActionSheet
        animationDelay={returning ? "0s" : "3.1s"}
        exiting={exiting}
        buttons={[
          {
            label: t("onboarding.loginAndApply"),
            onClick: handleShowLogin,
            variant: "primary",
          },
          { label: t("common.goBack"), onClick: handleRestart },
        ]}
      />

      {showLogin && (
        <Login
          onBack={handleBackFromLogin}
          onGoogleLogin={handleLoginSuccess}
          onAppleLogin={handleLoginSuccess}
          googleLabel={t("auth.googleLogin")}
          titleLines={[t("auth.loginTitle1"), t("auth.loginTitleCommunity2")]}
          showAppleLogin
        />
      )}
    </>
  );
}

export default Onboarding8;
