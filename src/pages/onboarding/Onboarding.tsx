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
      <div className="text123-static absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p className="mb-[1.1rem]">안녕</p>
        <p>Hi</p>
      </div>
      <ActionSheet
        animationDelay="3.1s"
        exiting={exiting}
        buttons={[
          { label: "Hi! Nice to meet you!", onClick: handleNext, variant: "primary" },
          { label: "안녕하세요", onClick: handleNext },
        ]}
      />
    </>
  );
}

export default Onboarding;
