import { Trans, useTranslation } from "react-i18next";
import InfoIcon from "../../../assets/imgs/mypage/info.svg?react";

interface LevelSectionProps {
  level: number;
  points: number;
  minPoints: number;
  maxPoints: number;
}

function LevelSection({ level, points, minPoints, maxPoints }: LevelSectionProps) {
  const { t } = useTranslation();
  const progress = Math.min(1, Math.max(0, (points - minPoints) / (maxPoints - minPoints)));

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex items-center justify-between">
        <p className="text-headline-3 font-medium text-gray-90">
          {t("mypage.level", { level })}
        </p>
        <div className="flex items-center gap-1">
          <p className="text-label-1 font-medium text-gray-80">
            <Trans
              i18nKey="mypage.pointsToNextLevel"
              values={{ points: maxPoints - points }}
              components={{ blue: <span className="font-semibold text-[#0091ff]" /> }}
            />
          </p>
          {/* TODO: 눌렀을 때 레벨 안내 동작이 정해지면 버튼으로 교체 */}
          <span className="flex items-center justify-center size-5 opacity-80">
            <InfoIcon aria-hidden className="size-3.5 text-gray-70" />
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <div className="h-3 rounded-full bg-gray-20 overflow-hidden">
          <div
            className="h-full rounded-full bg-linear-to-r from-[#71c3f3] via-[#53a0ff] via-27% to-[#5627ff]"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <div className="flex justify-between text-caption-1 font-medium text-gray-60">
          <span>{minPoints}</span>
          <span>{maxPoints}</span>
        </div>
      </div>
    </div>
  );
}

export default LevelSection;
