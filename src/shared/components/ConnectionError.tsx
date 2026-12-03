import { useTranslation } from "react-i18next";
import GlassButton from "./GlassButton";

interface ConnectionErrorProps {
  onRetry: () => void;
}

// TODO: 정식 디자인이 나오면 교체 (현재는 임시 화면)
/** 네트워크 오류로 필요한 정보를 불러오지 못했을 때 보여주는 화면 */
function ConnectionError({ onRetry }: ConnectionErrorProps) {
  const { t } = useTranslation();

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gray-10 px-6 text-center">
      <p className="text-headline-3 font-bold text-gray-90">
        {t("common.connectionTitle")}
      </p>
      <p className="text-label-1 text-gray-70">
        {t("common.connectionDescription")}
      </p>
      <GlassButton label={t("common.retry")} className="relative h-12 px-6" onClick={onRetry} />
    </div>
  );
}

export default ConnectionError;
