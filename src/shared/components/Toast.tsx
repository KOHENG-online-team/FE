import { useEffect, useLayoutEffect, useRef } from "react";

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

  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  // 한 줄 토스트도 영어처럼 긴 문구는 줄을 바꾸고, 그때만 알약 대신 여러 줄 토스트의 둥근 사각형으로 바꿈
  useLayoutEffect(() => {
    const container = containerRef.current;
    const text = textRef.current;
    if (!container || !text) return;
    const isWrapped = text.getClientRects().length > 1;
    container.style.borderRadius = multiline || isWrapped ? "1.5rem" : "18.5rem";
  }, [message, multiline]);

  return (
    <div
      ref={containerRef}
      className={`absolute left-1/2 -translate-x-1/2 ${PLACEMENT_CLASS[placement]} z-30 flex items-center justify-center shadow-[0_0.5rem_2.5rem_0_rgba(0,0,0,0.12)] pointer-events-none ${
        multiline
          ? "w-[calc(100%-2.5rem)] max-w-100 px-5 py-3"
          : "w-[calc(100%-2.5rem)] max-w-62 min-h-12 px-4 py-3"
      }`}
      style={{
        background: "rgba(0, 0, 0, 0.50)",
        backgroundBlendMode: "screen",
      }}
    >
      <span
        ref={textRef}
        className={`text-label-1 font-medium text-white text-center break-words ${
          multiline ? "whitespace-pre-wrap" : ""
        }`}
      >
        {message}
      </span>
    </div>
  );
}

export default Toast;
