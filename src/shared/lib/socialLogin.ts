import { Capacitor } from "@capacitor/core";
import { SocialLogin } from "@capgo/capacitor-social-login";

const GOOGLE_WEB_CLIENT_ID = import.meta.env.VITE_GOOGLE_WEB_CLIENT_ID;
const GOOGLE_IOS_CLIENT_ID = import.meta.env.VITE_GOOGLE_IOS_CLIENT_ID;

// Apple은 iOS는 번들 ID, Android/Web은 Services ID가 필요해서
// VITE_APPLE_CLIENT_ID에 "<번들 ID>,<Services ID>"로 둘 다 저장
const [APPLE_BUNDLE_ID, APPLE_SERVICES_ID] = (
  import.meta.env.VITE_APPLE_CLIENT_ID ?? ""
)
  .split(",")
  .map((value) => value.trim());
const APPLE_REDIRECT_URL = import.meta.env.VITE_APPLE_REDIRECT_URL;

let initPromise: Promise<void> | null = null;

// StrictMode 이중 호출 등에도 initialize가 한 번만 실행되도록 promise를 재사용
export function initSocialLogin(): Promise<void> {
  if (!initPromise) {
    const isIOS = Capacitor.getPlatform() === "ios";

    initPromise = SocialLogin.initialize({
      google: {
        webClientId: GOOGLE_WEB_CLIENT_ID,
        iOSClientId: GOOGLE_IOS_CLIENT_ID,
        iOSServerClientId: GOOGLE_WEB_CLIENT_ID,
        mode: "online",
      },
      apple: {
        clientId: isIOS ? APPLE_BUNDLE_ID : APPLE_SERVICES_ID,
        // iOS는 네이티브 로그인이라 redirectUrl을 비워야 하고, Android/Web은 백엔드 콜백 URL 필요
        redirectUrl: isIOS ? "" : APPLE_REDIRECT_URL,
        useProperTokenExchange: true,
      },
    }).catch((error) => {
      initPromise = null;
      throw error;
    });
  }
  return initPromise;
}

// 재로그인 때 이전 구글 계정이 자동 선택되지 않게 네이티브 세션을 정리.
// 어떤 provider로 로그인했는지 저장하지 않아 둘 다 시도하고 실패는 무시
export async function logoutSocialLogin(): Promise<void> {
  try {
    await initSocialLogin();
  } catch {
    return;
  }
  await Promise.allSettled([
    SocialLogin.logout({ provider: "google" }),
    SocialLogin.logout({ provider: "apple" }),
  ]);
}
