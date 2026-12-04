import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { trackScreen } from "../shared/lib/analytics";
import { ToastProvider } from "../shared/components/ToastProvider";
import { useToast } from "../shared/hooks/useToast";
import {
  EXIT_CONFIRM_INTERVAL,
  setExitToastHandler,
} from "../shared/lib/backButton";

/** 웹뷰 안의 화면 전환은 Firebase가 자동으로 못 잡아서 경로가 바뀔 때마다 직접 기록 */
function ScreenTracker() {
  const { pathname } = useLocation();
  useEffect(() => {
    trackScreen(pathname);
  }, [pathname]);
  return null;
}

// 뒤로가기 리스너는 main.tsx에서 등록하고 토스트만 여기서 넘김. 큰 글꼴 기기에서 넘치지 않게 multiline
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

function RootLayout() {
  return (
    <>
      <ScreenTracker />
      <div className="relative w-screen h-dvh overflow-hidden">
        {/* TODO: 라우트 전환 애니메이션 (웹뷰라 자동으로 안 생겨 직접 구현 필요) */}
        {/* Toast가 이 영역 기준으로 위치를 잡아서 ToastProvider는 App이 아닌 여기에 둠 */}
        <ToastProvider>
          <BackButtonToastBridge />
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </ToastProvider>
      </div>
    </>
  );
}

export default RootLayout;
