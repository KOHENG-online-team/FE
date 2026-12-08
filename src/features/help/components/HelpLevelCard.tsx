import { useTranslation } from "react-i18next";
import { formatNumber } from "../../../shared/lib/i18n";
import {
  ACTIVITY_PLACEHOLDER,
  LevelInfoButton,
  LevelProgressBar,
  getLevelProgress,
} from "../../mypage";

interface HelpLevelCardProps {
  className?: string;
}

function HelpLevelCard({ className = "" }: HelpLevelCardProps) {
  const { t } = useTranslation();
  const { level, points, levelMinPoints, levelMaxPoints } = ACTIVITY_PLACEHOLDER;
  const { progress, remaining } = getLevelProgress(points, levelMinPoints, levelMaxPoints);

  return (
    // Figma의 color-dodge 유리 배경은 Alert glass와 같은 방식(backdrop 밝기)으로 재현
    <div
      className={`flex flex-col gap-1.5 p-5 rounded-[1.375rem] border border-white/40 bg-[rgba(245,245,245,0.3)] backdrop-brightness-[1.18] shadow-[0_0.5rem_1.25rem_0_rgba(0,0,0,0.08)] ${className}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <p className="text-label-1 font-medium text-gray-80">{t("help.myLevel")}</p>
          <LevelInfoButton remaining={remaining} />
        </div>
        <p className="text-caption-1 font-medium text-gray-90">
          {formatNumber(points)}
          <span className="text-gray-60">/{formatNumber(levelMaxPoints)}</span>
        </p>
      </div>
      <div className="flex items-center gap-3">
        <p className="shrink-0 text-body leading-5 font-bold text-gray-90">{t("mypage.level", { level })}</p>
        <LevelProgressBar progress={progress} className="flex-1" />
      </div>
    </div>
  );
}

export default HelpLevelCard;
