import { useTranslation } from "react-i18next";
import Icon from "../../../shared/components/Icon";
import { formatNumber } from "../../../shared/lib/i18n";
import { formatRelativeTime } from "../../../shared/lib/relativeTime";
import type { HelpRequest } from "../api";
import HelpStateTag from "./HelpStateTag";

interface HelpRequestCardProps {
  request: HelpRequest;
  onClick?: () => void;
}

function HelpRequestCard({ request, onClick }: HelpRequestCardProps) {
  const { t } = useTranslation();
  const isClosed = request.state === "CLOSED";
  // 서버가 익명 이름을 한국어로 내려줘서 언어에 맞게 직접 표시
  const authorName = request.isAnonymous ? t("help.anonymous") : request.author.name;

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col gap-3.25 w-full shrink-0 p-5 text-left rounded-[2rem] border border-white/40 bg-[rgba(245,245,245,0.3)] backdrop-brightness-[1.18] shadow-[0_0.5rem_2.5rem_0_rgba(0,0,0,0.08)]"
    >
      <div className="flex flex-col gap-2.5 w-full">
        <div className="flex items-center justify-between gap-2">
          <p className="min-w-0 truncate text-label-1 font-medium text-gray-80">
            {t(`helpCategory.${request.category}`)}
          </p>
          <HelpStateTag state={request.state} />
        </div>
        <p
          className={`h-10 line-clamp-2 text-body leading-5 text-gray-90 ${isClosed ? "font-medium" : "font-bold"}`}
        >
          {request.title}
        </p>
      </div>
      <div className="flex items-center gap-3 text-caption-1 leading-5">
        <p className="flex items-center gap-1 min-w-0 text-gray-70">
          <span className="truncate">{authorName}</span>
          <span>∙</span>
          <span className="shrink-0">{formatRelativeTime(request.createdAt)}</span>
        </p>
        <p className="flex items-center gap-1 shrink-0 font-medium text-gray-60">
          <Icon name="comment" size="XS" />
          {formatNumber(request.answerCount)}
        </p>
      </div>
    </button>
  );
}

export default HelpRequestCard;
