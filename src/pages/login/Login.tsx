import { useState } from "react";
import { SocialLogin } from "@capgo/capacitor-social-login";
import googleLogo from "../../assets/imgs/login/google-logo.svg";
import appleLogo from "../../assets/imgs/login/apple-logo.svg";
import glowEllipse from "../../assets/imgs/login/glow-ellipse.svg";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../components/ToastProvider";
import { ApiError } from "../../api";
import type { SocialLoginResult } from "../../api/auth";

/** 사용자가 소셜 로그인 창을 직접 닫거나 취소한 경우 에러 토스트를 띄우지 않기 위한 판별. */
function isUserCancelled(error: unknown): boolean {
  return (
    error instanceof Error &&
    "code" in error &&
    (error as { code?: string }).code === "USER_CANCELLED"
  );
}

/**
 * 에러 원인을 토스트에 그대로 노출하기 위해 code/status/message를 뽑아낸다.
 * TODO: 소셜 로그인 이슈 분석용 임시 조치. 원인 파악 끝나면 구글/애플 토스트 모두
 * 짧은 고정 문구로 되돌리고, 상세 원인은 로그로만 남길 것.
 */
function getErrorDetail(error: unknown): string {
  if (error instanceof ApiError) {
    const code = error.code ? ` ${error.code}` : "";
    return `[${error.status}${code}] ${error.message}`;
  }
  if (error instanceof Error) {
    const code = "code" in error ? (error as { code?: string }).code : undefined;
    return code ? `[${code}] ${error.message}` : error.message;
  }
  return String(error);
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

  const handleGoogleLogin = async () => {
    if (pendingProvider) return;
    setPendingProvider("google");
    // TODO: 실기기에서 콘솔을 못 봐서(Mac 없음) 각 단계를 토스트로 임시 노출.
    // 어디서 멈추는지 확인되면 이 단계별 토스트는 전부 제거할 것
    try {
      showToast("1/4 구글 로그인 시작", 4000, true);
      const { result } = await SocialLogin.login({
        provider: "google",
        options: { scopes: ["email", "profile"] },
      });
      const idToken = result.responseType === "online" ? result.idToken : null;
      console.log("[SocialLogin] Google idToken:", idToken);
      showToast(
        `2/4 네이티브 로그인 완료 (idToken ${idToken ? "O" : "X"})`,
        4000,
        true,
      );
      if (!idToken) throw new Error("Google idToken을 받지 못했어요.");

      const authResult = await loginWithGoogle({ identityToken: idToken });
      showToast("3/4 서버 로그인 완료", 4000, true);
      onGoogleLogin?.(authResult);
      showToast("4/4 화면 이동 호출됨", 4000, true);
    } catch (error) {
      if (isUserCancelled(error)) {
        showToast(`취소로 판단돼 중단됨: ${getErrorDetail(error)}`, 5000, true);
        return;
      }
      // TODO: 원인 분석용 임시 문구. 이슈 해결되면 "구글 로그인에 실패했습니다."로 되돌릴 것
      showToast(
        error instanceof ApiError && error.status === 409
          ? "이미 다른 계정에 연결된 소셜 계정입니다."
          : `구글 로그인 실패: ${getErrorDetail(error)}`,
        5000,
        true,
      );
    } finally {
      setPendingProvider(null);
    }
  };

  const handleAppleLogin = async () => {
    if (pendingProvider) return;
    setPendingProvider("apple");
    try {
      showToast("1/4 애플 로그인 시작", 4000, true);
      const { result } = await SocialLogin.login({
        provider: "apple",
        options: { scopes: ["email", "name"] },
      });
      const idToken = result.idToken;
      console.log("[SocialLogin] Apple idToken:", idToken);
      showToast(
        `2/4 네이티브 로그인 완료 (idToken ${idToken ? "O" : "X"})`,
        4000,
        true,
      );
      if (!idToken) throw new Error("Apple idToken을 받지 못했어요.");

      const authResult = await loginWithApple({ identityToken: idToken });
      showToast("3/4 서버 로그인 완료", 4000, true);
      onAppleLogin?.(authResult);
      showToast("4/4 화면 이동 호출됨", 4000, true);
    } catch (error) {
      if (isUserCancelled(error)) {
        showToast(`취소로 판단돼 중단됨: ${getErrorDetail(error)}`, 5000, true);
        return;
      }
      showToast(
        error instanceof ApiError && error.status === 409
          ? "이미 다른 계정에 연결된 소셜 계정입니다."
          : `애플 로그인 실패: ${getErrorDetail(error)}`,
        5000,
        true,
      );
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
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={pendingProvider !== null}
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
            disabled={pendingProvider !== null}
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
