import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import karaokeImg from "../../assets/imgs/onboarding/onboarding-karaoke.png";

function Onboarding5({ onNext }: { onNext: () => void }) {
  const { t } = useTranslation();
  useEffect(() => {
    // 컨페티 삭제 후 사진 등장(1.6초) 뒤 멈춰 있는 시간이 길어 4초 → 2.8초로 단축
    const timer = setTimeout(onNext, 2800);
    return () => clearTimeout(timer);
  }, [onNext]);
  return (
    <>
      <div className="text5-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>{t("onboarding.boardgame")}</p>
      </div>

      <p className="text5-word absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        {t("onboarding.karaoke")}
      </p>

      <div className="onboarding5-photo absolute left-1/2 -translate-x-1/2 top-[43%] w-[12.5rem] h-[15rem] rounded-[1.625rem] overflow-hidden shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)]">
        <img
          src={karaokeImg}
          alt={t("onboarding.karaoke")}
          className="w-full h-full object-cover"
        />
      </div>
    </>
  );
}

export default Onboarding5;
