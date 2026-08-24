import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../../components/BackButton";
import ActionSheet from "../../components/ActionSheet";
import Alert from "../../components/Alert";
import CountryFlag from "../../components/CountryFlag";
import chevronLeft from "../../assets/imgs/home/chevron-left.svg";
import profileImg from "../../assets/imgs/home/profile.png";
import { useAuth } from "../../context/AuthContext";

function MyPage() {
  const [showMenu, setShowMenu] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showWithdrawConfirm, setShowWithdrawConfirm] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/onboarding/1");
  };

  // TODO: 회원 탈퇴 API 연동 (docs/api에 탈퇴 엔드포인트 아직 없음)
  const handleWithdraw = () => {
    setShowWithdrawConfirm(false);
  };

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <BackButton className="absolute left-4 top-13.75" />

      <div className="absolute left-4 top-36.25 w-89.5 flex items-center justify-between">
        <div className="flex gap-4 items-center">
          <div className="relative shrink-0 size-15">
            <img
              src={profileImg}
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

      <div className="absolute left-4 top-59.5 w-89.5 flex flex-col items-center bg-white rounded-[1.625rem] overflow-hidden">
        <button
          type="button"
          onClick={() => navigate("/mypage/country")}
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
      </div>

      <div className="absolute left-4 top-191.5 w-89.5 flex items-center justify-between">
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
            onClick={() => setShowMenu(false)}
            className="absolute inset-0"
          />
          <ActionSheet
            instant
            buttons={[
              {
                label: "사진 업로드",
                variant: "default",
                // TODO: 프로필 사진 업로드 기능 연동
                onClick: () => setShowMenu(false),
              },
              {
                label: "닉네임 변경",
                variant: "default",
                // TODO: 닉네임 변경 화면 연동
                onClick: () => setShowMenu(false),
              },
              {
                label: "취소",
                variant: "destructive",
                onClick: () => setShowMenu(false),
              },
            ]}
          />
        </>
      )}
    </div>
  );
}

export default MyPage;
