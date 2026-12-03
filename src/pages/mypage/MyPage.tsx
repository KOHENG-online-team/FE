import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import BackButton from "../../shared/components/BackButton";
import ActionSheet from "../../shared/components/ActionSheet";
import Alert from "../../shared/components/Alert";
import CountryFlag from "../../shared/components/CountryFlag";
import { useToast } from "../../shared/hooks/useToast";
import chevronLeft from "../../assets/imgs/home/chevron-left.svg";
import defaultProfileImg from "../../assets/imgs/common/default-profile.svg";
import { useAuth } from "../../shared/hooks/useAuth";
import { ApiError } from "../../shared/api";
import { useDeleteAccount } from "../../features/mypage/hooks/useDeleteAccount";
import { useUpdateProfile } from "../../features/mypage/hooks/useUpdateProfile";
import { useUploadProfileImage } from "../../features/mypage/hooks/useUploadProfileImage";
import { ROUTES } from "../../shared/lib/routes";

function MyPage() {
  const [showMenu, setShowMenu] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showWithdrawConfirm, setShowWithdrawConfirm] = useState(false);
  const [editingNickname, setEditingNickname] = useState(false);
  const [nicknameInput, setNicknameInput] = useState("");
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const { user, logout, refreshUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const deleteAccount = useDeleteAccount();
  const updateProfile = useUpdateProfile();
  const uploadProfileImage = useUploadProfileImage();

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

  const handlePhotoUpload = () => {
    setShowMenu(false);
    photoInputRef.current?.click();
  };

  const handlePhotoChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    setPreviewPhoto(previewUrl);

    try {
      await uploadProfileImage.mutateAsync(file);
    } catch (error) {
      if (error instanceof ApiError) {
        showToast(
          error.status === 400
            ? t("mypage.photoFormat")
            : error.status === 413
              ? t("mypage.photoTooLarge")
              : t("common.uploadFailed"),
        );
      }
    } finally {
      URL.revokeObjectURL(previewUrl);
      setPreviewPhoto(null);
    }
  };

  const closeMenu = () => {
    setShowMenu(false);
    setEditingNickname(false);
  };

  const handleSaveNickname = async () => {
    setEditingNickname(false);
    const trimmed = nicknameInput.trim();
    if (!trimmed || trimmed === user?.name) return;
    try {
      await updateProfile.mutateAsync({ name: trimmed });
    } catch {
      showToast(t("mypage.nicknameFailed"));
    }
  };

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handlePhotoChange}
      />

      <BackButton className="absolute left-4 top-13.75" />

      <div className="absolute inset-x-4 top-36.25 flex items-center justify-between">
        <div className="flex gap-4 items-center">
          <div className="relative shrink-0 size-15">
            <img
              src={previewPhoto ?? user?.profileImageUrl ?? defaultProfileImg}
              alt=""
              className="absolute inset-0 size-full rounded-full object-cover"
            />
            <CountryFlag
              nationalityCode={user?.nationalityCode ?? null}
              size={24}
              className="absolute left-9 top-9"
            />
          </div>
          <p className="text-body font-medium text-gray-80">
            {user?.name || t("common.nameNotSet")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowMenu(true)}
          className="text-label-1 font-normal text-gray-70 underline"
        >
          {t("mypage.edit")}
        </button>
      </div>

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
        <>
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
        </>
      )}

      {showWithdrawConfirm && (
        <>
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
        </>
      )}

      {showMenu && (
        <>
          <button
            type="button"
            aria-label={t("common.close")}
            onClick={closeMenu}
            className="absolute inset-0"
          />
          <ActionSheet
            instant
            buttons={[
              {
                label: t("mypage.uploadPhoto"),
                variant: "default",
                onClick: handlePhotoUpload,
              },
              editingNickname
                ? {
                    label: t("mypage.changeNickname"),
                    renderCustom: () => (
                      <input
                        autoFocus
                        value={nicknameInput}
                        onChange={(e) => setNicknameInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") e.currentTarget.blur();
                        }}
                        onBlur={handleSaveNickname}
                        placeholder={t("mypage.nicknamePlaceholder")}
                        className="h-[3rem] w-full rounded-full bg-[rgba(120,120,128,0.16)] text-body font-medium text-black text-center px-4 outline-none"
                      />
                    ),
                  }
                : {
                    label: t("mypage.changeNickname"),
                    variant: "default",
                    onClick: () => {
                      setNicknameInput(user?.name ?? "");
                      setEditingNickname(true);
                    },
                  },
              {
                label: t("common.cancel"),
                variant: "destructive",
                onClick: closeMenu,
              },
            ]}
          />
        </>
      )}
    </div>
  );
}

export default MyPage;
