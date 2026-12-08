import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import HomeBackground from "../../shared/components/HomeBackground";
import MainGnb from "../../shared/components/MainGnb";
import CircleGlassButton from "../../shared/components/CircleGlassButton";
import { ROUTES } from "../../shared/lib/routes";
import { HelpEmptyState, HelpFilterChips, HelpLevelCard, type HelpFilter } from "../../features/help";
import writeIcon from "../../assets/imgs/community/write.svg";

function Help() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<HelpFilter>("all");
  // TODO: 도움 요청 목록 API 연결 (응답 형식 확인 후). 지금은 항상 빈 목록
  const requests: unknown[] = [];

  return (
    <div className="relative isolate w-full h-full bg-white overflow-hidden">
      <HomeBackground tint={0.4} />
      <MainGnb active="help" className="absolute inset-x-4 top-20.5" />
      <HelpLevelCard className="absolute inset-x-4 top-36.5" />
      <HelpFilterChips value={filter} onChange={setFilter} className="absolute left-4 top-64.5" />

      {requests.length === 0 && (
        <div className="absolute inset-x-4 top-[calc(16.125rem+2.25rem+0.75rem+8.75rem)] flex justify-center">
          {/* TODO: 내 분야 API가 생기면 분야를 설정한 사용자에게는 일반 빈 화면 표시 */}
          {filter === "myField" ? (
            <HelpEmptyState
              message={t("help.myFieldEmpty")}
              actionLabel={t("help.setMyField")}
              onAction={() => navigate(ROUTES.myFieldSelect)}
            />
          ) : (
            // TODO: 도움 요청 작성 화면 연결
            <HelpEmptyState message={t("help.empty")} actionLabel={t("help.requestFirst")} />
          )}
        </div>
      )}

      {requests.length > 0 && (
        // TODO: 도움 요청 작성 화면 연결
        <CircleGlassButton
          ariaLabel={t("help.request")}
          className="absolute right-4 bottom-[max(2.5rem,calc(env(safe-area-inset-bottom)+1rem))] h-13 px-5 gap-2"
        >
          <img src={writeIcon} alt="" className="relative size-6" />
          <span className="relative text-body font-semibold text-white">{t("help.request")}</span>
        </CircleGlassButton>
      )}
    </div>
  );
}

export default Help;
