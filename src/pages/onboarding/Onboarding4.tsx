import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import boardgameImg from "../../assets/imgs/onboarding/onboarding-boardgame.png";

function Onboarding4({ onNext }: { onNext: () => void }) {
  const { t } = useTranslation();
  useEffect(() => {
    // 컨페티 삭제 후 사진 등장(6.3초) 뒤 멈춰 있는 시간이 길어 9.3초 → 7.5초로 단축
    const timer = setTimeout(onNext, 7500);
    return () => clearTimeout(timer);
  }, [onNext]);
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

      <div className="onboarding4-photo absolute left-1/2 -translate-x-1/2 top-[43%] w-[12.5rem] h-[15rem] rounded-[1.625rem] overflow-hidden shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)]">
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
