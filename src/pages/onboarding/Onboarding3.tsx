import { useTranslation } from "react-i18next";
import ActionSheet from "../../shared/components/ActionSheet";
import { useExitThen, type OnboardingStepProps } from "../../features/onboarding";

function Onboarding3({ onNext, onSkip }: OnboardingStepProps) {
  const { t } = useTranslation();
  const { exiting, exitThen } = useExitThen();

  return (
    <>
      <div className="text5-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>{t("onboarding.welcome1")}</p>
        <p>{t("onboarding.welcome2")}</p>
      </div>

      <div className="text123-static absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>{t("onboarding.enjoy1")}</p>
        <p>{t("onboarding.enjoy2")}</p>
      </div>

      <ActionSheet
        animationDelay="3.1s"
        exiting={exiting}
        buttons={[
          {
            label: t("onboarding.yesPlease"),
            onClick: () => exitThen(onNext),
            variant: "primary",
          },
          { label: t("onboarding.loginNow"), onClick: () => exitThen(onSkip) },
        ]}
      />
    </>
  );
}

export default Onboarding3;
