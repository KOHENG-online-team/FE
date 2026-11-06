import {
  lazy,
  Suspense,
  startTransition,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  HashRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { LuChevronsRight } from "react-icons/lu";
import { trackScreen } from "./lib/analytics";
import bgVideo from "./assets/videos/bg.mp4";
import bgPoster from "./assets/imgs/onboarding/bg-poster.jpg";
import { AppliedMeetupsProvider } from "./pages/home/AppliedMeetupsContext";
import { ToastProvider, useToast } from "./components/ToastProvider";
import {
  EXIT_CONFIRM_INTERVAL,
  setExitToastHandler,
} from "./lib/backButton";
import { AuthProvider, useAuth } from "./context/AuthContext";

const loadOnboarding = () => import("./pages/onboarding/Onboarding");
const loadOnboarding2 = () => import("./pages/onboarding/Onboarding2");
const loadOnboarding3 = () => import("./pages/onboarding/Onboarding3");
const loadOnboarding4 = () => import("./pages/onboarding/Onboarding4");
const loadOnboarding5 = () => import("./pages/onboarding/Onboarding5");
const loadOnboarding6 = () => import("./pages/onboarding/Onboarding6");
const loadOnboarding7 = () => import("./pages/onboarding/Onboarding7");
const loadOnboarding8 = () => import("./pages/onboarding/Onboarding8");
const loadHome = () => import("./pages/home/Home");
const loadMeetupDetail = () => import("./pages/detail/MeetupDetailRoute");
const loadCommunity = () => import("./pages/community/Community");
const loadCommunityPostDetail = () =>
  import("./pages/community/CommunityPostDetail");
const loadCommunityWrite = () => import("./pages/community/CommunityWrite");
const loadMyPage = () => import("./pages/mypage/MyPage");
const loadCountrySelect = () => import("./pages/mypage/CountrySelect");
const loadSchoolVerify = () => import("./pages/login/SchoolVerify");
const loadSchoolVerifyComplete = () =>
  import("./pages/login/SchoolVerifyComplete");

const Onboarding = lazy(loadOnboarding);
const Onboarding2 = lazy(loadOnboarding2);
const Onboarding3 = lazy(loadOnboarding3);
const Onboarding4 = lazy(loadOnboarding4);
const Onboarding5 = lazy(loadOnboarding5);
const Onboarding6 = lazy(loadOnboarding6);
const Onboarding7 = lazy(loadOnboarding7);
const Onboarding8 = lazy(loadOnboarding8);
const Home = lazy(loadHome);
const MeetupDetailRoute = lazy(loadMeetupDetail);
const Community = lazy(loadCommunity);
const CommunityPostDetail = lazy(loadCommunityPostDetail);
const CommunityWrite = lazy(loadCommunityWrite);
const MyPage = lazy(loadMyPage);
const CountrySelect = lazy(loadCountrySelect);
const SchoolVerify = lazy(loadSchoolVerify);
const SchoolVerifyComplete = lazy(loadSchoolVerifyComplete);

const onboardingSteps = [
  Onboarding,
  Onboarding2,
  Onboarding3,
  Onboarding4,
  Onboarding5,
  Onboarding6,
  Onboarding7,
  Onboarding8,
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
  // 배경에는 poster 이미지를 항상 깔고, 비디오는 실제로 재생이 시작('playing')된 뒤에만 보여줌
  // (저전력 모드 등으로 자동재생이 막히면 비디오는 계속 숨겨진 채 poster만 보임)
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    if (!isValidStep) return;
    const preload =
      step === TOTAL_ONBOARDING_STEPS ? loadHome : onboardingLoaders[step];
    preload?.();
  }, [step, isValidStep]);

  // iOS 프로덕션 빌드에서는 이 영상이 capacitor:// 로컬 스킴으로 서빙되는데,
  // WKWebView가 이 스킴의 <video src> 스트리밍(Range 요청)을 제대로 처리 못 해
  // 자동재생/인라인재생이 깨지는 알려진 버그가 있음
  // (https://github.com/ionic-team/capacitor/issues/6790, #7258).
  // fetch()로 영상을 통째로 받아 Blob URL로 바꿔서 우회.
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
        // 재생이 막혀도 비디오는 opacity 0 상태로 남아 있으므로 별도 처리 없이 poster만 보임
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
    return <Navigate to="/onboarding/1" replace />;
  }

  const StepComponent = onboardingSteps[step - 1];
  const goNext = () => {
    startTransition(() => {
      navigate(
        step === TOTAL_ONBOARDING_STEPS ? "/home" : `/onboarding/${step + 1}`,
      );
    });
  };

  // 온보딩이 길다는 피드백으로 추가. 마지막 단계의 로그인 화면을 바로 열도록 state를 넘김
  const skipToLogin = () => {
    startTransition(() => {
      navigate(`/onboarding/${TOTAL_ONBOARDING_STEPS}`, {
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
      <StepComponent onNext={goNext} />
      {step < TOTAL_ONBOARDING_STEPS && (
        <button
          type="button"
          aria-label="건너뛰기"
          onClick={skipToLogin}
          className="absolute right-4 top-[max(1rem,calc(env(safe-area-inset-top)+0.5rem))] z-10 flex size-11 items-center justify-center text-white"
        >
          <LuChevronsRight className="size-7" />
        </button>
      )}
    </>
  );
}

/**
 * 앱을 완전히 종료했다가 다시 열면 HashRouter가 빈 경로로 시작해서 아래 경로들과
 * 매칭되는 게 없어 catch-all로 떨어짐. 이때 로그인 세션이 살아있는지 확인 안 하면
 * 이미 로그인된 사용자도 매번 온보딩부터 다시 보게 됨 - 로그인 상태면 /home으로 보냄.
 */
function RootRedirect() {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  return <Navigate to={isAuthenticated ? "/home" : "/onboarding/1"} replace />;
}

/**
 * HashRouter는 # 뒤 경로만 바뀌어서 Firebase가 화면 전환을 자동으로 못 잡음 - 경로가 바뀔 때마다 직접 기록.
 */
function ScreenTracker() {
  const { pathname } = useLocation();
  useEffect(() => {
    trackScreen(pathname);
  }, [pathname]);
  return null;
}

/**
 * 안드로이드 뒤로가기 종료 안내 토스트 연결 (리스너는 main.tsx에서 등록, 토스트만 여기서 넘김).
 * 기기 글꼴이 커도 토스트 밖으로 글자가 넘치지 않게 multiline(자동 줄바꿈)으로 띄움
 */
function BackButtonToastBridge() {
  const { showToast } = useToast();
  useEffect(() => {
    setExitToastHandler((message) =>
      showToast(message, EXIT_CONFIRM_INTERVAL, true),
    );
    return () => setExitToastHandler(null);
  }, [showToast]);
  return null;
}

function App() {
  return (
    <AuthProvider>
      <AppliedMeetupsProvider>
        <HashRouter>
          <ScreenTracker />
          <div className="relative w-screen h-dvh overflow-hidden">
            {/* TODO: 폴리시 단계에서 라우트 전환 애니메이션 추가 (Capacitor는 웹뷰라 자동으로 안 생김, 직접 구현해야 배포 시에도 보임) */}
            <ToastProvider>
              <BackButtonToastBridge />
              <Suspense fallback={null}>
                <Routes>
                  <Route
                    path="/onboarding/:step"
                    element={<OnboardingRoute />}
                  />
                  <Route path="/home" element={<Home />} />
                  <Route
                    path="/home/meetup/:id"
                    element={<MeetupDetailRoute />}
                  />
                  <Route path="/home/community" element={<Community />} />
                  <Route
                    path="/home/community/write"
                    element={<CommunityWrite />}
                  />
                  <Route
                    path="/home/community/:id"
                    element={<CommunityPostDetail />}
                  />
                  <Route path="/mypage" element={<MyPage />} />
                  <Route path="/mypage/country" element={<CountrySelect />} />
                  <Route path="/verify" element={<SchoolVerify />} />
                  <Route
                    path="/verify-complete"
                    element={<SchoolVerifyComplete />}
                  />
                  <Route path="*" element={<RootRedirect />} />
                </Routes>
              </Suspense>
            </ToastProvider>
          </div>
        </HashRouter>
      </AppliedMeetupsProvider>
    </AuthProvider>
  );
}

export default App;
