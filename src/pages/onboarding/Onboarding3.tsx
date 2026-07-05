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

      {/* 말풍선 두 개를 flex column으로 묶어 반응형 처리 */}
      <div
        className="absolute left-0 top-[35%] w-full flex flex-col px-[7.7%]"
        style={{ gap: "1.75rem" }}
      >
        {/* 첫 번째 말풍선 그룹 (왼쪽) */}
        <div className="relative self-start">
          <div className="onboarding3-card rounded-[1.5rem] px-[2rem] py-[0.8rem] max-w-[64vw]">
            <div className="text-base font-medium leading-[1.4rem] text-[#18181a]">
              <p className="mb-0">여기서 만난 사람들과 지금도</p>
              <p>같이 밥 먹어요</p>
            </div>
            <p className="text-[0.8125rem] font-medium leading-[1.4rem] text-[#0088ff]">
              아스가르드 · 멕시코
            </p>
          </div>

          <div
            className="onboarding3-dots absolute left-[1.625rem] size-5 rounded-full"
            style={{ top: "calc(100% + 4px)" }}
          />
          <div
            className="onboarding3-dots absolute left-[2.9375rem] size-2 rounded-full"
            style={{ top: "calc(100% + 24px)" }}
          />
        </div>

        {/* 두 번째 말풍선 그룹 (오른쪽) */}
        <div className="relative self-end">
          <div
            className="onboarding3-card rounded-[1.5rem] px-[2rem] py-[0.8rem] text-right max-w-[64vw]"
            style={{ animationDelay: "1.6s" }}
          >
            <div className="text-base font-medium leading-[1.4rem] text-[#18181a]">
              <p className="mb-0">여기서 만난 사람들과 지금도</p>
              <p>같이 밥 먹어요</p>
            </div>
            <p className="text-[0.8125rem] font-medium leading-[1.4rem] text-[#0088ff]">
              알레시아 · 이탈리아
            </p>
          </div>
          <div
            className="onboarding3-dots absolute size-5 rounded-full"
            style={{
              right: "0.875rem",
              top: "calc(100% + 4px)",
              animationDelay: "1.6s",
            }}
          />
          <div
            className="onboarding3-dots absolute size-2 rounded-full"
            style={{
              right: "2.1875rem",
              top: "calc(100% + 24px)",
              animationDelay: "1.6s",
            }}
          />
        </div>
      </div>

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
