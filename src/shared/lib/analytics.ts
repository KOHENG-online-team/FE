import { Capacitor } from "@capacitor/core";
import { FirebaseAnalytics } from "@capacitor-firebase/analytics";
import { matchPath } from "react-router-dom";
import { ROUTE_PATHS } from "./routes";

/**
 * Firebase Analytics는 네이티브(Android/iOS) 앱에서만 수집한다.
 * 웹(로컬 개발)에서는 Firebase JS SDK 설정이 없으므로 모든 호출을 무시한다.
 */
const isEnabled = Capacitor.isNativePlatform();

/**
 * id가 들어가는 경로는 화면 이름을 하나로 묶어야 GA 보고서에서 게시글/모임마다 따로 쪼개지지 않음.
 * 위에서부터 순서대로 매칭하므로 고정 경로(write)를 :id 패턴보다 먼저 둘 것.
 */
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

/** 앱 시작 시 한 번 호출. 네이티브에서 수집을 켜 둔다. */
export function initAnalytics(): void {
  if (!isEnabled) return;
  FirebaseAnalytics.setEnabled({ enabled: true }).catch((error) =>
    warn("setEnabled", error),
  );
}

/** 경로가 바뀔 때마다 화면 조회(screen_view)를 기록 */
export function trackScreen(pathname: string): void {
  if (!isEnabled) return;
  FirebaseAnalytics.setCurrentScreen({
    screenName: toScreenName(pathname),
  }).catch((error) => warn("setCurrentScreen", error));
}

/** 로그인하면 사용자 id, 로그아웃하면 null로 설정 */
export function setAnalyticsUserId(userId: string | null): void {
  if (!isEnabled) return;
  FirebaseAnalytics.setUserId({ userId }).catch((error) =>
    warn("setUserId", error),
  );
}

/** 커스텀 이벤트 기록 (이벤트 목록이 정해지면 각 화면에서 호출) */
export function logAnalyticsEvent(
  name: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (!isEnabled) return;
  FirebaseAnalytics.logEvent({ name, params }).catch((error) =>
    warn("logEvent", error),
  );
}
