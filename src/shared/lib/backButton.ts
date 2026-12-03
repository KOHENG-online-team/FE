import i18n from "i18next";
import { Capacitor } from "@capacitor/core";
import { App } from "@capacitor/app";
import { ROUTES } from "./routes";

/**
 * 네이티브 앱 뒤로가기 처리.
 * - 안드로이드: 하드웨어 뒤로가기 버튼. 리스너를 등록하지 않으면 안드로이드 기본 동작으로 앱이 바로 종료됨
 * - iOS: 뒤로가기 버튼이 없고 Capacitor가 WebView 스와이프 제스처를 꺼 두므로,
 *   화면 왼쪽 끝에서 오른쪽으로 쓸어 넘기는 동작을 직접 감지
 *   (네이티브 제스처를 켜면 최상위 화면에서 로그인/온보딩으로 돌아가는 걸 막을 수 없어서 웹에서 처리)
 * - 웹은 브라우저가 처리하므로 아무것도 하지 않음
 */

/** 더 돌아갈 화면이 없는 최상위 화면 - 여기서는 이전 기록이 있어도 뒤로 가지 않음 */
const ROOT_PATHS = [ROUTES.home, ROUTES.onboarding(1)];

/** 이 시간 안에 한 번 더 누르면 종료 (안내 토스트 노출 시간과 같게 맞춤) */
export const EXIT_CONFIRM_INTERVAL = 2000;

/** iOS 스와이프: 왼쪽 끝 이 폭 안에서 시작한 터치만 뒤로가기로 인식 (가로 스크롤 영역과 겹치지 않게 좁게) */
const SWIPE_EDGE_WIDTH = 24;
/** iOS 스와이프: 이만큼 이상 오른쪽으로 끌어야 뒤로가기 */
const SWIPE_MIN_DISTANCE = 80;

let lastBackPressedAt = 0;
let showExitToast: ((message: string) => void) | null = null;

/** 토스트는 React(ToastProvider) 안에서만 띄울 수 있어서, 화면 쪽에서 토스트 함수를 등록해 둔다 */
export function setExitToastHandler(
  handler: ((message: string) => void) | null,
): void {
  showExitToast = handler;
}

function getCurrentPath(): string {
  return window.location.pathname;
}

function isRootPath(): boolean {
  return ROOT_PATHS.includes(getCurrentPath());
}

function initAndroidBackButton(): void {
  App.addListener("backButton", ({ canGoBack }) => {
    if (canGoBack && !isRootPath()) {
      window.history.back();
      return;
    }

    const now = Date.now();
    if (now - lastBackPressedAt < EXIT_CONFIRM_INTERVAL) {
      App.exitApp();
      return;
    }
    lastBackPressedAt = now;
    showExitToast?.(i18n.t("common.exitConfirm"));
  }).catch((error) => {
    console.error("[BackButton] 리스너 등록 실패", error);
  });
}

function initIosSwipeBack(): void {
  let start: { x: number; y: number } | null = null;

  document.addEventListener(
    "touchstart",
    (e) => {
      const touch = e.touches[0];
      start =
        e.touches.length === 1 && touch.clientX <= SWIPE_EDGE_WIDTH
          ? { x: touch.clientX, y: touch.clientY }
          : null;
    },
    { passive: true },
  );

  document.addEventListener(
    "touchend",
    (e) => {
      if (!start) return;
      const touch = e.changedTouches[0];
      const dx = touch.clientX - start.x;
      const dy = Math.abs(touch.clientY - start.y);
      start = null;

      // 세로 스크롤과 구분하기 위해 가로로 충분히, 세로보다 확실히 더 움직였을 때만 인식
      if (dx < SWIPE_MIN_DISTANCE || dy > dx / 2) return;
      // iOS는 앱을 코드로 종료하면 안 되므로(애플 가이드라인) 최상위 화면에서는 아무것도 안 함
      if (isRootPath() || window.history.length <= 1) return;
      window.history.back();
    },
    { passive: true },
  );

  document.addEventListener(
    "touchcancel",
    () => {
      start = null;
    },
    { passive: true },
  );
}

/** 앱 시작 시 한 번 호출 */
export function initBackButton(): void {
  const platform = Capacitor.getPlatform();
  if (platform === "android") initAndroidBackButton();
  else if (platform === "ios") initIosSwipeBack();
}
