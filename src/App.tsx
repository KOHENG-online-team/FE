import { useState } from 'react';
import Onboarding from './pages/onboarding/Onboarding';
import Onboarding2 from './pages/onboarding/Onboarding2';
import Onboarding3 from './pages/onboarding/Onboarding3';
import Onboarding4 from './pages/onboarding/Onboarding4';
import Onboarding5 from './pages/onboarding/Onboarding5';
import Onboarding6 from './pages/onboarding/Onboarding6';
import Onboarding7 from './pages/onboarding/Onboarding7';
import Onboarding8 from './pages/onboarding/Onboarding8';
import Home from './pages/home/Home';

function App() {
  const [step, setStep] = useState(1);

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {step < 9 && (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/src/assets/videos/bg.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
      )}
      {step === 1 && <Onboarding onNext={() => setStep(2)} />}
      {step === 2 && <Onboarding2 onNext={() => setStep(3)} />}
      {step === 3 && <Onboarding3 onNext={() => setStep(4)} />}
      {step === 4 && <Onboarding4 onNext={() => setStep(5)} />}
      {step === 5 && <Onboarding5 onNext={() => setStep(6)} />}
      {step === 6 && <Onboarding6 onNext={() => setStep(7)} />}
      {step === 7 && <Onboarding7 onNext={() => setStep(8)} />}
      {step === 8 && <Onboarding8 onNext={() => setStep(9)} />}
      {step === 9 && <Home />}
    </div>
  );
}

export default App;
