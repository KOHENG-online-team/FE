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

/** 모든 화면을 감싸는 루트 레이아웃 */
function RootLayout() {
  return (
    <>
      <ScreenTracker />
      <div className="relative w-screen h-dvh overflow-hidden">
        {/* TODO: 폴리시 단계에서 라우트 전환 애니메이션 추가 (Capacitor는 웹뷰라 자동으로 안 생김, 직접 구현해야 배포 시에도 보임) */}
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
