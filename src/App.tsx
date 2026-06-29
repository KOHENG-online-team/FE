import { useState } from 'react';
import Onboarding from './pages/onboarding/Onboarding';
import Onboarding2 from './pages/onboarding/Onboarding2';
import Onboarding3 from './pages/onboarding/Onboarding3';

function App() {
  const [step, setStep] = useState(1);

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/src/assets/videos/bg.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      {step === 1 && <Onboarding onNext={() => setStep(2)} />}
      {step === 2 && <Onboarding2 onNext={() => setStep(3)} />}
      {step === 3 && <Onboarding3 />}
    </div>
  );
}

export default App;
