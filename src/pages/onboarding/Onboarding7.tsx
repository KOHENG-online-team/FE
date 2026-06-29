import { useEffect } from 'react';

function Onboarding7({ onNext }: { onNext: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onNext, 5500);
    return () => clearTimeout(timer);
  }, [onNext]);
  return (
    <>
      <div className="text5-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>개강파티</p>
      </div>

      <p className="text5-word absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        등등
      </p>
    </>
  );
}

export default Onboarding7;
