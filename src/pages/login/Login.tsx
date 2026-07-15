import googleLogo from "../../assets/imgs/login/google-logo.svg";
import glowEllipse from "../../assets/imgs/login/glow-ellipse.svg";

interface LoginProps {
  onBack: () => void;
  onGoogleLogin?: () => void;
}

function Login({ onBack, onGoogleLogin }: LoginProps) {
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
        <div className="flex flex-col text-[1.5rem] font-bold leading-9 text-[#18181a]">
          <p>지금 로그인하고</p>
          <p>모임 참가 신청을 이어가세요!</p>
        </div>
        <p className="text-[0.9375rem] font-medium tracking-[-0.01875rem] leading-[1.3125rem] text-[#737b87]">
          로그인 후 참가비 결제가 가능해요.
        </p>
      </div>

      <div className="relative flex w-full flex-col items-start gap-2.5">
        <button
          type="button"
          onClick={onGoogleLogin}
          className="flex h-13 w-full items-center justify-center gap-[0.9375rem] rounded-[1.25rem] border border-[#ccced3] bg-white p-[0.9375rem]"
        >
          <img src={googleLogo} alt="" className="size-5" />
          <span className="text-[1rem] font-medium text-[#0f0f0f]">
            Google로 계속하기
          </span>
        </button>
        <button
          type="button"
          onClick={onBack}
          className="flex h-12 w-full items-center justify-center"
        >
          <span className="text-[0.875rem] font-normal tracking-[-0.0175rem] text-[#737b87]">
            돌아가기
          </span>
        </button>
      </div>
    </div>
  );
}

export default Login;
