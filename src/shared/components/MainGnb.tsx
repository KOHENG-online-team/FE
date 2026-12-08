import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Icon from "./Icon";
import { ROUTES } from "../lib/routes";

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

  return (
    <div className={`flex flex-col gap-7 ${className}`}>
      <div className="flex items-center justify-between gap-4 w-full">
        {/* 영어처럼 탭 글자가 길거나 큰 글꼴 설정이면 마이페이지 버튼이 밀려나지 않게 탭만 가로 스크롤 */}
        <div className="flex items-center gap-4 min-w-0 overflow-x-auto scrollbar-hide text-title-2 font-bold text-gray-100 whitespace-nowrap">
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
        <button
          type="button"
          onClick={() => navigate(ROUTES.mypage)}
          className="flex items-center justify-center size-10 shrink-0"
        >
          <Icon name="mypage" size="L" label={t("nav.myPage")} />
        </button>
      </div>
      {children}
    </div>
  );
}

export default MainGnb;
