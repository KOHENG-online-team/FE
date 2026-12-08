import { Trans, useTranslation } from "react-i18next";
import { formatNumber } from "../../../shared/lib/i18n";
import { getLevelProgress } from "../level";
import LevelProgressBar from "./LevelProgressBar";
import LevelInfoButton from "./LevelInfoButton";

interface LevelSectionProps {
  level: number;
  points: number;
  minPoints: number;
  maxPoints: number;
}

function LevelSection({ level, points, minPoints, maxPoints }: LevelSectionProps) {
  const { t } = useTranslation();
  const { progress, remaining } = getLevelProgress(points, minPoints, maxPoints);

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
              values={{ points: formatNumber(remaining) }}
              components={{ blue: <span className="font-semibold text-[#0091ff]" /> }}
            />
          </p>
          <LevelInfoButton remaining={remaining} />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <LevelProgressBar progress={progress} />
        <div className="flex justify-between text-caption-1 font-medium text-gray-60">
          <span>{formatNumber(minPoints)}</span>
          <span>{formatNumber(maxPoints)}</span>
        </div>
      </div>
    </div>
  );
}

export default LevelSection;
