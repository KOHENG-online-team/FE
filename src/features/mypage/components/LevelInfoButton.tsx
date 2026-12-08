import { useState } from "react";
import { createPortal } from "react-dom";
import { Trans, useTranslation } from "react-i18next";
import Alert from "../../../shared/components/Alert";
import { formatNumber } from "../../../shared/lib/i18n";
import InfoIcon from "../../../assets/imgs/mypage/info.svg?react";

interface LevelInfoButtonProps {
  remaining: number;
}

function LevelInfoButton({ remaining }: LevelInfoButtonProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={t("mypage.levelInfo")}
        onClick={() => setOpen(true)}
        className="flex items-center justify-center size-5 opacity-80"
      >
        <InfoIcon aria-hidden className="size-3.5 text-gray-70" />
      </button>

      {/* 유리 카드(backdrop-filter) 안에 있으면 absolute·fixed가 카드 기준이 되어 body로 띄움 */}
      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 bg-black/50">
            <button
              type="button"
              aria-label={t("common.close")}
              onClick={() => setOpen(false)}
              className="absolute inset-0"
            />
            <Alert
              title={
                <Trans
                  i18nKey="mypage.levelInfoTitle"
                  values={{ points: formatNumber(remaining) }}
                  components={{ blue: <span className="text-[#0091ff]" /> }}
                />
              }
              description={t("mypage.levelInfoDescription")}
              surface="glass"
              buttons={[
                {
                  label: t("common.close"),
                  variant: "neutral",
                  onClick: () => setOpen(false),
                },
              ]}
            />
          </div>,
          document.body,
        )}
    </>
  );
}

export default LevelInfoButton;
