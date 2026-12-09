import { useTranslation } from "react-i18next";
import { useAutoNext, type OnboardingStepProps } from "../../features/onboarding";
import partyImg from "../../assets/imgs/onboarding/onboarding-party.png";

function Onboarding6({ onNext }: Pick<OnboardingStepProps, "onNext">) {
  const { t } = useTranslation();
  // 사진 등장(1.6초) 뒤 오래 멈춰 있지 않게 짧게 잡음
  useAutoNext(onNext, 2800);
  return (
    <>
      <div className="text5-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>{t("onboarding.karaoke")}</p>
      </div>

      <p className="text5-word absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        {t("onboarding.party")}
      </p>

      <div className="onboarding5-photo absolute left-1/2 -translate-x-1/2 top-[43%] w-[12.5rem] h-[15rem] rounded-[1.625rem] overflow-hidden shadow-[0_0.5rem_2.5rem_0_rgba(0,0,0,0.12)]">
        <img
          src={partyImg}
          alt={t("onboarding.party")}
          className="w-full h-full object-cover"
        />
      </div>
    </>
  );
}

export default Onboarding6;
