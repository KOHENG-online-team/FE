import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import HomeBackground from "../../shared/components/HomeBackground";
import MainGnb from "../../shared/components/MainGnb";
import { useLoadMoreOnScroll } from "../../shared/hooks/useLoadMoreOnScroll";
import { ROUTES } from "../../shared/lib/routes";
import {
  HelpEmptyState,
  HelpFilterChips,
  HelpLevelCard,
  HelpRequestCard,
  useHelpRequests,
  type HelpFilter,
} from "../../features/help";
import writeIcon from "../../assets/imgs/community/write.svg";

function Help() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<HelpFilter>("all");
  // TODO: 내 분야 API와 여러 분야 필터가 생기면 내 분야 목록 조회
  const isMyField = filter === "myField";
  const {
    data,
    isPending,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useHelpRequests({ mine: filter === "mine", enabled: !isMyField });
  const loadMoreRef = useLoadMoreOnScroll<HTMLDivElement>({
    hasNextPage,
    isFetchingNextPage,
    isError,
    fetchNextPage,
  });
  const requests = data?.pages.flatMap((page) => page.items) ?? [];
  const isEmpty = isMyField || (!isPending && requests.length === 0);

  const renderEmpty = () => {
    if (isMyField) {
      return (
        <HelpEmptyState
          message={t("help.myFieldEmpty")}
          actionLabel={t("help.setMyField")}
          onAction={() => navigate(ROUTES.myFieldSelect)}
        />
      );
    }
    if (isError && !data) {
      return (
        <p className="text-body font-medium text-gray-60">
          {t("help.loadFailed")}
        </p>
      );
    }
    return (
      <HelpEmptyState
        message={t("help.empty")}
        actionLabel={t("help.requestFirst")}
        onAction={() => navigate(ROUTES.helpWrite)}
      />
    );
  };

  return (
    <div className="relative isolate w-full h-full bg-white overflow-hidden">
      <HomeBackground tint={0.4} />
      <MainGnb active="help" className="absolute inset-x-4 top-20.5" />
      {/* 레벨 카드 높이가 글꼴에 따라 달라져도 Figma 간격(카드-필터, 필터-목록)이 유지되도록 세로로 쌓음 */}
      <div className="absolute inset-x-0 top-36.5 bottom-0 flex flex-col">
        <HelpLevelCard className="mx-4" />
        <HelpFilterChips
          value={filter}
          onChange={setFilter}
          className="mx-4 mt-6.5"
        />

        {isEmpty ? (
          <div className="flex justify-center mx-4 mt-38">{renderEmpty()}</div>
        ) : (
          <div className="flex-1 min-h-0 flex flex-col gap-4 mt-3 px-4 pt-0.5 pb-30 overflow-y-auto scrollbar-hide">
            {requests.map((request) => (
              <HelpRequestCard
                key={request.id}
                request={request}
                onClick={() => navigate(ROUTES.helpDetail(request.id))}
              />
            ))}
            <div ref={loadMoreRef} className="h-px shrink-0" />
          </div>
        )}
      </div>

      {!isEmpty && (
        <button
          type="button"
          onClick={() => navigate(ROUTES.helpWrite)}
          className="absolute right-4 bottom-[max(2.5rem,calc(env(safe-area-inset-bottom)+1rem))] flex items-center gap-2 h-13 px-5.5 rounded-full bg-[#0091ff] shadow-[0_0.625rem_3.125rem_0_rgba(0,0,0,0.12)]"
        >
          <img src={writeIcon} alt="" className="size-6" />
          <span className="text-body font-semibold text-white">{t("help.request")}</span>
        </button>
      )}
    </div>
  );
}

export default Help;
