import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import BackButton from "./BackButton";
import Icon from "./Icon";

interface SubGnbProps {
  title?: ReactNode;
  onBack?: () => void;
  onMore?: () => void;
  // onMore가 있으면 무시
  right?: ReactNode;
}

function SubGnb({ title, onBack, onMore, right }: SubGnbProps) {
  const { t } = useTranslation();

  return (
    // 버튼 사이 빈 공간이 아래 스크롤 영역의 터치를 가로채지 않게 버튼만 터치를 받음
    <div className="absolute inset-x-4 top-13.75 z-10 flex items-center justify-between h-12 pointer-events-none">
      <BackButton onClick={onBack} className="relative pointer-events-auto" />
      {title && (
        <div className="absolute left-1/2 -translate-x-1/2 text-headline-3 font-bold text-gray-80 whitespace-nowrap">
          {title}
        </div>
      )}
      {onMore ? (
        <button
          type="button"
          onClick={onMore}
          className="flex items-center justify-center size-10 pointer-events-auto"
        >
          <Icon name="more" size="L" label={t("common.more")} className="text-gray-100" />
        </button>
      ) : (
        right && <div className="pointer-events-auto">{right}</div>
      )}
    </div>
  );
}

export default SubGnb;
