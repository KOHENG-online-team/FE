import { useState } from "react";
import ActionSheet from "../../components/ActionSheet";

function Onboarding3({ onNext }: { onNext: () => void }) {
  const [exiting, setExiting] = useState(false);

  const handleNext = () => {
    setExiting(true);
    setTimeout(onNext, 400);
  };
  return (
    <>
      <div className="text-blurred-prev-3 absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap">
        <p>지금까지 코넥트에서</p>
        <p>134명의 유학생이</p>
        <p>새 친구를 만났어</p>
      </div>

      {/* 첫 번째 말풍선 (왼쪽) */}
      <div className="onboarding3-card absolute left-[7.7%] top-[35%] rounded-[1.875rem] px-8 py-3">
        <div className="text-base font-medium leading-[1.375rem] text-[#18181a] whitespace-nowrap">
          <p className="mb-0">여기서 만난 사람들과 지금도</p>
          <p>같이 밥 먹어요</p>
        </div>
        <p className="text-[0.8125rem] font-medium leading-[1.375rem] text-[#0088ff]">
          아스가르드 · 멕시코
        </p>
      </div>

      <div className="onboarding3-dots absolute left-[14.4%] top-[46.5%] size-5 rounded-full" />
      <div className="onboarding3-dots absolute left-[19.7%] top-[49%] size-2 rounded-full" />

      {/* 두 번째 말풍선 (오른쪽) */}
      <div
        className="onboarding3-card absolute left-[30%] top-[49%] rounded-[1.875rem] px-8 py-3 text-right"
        style={{ animationDelay: "1.6s" }}
      >
        <div className="text-base font-medium leading-[1.375rem] text-[#18181a] whitespace-nowrap">
          <p className="mb-0">여기서 만난 사람들과 지금도</p>
          <p>같이 밥 먹어요</p>
        </div>
        <p className="text-[0.8125rem] font-medium leading-[1.375rem] text-[#0088ff]">
          알레시아 · 이탈리아
        </p>
      </div>

      <div
        className="onboarding3-dots absolute left-[80.5%] top-[60.5%] size-5 rounded-full"
        style={{ animationDelay: "1.6s" }}
      />
      <div
        className="onboarding3-dots absolute left-[78%] top-[63%] size-2 rounded-full"
        style={{ animationDelay: "1.6s" }}
      />

      <ActionSheet
        animationDelay="2.6s"
        exiting={exiting}
        buttons={[
          { label: "코넥트가 뭐야?", onClick: handleNext },
          { label: "학교 생활에 적응을 하고싶어", onClick: handleNext },
        ]}
      />
    </>
  );
}

export default Onboarding3;
