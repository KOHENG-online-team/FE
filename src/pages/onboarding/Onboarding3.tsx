import { useEffect, useRef, useState } from "react";
import ActionSheet from "../../components/ActionSheet";

function Onboarding3({ onNext }: { onNext: () => void }) {
  const [exiting, setExiting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  // 넘어가는 0.4초 사이에 건너뛰기를 누르면 이전 타이머가 다시 온보딩으로 되돌리지 않도록 정리
  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleNext = () => {
    setExiting(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(onNext, 400);
  };
  return (
    <>
      <div className="text5-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>한국에 온걸 환영해!</p>
      </div>

      <div className="text123-static absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>한국에서 혼자가</p>
        <p>아니고 싶어?</p>
      </div>

      <ActionSheet
        animationDelay="3.1s"
        exiting={exiting}
        buttons={[
          { label: "그래 맞아", onClick: handleNext, variant: "primary" },
          { label: "어쩌라고! 인사는 받아줄게", onClick: handleNext },
        ]}
      />
    </>
  );
}

export default Onboarding3;
