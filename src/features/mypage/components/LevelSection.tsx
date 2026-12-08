import { useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import Alert from "../../../shared/components/Alert";
import { formatNumber } from "../../../shared/lib/i18n";
import InfoIcon from "../../../assets/imgs/mypage/info.svg?react";

interface LevelSectionProps {
  level: number;
  points: number;
  minPoints: number;
  maxPoints: number;
}

function LevelSection({ level, points, minPoints, maxPoints }: LevelSectionProps) {
  const { t } = useTranslation();
  const [showInfo, setShowInfo] = useState(false);
  const remaining = formatNumber(Math.max(0, maxPoints - points));
  const span = maxPoints - minPoints;
  const progress = span > 0 ? Math.min(1, Math.max(0, (points - minPoints) / span)) : 1;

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
              values={{ points: remaining }}
              components={{ blue: <span className="font-semibold text-[#0091ff]" /> }}
            />
          </p>
          <button
            type="button"
            aria-label={t("mypage.levelInfo")}
            onClick={() => setShowInfo(true)}
            className="flex items-center justify-center size-5 opacity-80"
          >
            <InfoIcon aria-hidden className="size-3.5 text-gray-70" />
          </button>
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
          <span>{formatNumber(minPoints)}</span>
          <span>{formatNumber(maxPoints)}</span>
        </div>
      </div>

      {showInfo && (
        <div className="absolute inset-0 z-10 bg-black/50">
          <button
            type="button"
            aria-label={t("common.close")}
            onClick={() => setShowInfo(false)}
            className="absolute inset-0"
          />
          <Alert
            title={
              <Trans
                i18nKey="mypage.levelInfoTitle"
                values={{ points: remaining }}
                components={{ blue: <span className="text-[#0091ff]" /> }}
              />
            }
            description={t("mypage.levelInfoDescription")}
            surface="glass"
            buttons={[
              { label: t("common.close"), variant: "neutral", onClick: () => setShowInfo(false) },
            ]}
          />
        </div>
      )}
    </div>
  );
}

export default LevelSection;
