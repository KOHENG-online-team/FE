import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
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
      showToast("학교 인증이 완료된 상태입니다.");
      return;
    }
    if (status === "PENDING") {
      showToast("학교 인증 승인 대기중입니다.");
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
          ? "운영자 계정은 탈퇴할 수 없습니다."
          : "탈퇴에 실패했습니다.",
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
            ? "JPEG, PNG, WebP 형식의 이미지만 업로드할 수 있습니다."
            : error.status === 413
              ? "이미지 용량이 너무 큽니다."
              : "업로드에 실패했습니다.",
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
      showToast("닉네임 변경에 실패했습니다.");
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
          <p className="text-[1rem] font-medium text-gray-80">
            {user?.name || "이름 미설정"}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowMenu(true)}
          className="text-[0.875rem] font-normal text-gray-70 underline"
        >
          편집
        </button>
      </div>

      <div className="absolute inset-x-4 top-59.5 flex flex-col items-center bg-white rounded-[1.625rem] overflow-hidden">
        <button
          type="button"
          onClick={() => navigate(ROUTES.countrySelect)}
          className="flex h-13 items-center justify-between w-full px-4"
        >
          <span className="text-[1.0625rem] text-black">국가/ 언어 선택</span>
          <span className="flex items-center gap-4">
            <span className="text-[1.0625rem] text-black/60">
              {user?.nationalityName || "국가 미선택"}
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
          <span className="text-[1.0625rem] text-black">학교 인증</span>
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
          <span className="text-[0.875rem] text-gray-60">탈퇴하기</span>
        </button>
        <div className="h-3 w-0.5 bg-gray-40" />
        <button
          type="button"
          onClick={() => setShowLogoutConfirm(true)}
          className="flex h-10 w-35 items-center justify-center p-2.5"
        >
          <span className="text-[0.875rem] text-gray-60">로그아웃</span>
        </button>
      </div>

      {showLogoutConfirm && (
        <>
          <button
            type="button"
            aria-label="닫기"
            onClick={() => setShowLogoutConfirm(false)}
            className="absolute inset-0"
          />
          <Alert
            title="로그아웃을 하시겠어요?"
            buttons={[
              {
                label: "취소",
                variant: "neutral",
                onClick: () => setShowLogoutConfirm(false),
              },
              {
                label: "로그아웃하기",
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
            aria-label="닫기"
            onClick={() => setShowWithdrawConfirm(false)}
            className="absolute inset-0"
          />
          <Alert
            title="탈퇴를 하시겠어요?"
            description="탈퇴 시 계정 정보 및 데이터가 삭제되어 복구가 불가해요"
            buttons={[
              {
                label: "탈퇴하기",
                variant: "neutral",
                onClick: handleWithdraw,
              },
              {
                label: "더 쓸게요",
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
            aria-label="닫기"
            onClick={closeMenu}
            className="absolute inset-0"
          />
          <ActionSheet
            instant
            buttons={[
              {
                label: "사진 업로드",
                variant: "default",
                onClick: handlePhotoUpload,
              },
              editingNickname
                ? {
                    label: "닉네임 변경",
                    renderCustom: () => (
                      <input
                        autoFocus
                        value={nicknameInput}
                        onChange={(e) => setNicknameInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") e.currentTarget.blur();
                        }}
                        onBlur={handleSaveNickname}
                        placeholder="닉네임을 입력해주세요"
                        className="h-[3rem] w-full rounded-full bg-[rgba(120,120,128,0.16)] text-[1.0625rem] font-medium text-black text-center px-4 outline-none"
                      />
                    ),
                  }
                : {
                    label: "닉네임 변경",
                    variant: "default",
                    onClick: () => {
                      setNicknameInput(user?.name ?? "");
                      setEditingNickname(true);
                    },
                  },
              {
                label: "취소",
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
