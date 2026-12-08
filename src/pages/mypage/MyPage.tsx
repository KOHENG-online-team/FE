import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SubGnb from "../../shared/components/SubGnb";
import { useToast } from "../../shared/hooks/useToast";
import { useAuth } from "../../shared/hooks/useAuth";
import type { StudentVerificationStatus } from "../../shared/api";
import ProfileSection from "../../features/mypage/components/ProfileSection";
import LevelSection from "../../features/mypage/components/LevelSection";
import ActivitySummary from "../../features/mypage/components/ActivitySummary";
import MenuRow from "../../features/mypage/components/MenuRow";
import AccountActions from "../../features/mypage/components/AccountActions";
import { ACTIVITY_PLACEHOLDER } from "../../features/mypage/activityPlaceholder";
import { formatHelpCategories, type HelpCategory } from "../../features/mypage/helpCategories";
import { ROUTES } from "../../shared/lib/routes";

function SchoolVerificationValue({ status }: { status?: StudentVerificationStatus }) {
  const { t } = useTranslation();
  // 지금은 전북대만 지원해서 승인되면 학교명을 고정 문구로 표시
  if (status === "APPROVED") return t("mypage.schoolJbnu");
  if (status === "PENDING") return t("mypage.verificationReviewing");
  // 내 정보를 불러오기 전에 빨간 미완료가 잠깐 보이지 않도록
  if (!status) return null;
  // 빨간색은 아직 색상 토큰이 없어 Figma 값을 예외로 사용 (docs/design-system.md)
  return <span className="text-[#ff0004]">{t("mypage.verificationIncomplete")}</span>;
}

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

  // TODO: 내 분야 API가 생기면 서버 값으로 교체
  const myFields: HelpCategory[] = [];

  const menus = [
    {
      key: "field",
      label: t("mypage.myField"),
      value: formatHelpCategories(myFields, t),
      onClick: () => navigate(ROUTES.myFieldSelect),
    },
    {
      key: "country",
      label: t("mypage.countryLanguage"),
      value: user?.nationalityName || t("mypage.countryNotSelected"),
      onClick: () => navigate(ROUTES.countrySelect),
    },
    {
      key: "blocked",
      label: t("mypage.blockedUsers"),
      onClick: () => navigate(ROUTES.blockedUsers),
    },
    {
      key: "school",
      label: t("mypage.schoolVerification"),
      value: <SchoolVerificationValue status={user?.studentVerificationStatus} />,
      // 온보딩에서 가입만 하고 나간 사용자가 학교 인증을 다시 찾을 수 있도록 추가
      onClick: handleSchoolVerify,
    },
  ];

  return (
    // 스크롤 영역에 position을 주지 않아야 편집 메뉴·확인 창(absolute)이 화면 전체를 덮음
    <div className="relative flex flex-col w-full h-full bg-gray-10 overflow-hidden">
      <SubGnb />

      <div className="flex-1 min-h-0 mt-29.75 mb-[calc(max(2.5rem,calc(env(safe-area-inset-bottom)+1rem))+3rem)] overflow-y-auto scrollbar-hide">
        <div className="flex flex-col gap-5 px-4">
          <ProfileSection />
          <div className="flex flex-col gap-3">
            <LevelSection
              level={ACTIVITY_PLACEHOLDER.level}
              points={ACTIVITY_PLACEHOLDER.points}
              minPoints={ACTIVITY_PLACEHOLDER.levelMinPoints}
              maxPoints={ACTIVITY_PLACEHOLDER.levelMaxPoints}
            />
            <ActivitySummary
              acceptedAnswerCount={ACTIVITY_PLACEHOLDER.acceptedAnswerCount}
              receivedThanksCount={ACTIVITY_PLACEHOLDER.receivedThanksCount}
            />
          </div>
        </div>

        <div className="h-2 mt-6 bg-gray-20" />

        <div className="flex flex-col mx-4 mt-4 py-0.5 bg-white rounded-[1.375rem] overflow-hidden">
          {menus.map(({ key, label, value, onClick }, i) => (
            <div key={key}>
              {i > 0 && <div className="h-px mx-4 bg-gray-30" />}
              <MenuRow label={label} value={value} onClick={onClick} />
            </div>
          ))}
        </div>
      </div>

      <AccountActions />
    </div>
  );
}

export default MyPage;
