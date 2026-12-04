import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Alert from "../../../shared/components/Alert";
import { useAuth } from "../../../shared/hooks/useAuth";
import { useToast } from "../../../shared/hooks/useToast";
import { ApiError } from "../../../shared/api";
import { ROUTES } from "../../../shared/lib/routes";
import { useDeleteAccount } from "../hooks/useDeleteAccount";

// 확인 창의 배경이 화면 전체를 덮도록 Fragment로 페이지 바로 아래에 그림
function AccountActions() {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const deleteAccount = useDeleteAccount();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showWithdrawConfirm, setShowWithdrawConfirm] = useState(false);

  const handleLogout = () => {
    logout();
    navigate(ROUTES.onboarding(1), { replace: true });
  };

  const handleWithdraw = async () => {
    setShowWithdrawConfirm(false);
    try {
      await deleteAccount.mutateAsync();
      logout();
      navigate(ROUTES.onboarding(1), { replace: true });
    } catch (error) {
      showToast(
        error instanceof ApiError &&
          error.code === "ADMIN_ACCOUNT_DELETION_NOT_ALLOWED"
          ? t("mypage.adminCannotWithdraw")
          : t("mypage.withdrawFailed"),
      );
    }
  };

  return (
    <>
      <div className="absolute inset-x-4 bottom-[max(2.5rem,calc(env(safe-area-inset-bottom)+1rem))] flex items-center justify-between">
        <button
          type="button"
          onClick={() => setShowWithdrawConfirm(true)}
          className="flex h-10 w-35 items-center justify-center p-2.5"
        >
          <span className="text-label-1 text-gray-60">{t("mypage.withdraw")}</span>
        </button>
        <div className="h-3 w-0.5 bg-gray-40" />
        <button
          type="button"
          onClick={() => setShowLogoutConfirm(true)}
          className="flex h-10 w-35 items-center justify-center p-2.5"
        >
          <span className="text-label-1 text-gray-60">{t("mypage.logout")}</span>
        </button>
      </div>

      {showLogoutConfirm && (
        <div className="absolute inset-0 z-10">
          <button
            type="button"
            aria-label={t("common.close")}
            onClick={() => setShowLogoutConfirm(false)}
            className="absolute inset-0"
          />
          <Alert
            title={t("mypage.logoutTitle")}
            buttons={[
              {
                label: t("common.cancel"),
                variant: "neutral",
                onClick: () => setShowLogoutConfirm(false),
              },
              {
                label: t("mypage.logoutConfirm"),
                variant: "primary",
                onClick: handleLogout,
              },
            ]}
          />
        </div>
      )}

      {showWithdrawConfirm && (
        <div className="absolute inset-0 z-10">
          <button
            type="button"
            aria-label={t("common.close")}
            onClick={() => setShowWithdrawConfirm(false)}
            className="absolute inset-0"
          />
          <Alert
            title={t("mypage.withdrawTitle")}
            description={t("mypage.withdrawDescription")}
            buttons={[
              {
                label: t("mypage.withdraw"),
                variant: "neutral",
                onClick: handleWithdraw,
              },
              {
                label: t("mypage.stay"),
                variant: "primary",
                onClick: () => setShowWithdrawConfirm(false),
              },
            ]}
          />
        </div>
      )}
    </>
  );
}

export default AccountActions;
