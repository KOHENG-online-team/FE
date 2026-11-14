import { useEffect } from 'react';

function Onboarding7({ onNext }: { onNext: () => void }) {
  useEffect(() => {
    // 온보딩이 길다는 피드백으로 5.5초 → 3초로 단축
    const timer = setTimeout(onNext, 3000);
    return () => clearTimeout(timer);
  }, [onNext]);
  return (
    <>
      <div className="text5-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>개강파티</p>
      </div>

      <p className="text5-word absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        그리고 더 많은 모임!
      </p>
    </>
  );
}

export default Onboarding7;
