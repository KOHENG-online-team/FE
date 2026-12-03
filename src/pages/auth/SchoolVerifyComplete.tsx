import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import BackButton from "../../shared/components/BackButton";
import GlassButton from "../../shared/components/GlassButton";
import { ROUTES } from "../../shared/lib/routes";

function SchoolVerifyComplete() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="absolute inset-0 z-30 bg-gray-10 overflow-hidden">
      <BackButton className="absolute left-4 top-13.75" />

      <div className="absolute left-4 top-35.75 flex flex-col gap-3.5">
        <div className="flex flex-col text-title-2 font-bold text-gray-90 whitespace-nowrap">
          <p>{t("auth.verifyCompleteTitle1")}</p>
          <p>{t("auth.verifyCompleteTitle2")}</p>
        </div>
        <div className="flex flex-col text-headline-3 font-medium text-gray-70 whitespace-nowrap">
          <p>{t("auth.verifyCompleteDescription1")}</p>
          <p>{t("auth.verifyCompleteDescription2")}</p>
        </div>
      </div>

      <GlassButton
        label={t("common.confirm")}
        onClick={() => navigate(ROUTES.home)}
        className="absolute left-4 right-4 bottom-[max(3rem,calc(env(safe-area-inset-bottom)+1rem))] h-12"
      />
    </div>
  );
}

export default SchoolVerifyComplete;
