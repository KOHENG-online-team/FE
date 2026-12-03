import { useState } from "react";
import { useTranslation } from "react-i18next";
import { getRandomExperienceReview } from "../review";
import { formatMonth } from "../homeData";
import CountryFlag from "../../../shared/components/CountryFlag";

interface EmptyMonthStateProps {
  month: number;
  onJoinCurrentMonth: () => void;
}

function EmptyMonthState({ month, onJoinCurrentMonth }: EmptyMonthStateProps) {
  const { t } = useTranslation();
  const [review] = useState(getRandomExperienceReview);

  return (
    <div className="flex flex-col gap-10 items-center w-full">
      {/* 다른 사람들 경험 카드 */}
      <div className="flex flex-col gap-3.25 items-start w-full pt-5 pb-7 px-5 rounded-4xl bg-white/60 backdrop-blur-[20px] backdrop-saturate-180 border border-white/40 shadow-[0px_8px_40px_0px_rgba(0,0,0,0.08)]">
        <p className="text-body font-bold text-gray-80">
          {t("home.othersExperience")}
        </p>
        <div className="flex flex-col gap-2.5 items-start w-full">
          <div className="flex gap-2 items-center">
            <div className="relative shrink-0 size-10">
              <img
                src={review.avatar}
                alt=""
                className="absolute inset-0 size-full rounded-full object-cover"
              />
              <CountryFlag
                nationalityCode={review.nationalityCode}
                size={20}
                className="absolute left-6.5 top-5"
              />
            </div>
            <p className="text-label-1 font-medium text-gray-80">
              {review.name}
            </p>
          </div>
          <p className="text-label-1 font-medium text-black">
            {t(`home.reviews.${review.id}`)}
          </p>
        </div>
      </div>

      {/* 참여한 모임 없음 안내 */}
      <div className="flex flex-col gap-4 items-center w-full">
        <div className="flex flex-col gap-1 items-center text-center w-full text-body">
          <p className="font-medium text-gray-80 w-full">
            {t("home.noMeetups", { month: formatMonth(month, "long") })}
          </p>
          <p className="font-normal text-gray-60 w-full">
            {t("home.joinPrompt")}
          </p>
        </div>
        <button
          type="button"
          onClick={onJoinCurrentMonth}
          className="flex items-center justify-center gap-1 w-50 h-12 px-5 py-1.5 rounded-[1.25rem] bg-[rgba(0,145,255,0.85)] backdrop-blur-[20px] backdrop-saturate-180 text-white text-body font-medium"
          style={{ boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
        >
          {t("home.joinSocialing")}
        </button>
      </div>
    </div>
  );
}

export default EmptyMonthState;
