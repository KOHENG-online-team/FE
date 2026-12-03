import { useEffect } from "react";
import { useTranslation } from "react-i18next";

function Onboarding2({ onNext }: { onNext: () => void }) {
  const { t } = useTranslation();
  useEffect(() => {
    const timer = setTimeout(onNext, 4200);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <>
      <div className="text5-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        {/* 첫 줄은 한국 인사말이라 언어와 상관없이 한국어로 고정 */}
        <p className="mb-[1.1rem]">안녕하세요</p>
        <p>{t("onboarding.hi")}</p>
      </div>

      {/* 좁은 기기에서 잘리지 않도록 두 줄로 나눔 */}
      <div className="text123-static absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>{t("onboarding.welcome1")}</p>
        <p>{t("onboarding.welcome2")}</p>
      </div>
    </>
  );
}

export default Onboarding2;
