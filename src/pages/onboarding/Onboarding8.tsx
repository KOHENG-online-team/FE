import { useState } from 'react';
import ActionSheet from '../../components/ActionSheet';

function Onboarding8({ onNext }: { onNext: () => void }) {
  const [exiting, setExiting] = useState(false);

  const handleNext = () => {
    setExiting(true);
    setTimeout(onNext, 400);
  };
  return (
    <>
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          left: '-9.4375rem',
          top: '-0.25rem',
          width: '43.25rem',
          height: '43.25rem',
          background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(200,230,255,0.2) 40%, transparent 70%)',
        }}
      />

      <p className="text8-appear absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        너도 함께할래?
      </p>

      <ActionSheet
        animationDelay="3.1s"
        exiting={exiting}
        buttons={[
          { label: '이번주 모임 신청하기', onClick: handleNext },
          { label: '학교 생활에 적응을 하고싶어', onClick: handleNext },
        ]}
      />
    </>
  );
}

export default Onboarding8;
