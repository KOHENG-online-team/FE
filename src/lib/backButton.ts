import { Capacitor } from "@capacitor/core";
import { App } from "@capacitor/app";

/**
 * 안드로이드 하드웨어 뒤로가기 처리.
 * 리스너를 등록하지 않으면 안드로이드 기본 동작으로 앱이 바로 종료되므로 직접 처리한다.
 * (iOS는 뒤로가기 버튼이 없고, 웹은 브라우저가 처리하므로 안드로이드에서만 동작)
 */

/** 더 돌아갈 화면이 없는 최상위 화면 - 여기서는 이전 기록이 있어도 뒤로 가지 않고 종료 안내 */
const ROOT_PATHS = ["/home", "/onboarding/1"];

/** 이 시간 안에 한 번 더 누르면 종료 (안내 토스트 노출 시간과 같게 맞춤) */
export const EXIT_CONFIRM_INTERVAL = 2000;

let lastBackPressedAt = 0;
let showExitToast: ((message: string) => void) | null = null;

/** 토스트는 React(ToastProvider) 안에서만 띄울 수 있어서, 화면 쪽에서 토스트 함수를 등록해 둔다 */
export function setExitToastHandler(
  handler: ((message: string) => void) | null,
): void {
  showExitToast = handler;
}

/** HashRouter라 실제 경로는 # 뒤에 있음 */
function getCurrentPath(): string {
  return window.location.hash.replace(/^#/, "").split("?")[0] || "/";
}

/** 앱 시작 시 한 번 호출 */
export function initBackButton(): void {
  if (Capacitor.getPlatform() !== "android") return;

  App.addListener("backButton", ({ canGoBack }) => {
    if (canGoBack && !ROOT_PATHS.includes(getCurrentPath())) {
      window.history.back();
      return;
    }

    const now = Date.now();
    if (now - lastBackPressedAt < EXIT_CONFIRM_INTERVAL) {
      App.exitApp();
      return;
    }
    lastBackPressedAt = now;
    showExitToast?.("한 번 더 누르면 앱이 종료됩니다.");
  }).catch((error) => {
    console.error("[BackButton] 리스너 등록 실패", error);
  });
}
