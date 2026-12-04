import {
  lazy,
  startTransition,
  useEffect,
  useRef,
  useState,
  type ComponentType,
} from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import bgVideo from "../../assets/videos/bg.mp4";
import bgPoster from "../../assets/imgs/onboarding/bg-poster.jpg";
import { ROUTES } from "../../shared/lib/routes";

const loadOnboarding = () => import("./Onboarding");
const loadOnboarding2 = () => import("./Onboarding2");
const loadOnboarding3 = () => import("./Onboarding3");
const loadOnboarding4 = () => import("./Onboarding4");
const loadOnboarding5 = () => import("./Onboarding5");
const loadOnboarding6 = () => import("./Onboarding6");
const loadOnboarding7 = () => import("./Onboarding7");
const loadOnboarding8 = () => import("./Onboarding8");
const loadHome = () => import("../home/Home");

interface OnboardingStepProps {
  onNext: () => void;
  onSkip: () => void;
}

const onboardingSteps: ComponentType<OnboardingStepProps>[] = [
  lazy(loadOnboarding),
  lazy(loadOnboarding2),
  lazy(loadOnboarding3),
  lazy(loadOnboarding4),
  lazy(loadOnboarding5),
  lazy(loadOnboarding6),
  lazy(loadOnboarding7),
  lazy(loadOnboarding8),
];

const onboardingLoaders = [
  loadOnboarding,
  loadOnboarding2,
  loadOnboarding3,
  loadOnboarding4,
  loadOnboarding5,
  loadOnboarding6,
  loadOnboarding7,
  loadOnboarding8,
];

const TOTAL_ONBOARDING_STEPS = onboardingSteps.length;

function OnboardingRoute() {
  const { step: stepParam } = useParams();
  const navigate = useNavigate();
  const step = Number(stepParam);
  const isValidStep =
    Number.isInteger(step) && step >= 1 && step <= TOTAL_ONBOARDING_STEPS;
  const videoRef = useRef<HTMLVideoElement>(null);
  // 비디오는 재생이 시작('playing')된 뒤에만 보여줌. 저전력 모드 등으로 자동재생이 막히면 poster만 보임
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    if (!isValidStep) return;
    const preload =
      step === TOTAL_ONBOARDING_STEPS ? loadHome : onboardingLoaders[step];
    preload?.();
  }, [step, isValidStep]);

  // iOS WKWebView가 capacitor:// 스킴의 영상 Range 요청을 처리 못 해 자동재생이 깨지는 버그 우회
  // (https://github.com/ionic-team/capacitor/issues/6790, #7258). 영상을 통째로 받아 Blob URL로 재생
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let objectUrl: string | null = null;
    let cancelled = false;

    fetch(bgVideo)
      .then((res) => res.blob())
      .then((blob) => {
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        video.src = objectUrl;
        video.muted = true;
        video.play()?.catch((error) => {
          console.error("[OnboardingRoute] 배경 비디오 자동재생 실패", error);
        });
      })
      .catch((error) => {
        console.error("[OnboardingRoute] 배경 비디오 로드 실패", error);
      });

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  if (!isValidStep) {
    return <Navigate to={ROUTES.onboarding(1)} replace />;
  }

  const StepComponent = onboardingSteps[step - 1];
  const goNext = () => {
    startTransition(() => {
      navigate(
        step === TOTAL_ONBOARDING_STEPS ? ROUTES.home : ROUTES.onboarding(step + 1),
      );
    });
  };

  // "바로 로그인하기": 마지막 단계의 로그인 화면을 바로 열도록 state를 넘김
  const skipToLogin = () => {
    startTransition(() => {
      navigate(ROUTES.onboarding(TOTAL_ONBOARDING_STEPS), {
        state: { showLogin: true },
      });
    });
  };

  return (
    <>
      <img
        src={bgPoster}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <video
        ref={videoRef}
        className={`bg-video absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
          videoPlaying ? "opacity-100" : "opacity-0"
        }`}
        onPlaying={() => setVideoPlaying(true)}
        autoPlay
        loop
        muted
        playsInline
        webkit-playsinline="true"
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback"
      />
      <StepComponent onNext={goNext} onSkip={skipToLogin} />
    </>
  );
}

export default OnboardingRoute;
