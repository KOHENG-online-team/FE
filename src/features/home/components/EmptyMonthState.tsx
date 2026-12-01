import { useState } from "react";
import { getRandomExperienceReview } from "../review";
import CountryFlag from "../../../shared/components/CountryFlag";

interface EmptyMonthStateProps {
  month: string;
  onJoinCurrentMonth: () => void;
}

function EmptyMonthState({ month, onJoinCurrentMonth }: EmptyMonthStateProps) {
  const [review] = useState(getRandomExperienceReview);

  return (
    <div className="flex flex-col gap-10 items-center w-full">
      {/* 다른 사람들 경험 카드 */}
      <div className="flex flex-col gap-3.25 items-start w-full pt-5 pb-7 px-5 rounded-4xl bg-white/60 backdrop-blur-[20px] backdrop-saturate-180 border border-white/40 shadow-[0px_8px_40px_0px_rgba(0,0,0,0.08)]">
        <p className="text-[1rem] font-bold text-gray-80">
          다른 사람들은 이런 경험을 했어요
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
            <p className="text-[0.875rem] font-medium text-gray-80">
              {review.name}
            </p>
          </div>
          <div className="text-[0.875rem] leading-5 font-medium text-black">
            {review.lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>
      </div>

      {/* 참여한 모임 없음 안내 */}
      <div className="flex flex-col gap-4 items-center w-full">
        <div className="flex flex-col gap-1 items-center text-center w-full text-[1rem] leading-5">
          <p className="font-medium text-gray-80 w-full">
            {month}에 참여한 모임이 없어요
          </p>
          <p className="font-normal text-gray-60 w-full">모임에 참여해보렴</p>
        </div>
        <button
          type="button"
          onClick={onJoinCurrentMonth}
          className="flex items-center justify-center gap-1 w-50 h-12 px-5 py-1.5 rounded-[1.25rem] bg-[rgba(0,145,255,0.85)] backdrop-blur-[20px] backdrop-saturate-180 text-white text-[1.0625rem] font-medium"
          style={{ boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
        >
          소셜링 참여하기
        </button>
      </div>
    </div>
  );
}

export default EmptyMonthState;
