import { useEffect } from 'react';

function Onboarding2({ onNext }: { onNext: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onNext, 8500);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <>
      <div className="text-blurred-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap">
        <p>한국에서 혼자가</p>
        <p>아니고 싶어?</p>
      </div>
      <div className="text-appear absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap">
        <p>많은 유학생이</p>
        <p>너와 같은 고민을 해</p>
      </div>
      <div className="text-appear-2 absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap">
        <p>지금까지 코넥트에서</p>
        <p>134명의 유학생이</p>
        <p>새 친구를 만났어</p>
      </div>
    </>
  );
}

export default Onboarding2;
