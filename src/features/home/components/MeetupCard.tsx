import { useTranslation } from "react-i18next";
import {
  APPLICATION_STATUS_LABEL_KEY,
  cardVignette,
  useApplicationStatus,
  type Meetup,
} from "../../meetup";

interface MeetupCardProps extends Meetup {
  onApply?: () => void;
}

function MeetupCard({
  id,
  week,
  image,
  tint,
  badge,
  title,
  button,
  onApply,
}: MeetupCardProps) {
  const { t } = useTranslation();
  const applicationStatus = useApplicationStatus(id);
  const status = button.variant === "primary" ? applicationStatus : null;
  // 모집완료 모임도 이전 활동을 볼 수 있도록 상세로 이동 (상세에서 공유/신청은 막힘)
  const canOpenDetail =
    button.variant === "primary" || badge.variant === "closed";

  return (
    <div
      className="relative flex flex-col justify-between items-start w-full h-89.5 p-5 rounded-[1.875rem] shrink-0"
      style={{
        boxShadow: "0 0.25rem 0.5rem rgba(0,0,0,0.15), 0 0.25rem 0.375rem rgba(0,0,0,0.05)",
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0 rounded-[1.875rem] overflow-hidden pointer-events-none"
      >
        <div className="absolute inset-0 bg-[#d9d9d9]" />
        <img
          src={image}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `${cardVignette}, linear-gradient(180deg, ${tint})`,
          }}
        />
      </div>

      <div className="relative flex justify-between items-start w-full">
        <div
          className="grid text-white font-bold"
          style={{
            textShadow:
              "4px 8px 20px rgba(0,0,0,0.1), 0px 0px 40px rgba(0,0,0,0.1), 0px 0px 60px rgba(0,0,0,0.05)",
          }}
        >
          {/* 고정 너비면 큰 글꼴 설정 기기에서 "Wee/k"로 줄바꿈돼 숫자와 겹쳐서 한 줄 고정 */}
          <p className="col-start-1 row-start-1 text-body whitespace-nowrap">
            Week
          </p>
          <p className="col-start-1 row-start-1 mt-3.5 text-display whitespace-nowrap">
            {week}
          </p>
        </div>
        {badge.variant === "open" ? (
          <div className="flex gap-1 items-center px-[0.6rem] py-[0.5rem] rounded-[0.75rem] bg-[#480701] backdrop-blur-sm badge-blink">
            <div className="size-1 rounded-full bg-[#ff5a4b]" />
            <p className="text-label-1 font-bold text-[#ff5a4b] whitespace-nowrap">
              {badge.label}
            </p>
          </div>
        ) : (
          <div className="flex items-center px-[0.6rem] py-[0.5rem] rounded-[0.75rem] bg-white/20 backdrop-blur-sm">
            <p className="text-label-1 font-bold text-white/60 whitespace-nowrap">
              {badge.label}
            </p>
          </div>
        )}
      </div>

      <div className="relative flex flex-col gap-4 items-start w-full">
        <p className="text-title-2 font-bold text-white/80 whitespace-nowrap mix-blend-lighten">
          {title}
        </p>
        <button
          type="button"
          onClick={canOpenDetail ? onApply : undefined}
          className={`flex items-center justify-center gap-1 w-full h-[3rem] px-[0.38rem] py-1.5 rounded-[1.25rem] border border-white/20 backdrop-blur-[6px] backdrop-saturate-150 text-body font-medium ${
            button.variant === "primary"
              ? "bg-[rgba(0,145,255,0.85)] text-white"
              : "bg-white/85 text-[#007aff]"
          }`}
          style={{
            boxShadow:
              "0px 8px 40px 0px rgba(0,0,0,0.12), inset 0px 1px 0px rgba(255,255,255,0.3)",
          }}
        >
          <span className={status ? "opacity-60" : ""}>
            {status ? t(APPLICATION_STATUS_LABEL_KEY[status]) : button.label}
          </span>
        </button>
      </div>
    </div>
  );
}

export default MeetupCard;
