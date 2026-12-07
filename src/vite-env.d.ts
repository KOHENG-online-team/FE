/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_GOOGLE_WEB_CLIENT_ID: string;
  readonly VITE_GOOGLE_IOS_CLIENT_ID: string;
  /** "<iOS 번들 ID>,<Android/Web Services ID>" (shared/lib/socialLogin.ts 참고) */
  readonly VITE_APPLE_CLIENT_ID: string;
  readonly VITE_APPLE_REDIRECT_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
