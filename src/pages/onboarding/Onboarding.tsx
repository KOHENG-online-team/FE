import { useState } from "react";
import ActionSheet from "../../components/ActionSheet";

function Onboarding({ onNext }: { onNext: () => void }) {
  const [exiting, setExiting] = useState(false);

  const handleNext = () => {
    setExiting(true);
    setTimeout(onNext, 400);
  };

  return (
    <>
      <div className="text-title absolute left-1/2 -translate-x-1/2 top-[34%] w-[59%] text-center">
        <p className="mb-[1.1rem]">안녕</p>
        <p>Hi</p>
      </div>

      <p className="text-next absolute top-[34%] left-[calc(50%-9rem)]">
        한국에 온걸 환영해!
      </p>
      <div className="text-next-2 absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap">
        <p>한국에서 혼자가</p>
        <p>아니고 싶어?</p>
      </div>
      <ActionSheet
        exiting={exiting}
        buttons={[
          { label: "그래 맞아", onClick: handleNext },
          { label: "어쩌라고 ! 인사는 받아줄게", onClick: handleNext },
        ]}
      />
    </>
  );
}

export default Onboarding;
