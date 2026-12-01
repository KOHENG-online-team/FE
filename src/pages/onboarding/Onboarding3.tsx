import { useEffect, useRef, useState } from "react";
import ActionSheet from "../../shared/components/ActionSheet";

function Onboarding3({
  onNext,
  onSkip,
}: {
  onNext: () => void;
  onSkip: () => void;
}) {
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
      <div className="text5-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>한국에 온 걸</p>
        <p>환영해요!</p>
      </div>

      <div className="text123-static absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>한국 생활,</p>
        <p>즐겨볼까요?</p>
      </div>

      <ActionSheet
        animationDelay="3.1s"
        exiting={exiting}
        buttons={[
          {
            label: "네, 좋아요",
            onClick: () => exitThen(onNext),
            variant: "primary",
          },
          { label: "바로 로그인하기", onClick: () => exitThen(onSkip) },
        ]}
      />
    </>
  );
}

export default Onboarding3;
