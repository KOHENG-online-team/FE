import { useTranslation } from "react-i18next";
import { formatNumber } from "../../../shared/lib/i18n";

interface ActivitySummaryProps {
  acceptedAnswerCount: number;
  receivedThanksCount: number;
}

function ActivitySummary({ acceptedAnswerCount, receivedThanksCount }: ActivitySummaryProps) {
  const { t } = useTranslation();
  const stats = [
    { label: t("mypage.acceptedAnswers"), count: acceptedAnswerCount },
    { label: t("mypage.receivedThanks"), count: receivedThanksCount },
  ];

  return (
    <div className="flex gap-4 w-full p-5 rounded-[1.125rem] bg-white">
      {stats.map(({ label, count }, i) => (
        <div key={label} className="contents">
          {i > 0 && <div className="w-0.5 shrink-0 bg-gray-20" />}
          <div className="flex flex-1 min-w-0 flex-col gap-1">
            <p className="text-label-1 font-medium text-gray-80">{label}</p>
            <p className="text-body font-bold text-gray-90 truncate">
              {t("mypage.countUnit", { count: formatNumber(count) })}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ActivitySummary;
