import { useTranslation } from "react-i18next";
import { useAutoNext, type OnboardingStepProps } from "../../features/onboarding";
import boardgameImg from "../../assets/imgs/onboarding/onboarding-boardgame.png";

function Onboarding4({ onNext }: Pick<OnboardingStepProps, "onNext">) {
  const { t } = useTranslation();
  // 사진 등장(6.3초) 뒤 오래 멈춰 있지 않게 짧게 잡음
  useAutoNext(onNext, 7500);
  return (
    <>
      <div className="text4-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>{t("onboarding.enjoy1")}</p>
        <p>{t("onboarding.enjoy2")}</p>
      </div>

      <div className="text4-appear absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>{t("onboarding.community1")}</p>
        <p>{t("onboarding.community2")}</p>
        <p>{t("onboarding.community3")}</p>
      </div>

      <p className="text4-word absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        {t("onboarding.boardgame")}
      </p>

      <div className="onboarding4-photo absolute left-1/2 -translate-x-1/2 top-[43%] w-[12.5rem] h-[15rem] rounded-[1.625rem] overflow-hidden shadow-[0_0.5rem_2.5rem_0_rgba(0,0,0,0.12)]">
        <img
          src={boardgameImg}
          alt={t("onboarding.boardgame")}
          className="w-full h-full object-cover"
        />
      </div>
    </>
  );
}

export default Onboarding4;
