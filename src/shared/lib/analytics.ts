import { Capacitor } from "@capacitor/core";
import { FirebaseAnalytics } from "@capacitor-firebase/analytics";
import { matchPath } from "react-router-dom";
import { ROUTE_PATHS } from "./routes";

// 네이티브 앱에서만 수집. 웹(로컬 개발)은 Firebase JS SDK 설정이 없어 모든 호출을 무시
const isEnabled = Capacitor.isNativePlatform();

// id가 들어간 경로를 화면 이름 하나로 묶어 GA 보고서가 게시글/모임마다 쪼개지지 않게 함.
// 위에서부터 매칭하므로 고정 경로(write)를 :id 패턴보다 먼저 둘 것
const SCREEN_PATTERNS = [
  ROUTE_PATHS.meetupDetail,
  ROUTE_PATHS.communityWrite,
  ROUTE_PATHS.communityPost,
];

function toScreenName(pathname: string): string {
  const pattern = SCREEN_PATTERNS.find((p) => matchPath(p, pathname));
  return pattern ?? pathname;
}

function warn(action: string, error: unknown) {
  console.warn(`[Analytics] ${action} failed`, error);
}

export function initAnalytics(): void {
  if (!isEnabled) return;
  FirebaseAnalytics.setEnabled({ enabled: true }).catch((error) =>
    warn("setEnabled", error),
  );
}

export function trackScreen(pathname: string): void {
  if (!isEnabled) return;
  FirebaseAnalytics.setCurrentScreen({
    screenName: toScreenName(pathname),
  }).catch((error) => warn("setCurrentScreen", error));
}

export function setAnalyticsUserId(userId: string | null): void {
  if (!isEnabled) return;
  FirebaseAnalytics.setUserId({ userId }).catch((error) =>
    warn("setUserId", error),
  );
}

export function logAnalyticsEvent(
  name: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (!isEnabled) return;
  FirebaseAnalytics.logEvent({ name, params }).catch((error) =>
    warn("logEvent", error),
  );
}
