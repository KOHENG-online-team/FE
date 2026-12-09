import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Icon from "./Icon";
import { ROUTES } from "../lib/routes";
import { DEFAULT_PROFILE_IMAGE } from "../lib/defaultProfileImage";
import { useAuth } from "../hooks/useAuth";

type MainTab = "socialing" | "help" | "community";

const TABS: { key: MainTab; path: string }[] = [
  { key: "socialing", path: ROUTES.home },
  { key: "help", path: ROUTES.help },
  { key: "community", path: ROUTES.community },
];

interface MainGnbProps {
  active: MainTab;
  // 탭 아래에 붙는 영역 (예: 소셜링의 월 선택). 도메인 데이터라 화면에서 넘김
  children?: ReactNode;
  className?: string;
}

function MainGnb({ active, children, className = "" }: MainGnbProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const profileImageUrl = useAuth().user?.profileImageUrl;

  return (
    <div className={`flex flex-col gap-7 ${className}`}>
      <div className="flex items-center justify-between gap-4 w-full">
        {/* 영어처럼 탭 글자가 길거나 큰 글꼴 설정이면 오른쪽 버튼이 밀려나지 않게 탭만 가로 스크롤 */}
        {/* 26px은 타이포 토큰에 없어 title-2와 같은 방식(390px 기준 vw)으로 예외 지정 */}
        <div className="flex items-center gap-4 min-w-0 overflow-x-auto scrollbar-hide text-[clamp(1.25rem,6.667vw,1.625rem)] leading-[1.358] font-bold text-gray-100 whitespace-nowrap">
          {TABS.map(({ key, path }) => (
            <button
              key={key}
              type="button"
              onClick={() => navigate(path)}
              className={`shrink-0 ${key === active ? "" : "opacity-40"}`}
            >
              {t(`nav.${key}`)}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {/* TODO: 알림 API가 생기면 안 읽은 알림 빨간 점 표시 */}
          <button
            type="button"
            onClick={() => navigate(ROUTES.notifications)}
            className="flex items-center justify-center size-10"
          >
            <Icon name="bell" size="L" label={t("nav.notifications")} />
          </button>
          <button
            type="button"
            onClick={() => navigate(ROUTES.mypage)}
            aria-label={t("nav.myPage")}
            className="flex items-center justify-center size-10"
          >
            {/* 기존 마이페이지 아이콘의 원 크기(40칸 안 32)에 맞춤 */}
            <img
              src={profileImageUrl ?? DEFAULT_PROFILE_IMAGE}
              alt=""
              className="size-8 rounded-full object-cover bg-gray-20"
            />
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}

export default MainGnb;
