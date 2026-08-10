import { useEffect } from "react";

function Onboarding2({ onNext }: { onNext: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onNext, 4200);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <>
      <div className="text5-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p className="mb-[1.1rem]">안녕</p>
        <p>Hi</p>
      </div>

      <p className="text123-static absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        한국에 온걸 환영해!
      </p>
    </>
  );
}

export default Onboarding2;
