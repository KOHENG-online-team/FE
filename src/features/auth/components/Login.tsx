import { useState } from "react";
import { SocialLogin } from "@capgo/capacitor-social-login";
import googleLogo from "../../../assets/imgs/login/google-logo.svg";
import appleLogo from "../../../assets/imgs/login/apple-logo.svg";
import glowEllipse from "../../../assets/imgs/login/glow-ellipse.svg";
import { useAuth } from "../../../shared/context/AuthContext";
import { useToast } from "../../../shared/components/ToastProvider";
import { ApiError } from "../../../shared/api";
import type { SocialLoginResult } from "../../../shared/api/auth";
import {
  hasAgreedToTerms,
  openTerms,
  saveTermsAgreement,
} from "../terms";

/** 사용자가 소셜 로그인 창을 직접 닫거나 취소한 경우 에러 토스트를 띄우지 않기 위한 판별. */
function isUserCancelled(error: unknown): boolean {
  return (
    error instanceof Error &&
    "code" in error &&
    (error as { code?: string }).code === "USER_CANCELLED"
  );
}

/** 로그인 실패 토스트 문구. 상세 원인은 콘솔 로그로만 남김 */
function getLoginErrorMessage(error: unknown, providerName: string): string {
  if (error instanceof ApiError && error.status === 409) {
    return "이미 다른 계정에 연결된 소셜 계정입니다.";
  }
  return `${providerName} 로그인에 실패했습니다.`;
}

interface LoginProps {
  onBack: () => void;
  onGoogleLogin?: (result: SocialLoginResult) => void;
  onAppleLogin?: (result: SocialLoginResult) => void;
  titleLines?: [string, string];
  googleLabel?: string;
  showAppleLogin?: boolean;
}

function Login({
  onBack,
  onGoogleLogin,
  onAppleLogin,
  titleLines = ["지금 로그인하고", "모임 참가 신청을 이어가세요!"],
  googleLabel = "Google로 계속하기",
  showAppleLogin = false,
}: LoginProps) {
  const { loginWithGoogle, loginWithApple } = useAuth();
  const { showToast } = useToast();
  // 로그인 진행 중 버튼 연타로 handleGoogleLogin/handleAppleLogin이
  // 중복 실행되는 것을 막기 위한 가드
  const [pendingProvider, setPendingProvider] = useState<
    "google" | "apple" | null
  >(null);
  // 소셜 최초 로그인 시 바로 계정이 생성되므로 로그인 버튼 전에 약관 동의를 받음
  // 이전에 동의하고 로그인한 기기면 미리 체크된 상태로 시작
  const [agreed, setAgreed] = useState(hasAgreedToTerms);
  const loginDisabled = pendingProvider !== null || !agreed;

  const handleGoogleLogin = async () => {
    if (pendingProvider || !agreed) return;
    setPendingProvider("google");
    try {
      const { result } = await SocialLogin.login({
        provider: "google",
        options: { scopes: ["email", "profile"] },
      });
      const idToken = result.responseType === "online" ? result.idToken : null;
      if (!idToken) throw new Error("Google idToken을 받지 못했어요.");

      const authResult = await loginWithGoogle({ identityToken: idToken });
      saveTermsAgreement();
      onGoogleLogin?.(authResult);
    } catch (error) {
      // 사용자가 직접 취소한 경우는 조용히 종료
      if (isUserCancelled(error)) return;
      console.error("[Login] 구글 로그인 실패", error);
      showToast(getLoginErrorMessage(error, "구글"));
    } finally {
      setPendingProvider(null);
    }
  };

  const handleAppleLogin = async () => {
    if (pendingProvider || !agreed) return;
    setPendingProvider("apple");
    try {
      const { result } = await SocialLogin.login({
        provider: "apple",
        options: { scopes: ["email", "name"] },
      });
      const idToken = result.idToken;
      if (!idToken) throw new Error("Apple idToken을 받지 못했어요.");

      const authResult = await loginWithApple({ identityToken: idToken });
      saveTermsAgreement();
      onAppleLogin?.(authResult);
    } catch (error) {
      if (isUserCancelled(error)) return;
      console.error("[Login] 애플 로그인 실패", error);
      showToast(getLoginErrorMessage(error, "애플"));
    } finally {
      setPendingProvider(null);
    }
  };

  return (
    <div
      className="absolute inset-0 z-20 flex flex-col items-center justify-end gap-12 overflow-hidden pt-[19.0625rem] pb-20 pl-[2.6875rem] pr-[2.75rem]"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(255,255,255,0) 0%, #ffffff 57.004%)",
      }}
    >
      <img
        src={glowEllipse}
        alt=""
        className="absolute -left-5.5 top-82.75 size-108.25 pointer-events-none"
      />

      <div className="relative flex flex-col items-center gap-2 text-center">
        <div className="flex flex-col text-title-md font-bold leading-9 text-gray-100">
          <p>{titleLines[0]}</p>
          <p>{titleLines[1]}</p>
        </div>
        <p className="text-[0.9375rem] font-medium tracking-[-0.01875rem] leading-[1.3125rem] text-gray-70">
          로그인 후 참가비 결제가 가능해요.
        </p>
      </div>

      <div className="relative flex w-full flex-col items-start gap-2.5">
        {/* 약관 동의 (필수) - 체크 전에는 로그인 버튼 비활성화 */}
        <div className="flex w-full items-center gap-2 pb-1">
          <button
            type="button"
            role="checkbox"
            aria-checked={agreed}
            onClick={() => setAgreed((prev) => !prev)}
            className="flex min-w-0 flex-1 items-center gap-2 py-1 text-left"
          >
            <span
              aria-hidden
              className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
                agreed
                  ? "border-gray-100 bg-gray-100"
                  : "border-gray-50 bg-white"
              }`}
            >
              {agreed && (
                <svg viewBox="0 0 12 12" className="size-3" fill="none">
                  <path
                    d="M2.5 6.2 5 8.5l4.5-5"
                    stroke="#ffffff"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
            <span className="text-[0.8125rem] font-normal tracking-[-0.01625rem] leading-[1.125rem] text-gray-80">
              (필수) 이용약관 및 커뮤니티 운영정책에 동의합니다
            </span>
          </button>
          <button
            type="button"
            onClick={openTerms}
            className="shrink-0 py-1 text-[0.8125rem] font-normal leading-[1.125rem] text-gray-70 underline underline-offset-2"
          >
            보기
          </button>
        </div>
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loginDisabled}
          className="flex h-13 w-full items-center justify-center gap-[0.9375rem] rounded-[1.25rem] border border-[#ccced3] bg-white p-[0.9375rem] disabled:opacity-50"
        >
          <img src={googleLogo} alt="" className="size-5" />
          <span className="text-[1rem] font-medium text-[#0f0f0f]">
            {googleLabel}
          </span>
        </button>
        {showAppleLogin && (
          <button
            type="button"
            onClick={handleAppleLogin}
            disabled={loginDisabled}
            className="flex h-13 w-full items-center justify-center gap-[0.9375rem] rounded-[1.25rem] border border-[#ccced3] bg-white p-[0.9375rem] disabled:opacity-50"
          >
            <img src={appleLogo} alt="" className="size-5.5" />
            <span className="text-[1rem] font-medium text-[#0f0f0f]">
              애플 로그인
            </span>
          </button>
        )}
        <button
          type="button"
          onClick={onBack}
          className="flex h-12 w-full items-center justify-center"
        >
          <span className="text-[0.875rem] font-normal tracking-[-0.0175rem] text-gray-70">
            돌아가기
          </span>
        </button>
      </div>
    </div>
  );
}

export default Login;
