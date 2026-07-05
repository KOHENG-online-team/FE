import { lazy, Suspense, startTransition, useEffect, useState } from "react";
import bgVideo from "./assets/videos/bg.mp4";

const loadOnboarding = () => import("./pages/onboarding/Onboarding");
const loadOnboarding2 = () => import("./pages/onboarding/Onboarding2");
const loadOnboarding3 = () => import("./pages/onboarding/Onboarding3");
const loadOnboarding4 = () => import("./pages/onboarding/Onboarding4");
const loadOnboarding5 = () => import("./pages/onboarding/Onboarding5");
const loadOnboarding6 = () => import("./pages/onboarding/Onboarding6");
const loadOnboarding7 = () => import("./pages/onboarding/Onboarding7");
const loadOnboarding8 = () => import("./pages/onboarding/Onboarding8");
const loadHome = () => import("./pages/home/Home");

const Onboarding = lazy(loadOnboarding);
const Onboarding2 = lazy(loadOnboarding2);
const Onboarding3 = lazy(loadOnboarding3);
const Onboarding4 = lazy(loadOnboarding4);
const Onboarding5 = lazy(loadOnboarding5);
const Onboarding6 = lazy(loadOnboarding6);
const Onboarding7 = lazy(loadOnboarding7);
const Onboarding8 = lazy(loadOnboarding8);
const Home = lazy(loadHome);

const preloadByStep: Record<number, () => Promise<unknown>> = {
  1: loadOnboarding2,
  2: loadOnboarding3,
  3: loadOnboarding4,
  4: loadOnboarding5,
  5: loadOnboarding6,
  6: loadOnboarding7,
  7: loadOnboarding8,
  8: loadHome,
};

function App() {
  const [step, setStep] = useState(9);

  useEffect(() => {
    preloadByStep[step]?.();
  }, [step]);

  const goToStep = (nextStep: number) => {
    startTransition(() => {
      setStep(nextStep);
    });
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {step < 9 && (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src={bgVideo}
          autoPlay
          loop
          muted
          playsInline
        />
      )}
      <Suspense fallback={null}>
        {step === 1 && <Onboarding onNext={() => goToStep(2)} />}
        {step === 2 && <Onboarding2 onNext={() => goToStep(3)} />}
        {step === 3 && <Onboarding3 onNext={() => goToStep(4)} />}
        {step === 4 && <Onboarding4 onNext={() => goToStep(5)} />}
        {step === 5 && <Onboarding5 onNext={() => goToStep(6)} />}
        {step === 6 && <Onboarding6 onNext={() => goToStep(7)} />}
        {step === 7 && <Onboarding7 onNext={() => goToStep(8)} />}
        {step === 8 && <Onboarding8 onNext={() => goToStep(9)} />}
        {step === 9 && <Home />}
      </Suspense>
    </div>
  );
}

export default App;
