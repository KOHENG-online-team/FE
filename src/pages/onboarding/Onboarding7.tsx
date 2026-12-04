import { useTranslation } from 'react-i18next';
import { useAutoNext, type OnboardingStepProps } from "../../features/onboarding";

function Onboarding7({ onNext }: Pick<OnboardingStepProps, "onNext">) {
  const { t } = useTranslation();
  // 온보딩이 길다는 피드백으로 짧게 잡음
  useAutoNext(onNext, 3000);
  return (
    <>
      <div className="text5-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>{t("onboarding.party")}</p>
      </div>

      <p className="text5-word absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        {t("onboarding.andMore")}
      </p>
    </>
  );
}

export default Onboarding7;
