import { Capacitor } from "@capacitor/core";
import { SocialLogin } from "@capgo/capacitor-social-login";

const GOOGLE_WEB_CLIENT_ID = import.meta.env.VITE_GOOGLE_WEB_CLIENT_ID;
const GOOGLE_IOS_CLIENT_ID = import.meta.env.VITE_GOOGLE_IOS_CLIENT_ID;

/**
 * Apple은 플랫폼별로 서로 다른 식별자가 필요하다: iOS는 앱의 번들 ID(네이티브
 * AuthenticationServices 플로우), Android/Web은 별도의 Services ID(OAuth 플로우).
 * VITE_APPLE_CLIENT_ID에는 "<번들 ID>,<Services ID>" 형태로 둘 다 저장한다.
 */
const [APPLE_BUNDLE_ID, APPLE_SERVICES_ID] = (
  import.meta.env.VITE_APPLE_CLIENT_ID ?? ""
)
  .split(",")
  .map((value) => value.trim());
const APPLE_REDIRECT_URL = import.meta.env.VITE_APPLE_REDIRECT_URL;

let initPromise: Promise<void> | null = null;

/**
 * 앱이 켜져 있는 동안 SocialLogin.initialize()를 정확히 한 번만 호출한다.
 * 여러 번 호출해도 안전하다(React StrictMode의 이중 호출 등) - 이후 호출은
 * 진행 중이거나 완료된 동일한 promise를 재사용한다.
 */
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
        // iOS는 AuthenticationServices로 네이티브 로그인하므로 redirectUrl을 빈 문자열로
        // 둬야 한다. Android/Web은 백엔드 콜백 URL이 필요하다.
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

/**
 * 구글/애플 네이티브 로그인 세션을 정리한다. 앱 로그인 상태(우리 서버 토큰)와는 별개로,
 * 로그아웃 후 다시 로그인할 때 이전 구글 계정이 자동 선택되지 않고 계정 선택 창이 뜨게 하기 위함.
 * 어떤 provider로 로그인했는지 따로 저장하지 않으므로 둘 다 시도하고, 실패(미로그인/미지원)는 무시한다.
 */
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
