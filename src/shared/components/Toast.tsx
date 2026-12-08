import { useEffect } from "react";

// above-action-bar: 하단 고정 버튼(높이 3rem) 바로 위
export type ToastPlacement = "bottom" | "above-action-bar";

const PLACEMENT_CLASS: Record<ToastPlacement, string> = {
  bottom: "bottom-12",
  "above-action-bar":
    "bottom-[calc(max(3rem,calc(env(safe-area-inset-bottom)+1rem))+4rem)]",
};

interface ToastProps {
  message: string;
  onDone?: () => void;
  duration?: number;
  multiline?: boolean;
  placement?: ToastPlacement;
}

function Toast({
  message,
  onDone,
  duration = 2000,
  multiline = false,
  placement = "bottom",
}: ToastProps) {
  useEffect(() => {
    if (!onDone) return;
    const timer = setTimeout(onDone, duration);
    return () => clearTimeout(timer);
  }, [onDone, duration]);

  // TODO: 한 줄 토스트는 폭이 고정이라 영어처럼 긴 문구가 밖으로 넘침 (예: 마이페이지 학교 인증 승인 대기)
  return (
    <div
      className={`absolute left-1/2 -translate-x-1/2 ${PLACEMENT_CLASS[placement]} z-30 flex items-center justify-center shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)] pointer-events-none ${
        multiline
          ? "w-[calc(100%-2.5rem)] max-w-100 px-5 py-3"
          : "w-[calc(100%-2.5rem)] max-w-62 h-12"
      }`}
      style={{
        borderRadius: multiline ? "24px" : "296px",
        background: "rgba(0, 0, 0, 0.50)",
        backgroundBlendMode: "screen",
      }}
    >
      <span
        className={`text-label-1 font-medium text-white text-center ${
          multiline ? "whitespace-pre-wrap break-words" : "whitespace-nowrap"
        }`}
      >
        {message}
      </span>
    </div>
  );
}

export default Toast;
