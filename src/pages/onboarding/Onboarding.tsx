import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import ActionSheet from "../../shared/components/ActionSheet";

function Onboarding({
  onNext,
  onSkip,
}: {
  onNext: () => void;
  onSkip: () => void;
}) {
  const { t } = useTranslation();
  const [exiting, setExiting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  // 화면을 벗어난 뒤 남은 타이머가 실행되지 않도록 정리
  useEffect(() => () => clearTimeout(timerRef.current), []);

  // 버튼 시트가 내려가는 0.4초 뒤에 이동 (다음 단계 또는 로그인 화면)
  const exitThen = (action: () => void) => {
    setExiting(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(action, 400);
  };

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
