import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

function Onboarding7({ onNext }: { onNext: () => void }) {
  const { t } = useTranslation();
  useEffect(() => {
    // 온보딩이 길다는 피드백으로 5.5초 → 3초로 단축
    const timer = setTimeout(onNext, 3000);
    return () => clearTimeout(timer);
  }, [onNext]);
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
