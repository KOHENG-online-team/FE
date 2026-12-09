import i18n from "i18next";
import { Capacitor } from "@capacitor/core";
import { App } from "@capacitor/app";
import { ROUTES } from "./routes";

// 안드로이드는 리스너가 없으면 뒤로가기에 앱이 바로 종료됨.
// iOS는 네이티브 스와이프 제스처를 켜면 최상위 화면에서 로그인/온보딩으로 돌아가는 걸 못 막아서 스와이프를 직접 감지

/** 이전 기록이 있어도 뒤로 가지 않는 최상위 화면 */
const ROOT_PATHS = [ROUTES.home, ROUTES.onboarding(1)];

/** 이 시간 안에 한 번 더 누르면 종료 (안내 토스트 노출 시간과 같게 맞춤) */
export const EXIT_CONFIRM_INTERVAL = 2000;

/** 가로 스크롤 영역과 겹치지 않게 좁게 잡음 */
const SWIPE_EDGE_WIDTH = 24;
const SWIPE_MIN_DISTANCE = 80;

let lastBackPressedAt = 0;
// 사진 보기처럼 화면 위에 띄운 창. 뒤로가기는 화면을 떠나지 않고 맨 위 창부터 닫음
const overlayCloseHandlers: (() => void)[] = [];

/** 띄운 창의 닫기 함수를 등록하고, 창이 사라질 때 호출할 해제 함수를 돌려줌 */
export function registerBackOverlay(close: () => void): () => void {
  overlayCloseHandlers.push(close);
  return () => {
    const index = overlayCloseHandlers.lastIndexOf(close);
    if (index >= 0) overlayCloseHandlers.splice(index, 1);
  };
}

function closeTopOverlay(): boolean {
  const close = overlayCloseHandlers.at(-1);
  close?.();
  return !!close;
}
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
    if (closeTopOverlay()) return;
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
      // 사진 보기처럼 옆으로 넘기는 영역에서는 오른쪽으로 미는 동작이 이전 사진 보기라서 뒤로가기로 보지 않음
      const inSwipeArea =
        e.target instanceof Element && !!e.target.closest("[data-horizontal-swipe]");
      start =
        e.touches.length === 1 && !inSwipeArea && touch.clientX <= SWIPE_EDGE_WIDTH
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
      if (closeTopOverlay()) return;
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

export function initBackButton(): void {
  const platform = Capacitor.getPlatform();
  if (platform === "android") initAndroidBackButton();
  else if (platform === "ios") initIosSwipeBack();
}
