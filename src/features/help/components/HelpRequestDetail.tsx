import { useTranslation } from "react-i18next";
import Icon from "../../../shared/components/Icon";
import { formatNumber } from "../../../shared/lib/i18n";
import { formatRelativeTime } from "../../../shared/lib/relativeTime";
import type { HelpRequest } from "../api";
import HelpAvatar from "./HelpAvatar";
import HelpImageList from "./HelpImageList";
import HelpStateTag from "./HelpStateTag";

function HelpRequestDetail({ request }: { request: HelpRequest }) {
  const { t } = useTranslation();
  // 서버가 익명 이름을 한국어로 내려줘서 언어에 맞게 직접 표시
  const authorName = request.isAnonymous ? t("help.anonymous") : request.author.name;

  return (
    <div className="flex flex-col gap-6 px-4">
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <p className="min-w-0 truncate text-label-1 font-medium leading-5 text-gray-80">
              {t(`helpCategory.${request.category}`)}
            </p>
            <HelpStateTag state={request.state} />
          </div>
          <p className="text-body font-bold leading-5 text-gray-90 break-words">{request.title}</p>
        </div>
        <p className="text-label-1 leading-[1.5] text-gray-80 whitespace-pre-wrap break-words">
          {request.body}
        </p>
      </div>

      <HelpImageList images={request.images} />

      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-1 shrink-0 text-label-1 font-medium leading-5 text-gray-60">
          <Icon name="comment" size="XS" />
          {formatNumber(request.answerCount)}
        </p>
        <div className="flex items-center gap-2 min-w-0 text-caption-1 font-medium leading-5 text-gray-60">
          <div className="flex items-center gap-1 min-w-0">
            <HelpAvatar
              profileImageUrl={request.author.profileImageUrl}
              isAnonymous={request.isAnonymous}
              className="size-6"
            />
            <span className="truncate text-gray-80">{authorName}</span>
          </div>
          <span>∙</span>
          <span className="shrink-0">{formatRelativeTime(request.createdAt)}</span>
        </div>
      </div>
    </div>
  );
}

export default HelpRequestDetail;
