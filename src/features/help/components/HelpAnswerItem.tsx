import { useState } from "react";
import { useTranslation } from "react-i18next";
import Icon from "../../../shared/components/Icon";
import { formatRelativeTime } from "../../../shared/lib/relativeTime";
import type { HelpAnswer } from "../api";
import HelpAvatar from "./HelpAvatar";
import HelpImageList from "./HelpImageList";
import HelpStateTag from "./HelpStateTag";

interface HelpAnswerItemProps {
  answer: HelpAnswer;
  onOpenMenu: (answer: HelpAnswer) => void;
  isAccepted: boolean;
  // 있으면 아래에 채택 안내 띠를 보여줌 (질문 작성자가 아직 채택하지 않았을 때)
  onAccept?: () => void;
}

function HelpAnswerItem({
  answer,
  onOpenMenu,
  isAccepted,
  onAccept,
}: HelpAnswerItemProps) {
  const { t } = useTranslation();
  // TODO: 작성자 레벨이 응답에 생기면 서버 값으로 교체 (지금은 디자인 확인용 고정값)
  const level = 1;
  // TODO: "도움 됐나요" API가 생기면 서버 값과 요청으로 교체 (계정당 답변별 1회). 지금은 화면에서만 바뀜
  const [isHelpful, setIsHelpful] = useState(false);
  const othersHelpfulCount = 0;
  const helpfulCount = othersHelpfulCount + 1;

  return (
    <div>
      <div className="flex flex-col gap-5 p-4 bg-white">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            {isAccepted ? <HelpStateTag state="ACCEPTED" /> : <span />}
            <button
              type="button"
              aria-label={t("common.more")}
              onClick={() => onOpenMenu(answer)}
            >
              <Icon name="more" size="M" className="text-gray-100" />
            </button>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <HelpAvatar
                  profileImageUrl={answer.author.profileImageUrl}
                  isAnonymous={false}
                  className="size-8"
                />
                <div className="flex flex-col gap-0.5 min-w-0 font-medium leading-5">
                  <p className="truncate text-label-1 text-gray-80">
                    {answer.author.name}
                  </p>
                  <p className="text-caption-1 text-gray-60">
                    {t("mypage.level", { level })}
                  </p>
                </div>
              </div>
              <p className="shrink-0 text-caption-1 font-medium leading-5 text-gray-60">
                {formatRelativeTime(answer.createdAt)}
              </p>
            </div>
            <p className="text-body leading-[1.5] text-gray-100 whitespace-pre-wrap break-words">
              {answer.body}
            </p>
          </div>
        </div>

        <HelpImageList images={answer.images} />

        {/* 질문 작성자와 제3자만 누를 수 있고 답변 작성자 본인에게는 숨김 */}
        {!answer.isMine && (
          <div className="flex items-center justify-between gap-2">
            <p className="text-body font-medium leading-5 text-gray-100">
              {t("help.answerHelpful")}
            </p>
            <button
              type="button"
              aria-label={t("help.markHelpful")}
              aria-pressed={isHelpful}
              onClick={() => setIsHelpful((prev) => !prev)}
              className={`flex items-center gap-0.5 ${isHelpful ? "text-[#0091ff]" : "text-gray-50"}`}
            >
              {/* 기획: 누른 사람 수는 내가 눌렀을 때만 보여줌 */}
              {isHelpful && (
                <span className="text-caption-1 font-semibold leading-5">
                  {helpfulCount > 99 ? "99+" : helpfulCount}
                </span>
              )}
              <Icon name="thumb" size="M" />
            </button>
          </div>
        )}
      </div>
      {onAccept && (
        <div className="flex items-center justify-between gap-2 px-4 py-2 bg-[#c4ebfe]">
          <p className="min-w-0 text-body font-medium leading-5 text-gray-100">
            {t("help.acceptGuide")}
          </p>
          <button
            type="button"
            onClick={onAccept}
            className="shrink-0 px-2 py-1.5 rounded-full bg-[#0091ff] text-label-1 font-medium leading-none text-white"
          >
            {t("help.accept")}
          </button>
        </div>
      )}
    </div>
  );
}

export default HelpAnswerItem;
