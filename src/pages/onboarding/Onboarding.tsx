import { useTranslation } from "react-i18next";
import ActionSheet from "../../shared/components/ActionSheet";
import { useExitThen, type OnboardingStepProps } from "../../features/onboarding";

function Onboarding({ onNext, onSkip }: OnboardingStepProps) {
  const { t } = useTranslation();
  const { exiting, exitThen } = useExitThen();

  return (
    <>
      <div className="text123-static absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        {/* 첫 줄은 한국 인사말이라 언어와 상관없이 한국어로 고정 */}
        <p className="mb-[1.1rem]">안녕하세요</p>
        <p>{t("onboarding.hi")}</p>
      </div>
      <ActionSheet
        animationDelay="3.1s"
        exiting={exiting}
        buttons={[
          {
            label: t("onboarding.niceToMeetYou"),
            onClick: () => exitThen(onNext),
            variant: "primary",
          },
          { label: t("onboarding.loginNow"), onClick: () => exitThen(onSkip) },
        ]}
      />
    </>
  );
}

export default Onboarding;
