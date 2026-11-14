import { useEffect } from "react";

function Onboarding2({ onNext }: { onNext: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onNext, 4200);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <>
      <div className="text5-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p className="mb-[1.1rem]">안녕하세요</p>
        <p>Hi</p>
      </div>

      {/* 좁은 기기에서 잘리지 않도록 두 줄로 나눔 */}
      <div className="text123-static absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>한국에 온 걸</p>
        <p>환영해요!</p>
      </div>
    </>
  );
}

export default Onboarding2;
