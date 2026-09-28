import { useEffect } from "react";

interface ToastProps {
  message: string;
  onDone?: () => void;
  duration?: number;
  /** 긴 에러 메시지 등을 여러 줄로 자동 줄바꿈해서 보여줄 때 사용 */
  multiline?: boolean;
}

function Toast({ message, onDone, duration = 2000, multiline = false }: ToastProps) {
  useEffect(() => {
    if (!onDone) return;
    const timer = setTimeout(onDone, duration);
    return () => clearTimeout(timer);
  }, [onDone, duration]);

  return (
    <div
      className={`absolute left-1/2 -translate-x-1/2 bottom-12 z-30 flex items-center justify-center shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)] pointer-events-none ${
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
        className={`text-[0.9375rem] font-medium text-white text-center ${
          multiline ? "whitespace-pre-wrap break-words" : "whitespace-nowrap"
        }`}
      >
        {message}
      </span>
    </div>
  );
}

export default Toast;
