import { useEffect } from "react";

interface ToastProps {
  message: string;
  onDone?: () => void;
  duration?: number;
}

function Toast({ message, onDone, duration = 2000 }: ToastProps) {
  useEffect(() => {
    if (!onDone) return;
    const timer = setTimeout(onDone, duration);
    return () => clearTimeout(timer);
  }, [onDone, duration]);

  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 bottom-12 z-30 flex items-center justify-center w-62 h-12 shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)] pointer-events-none"
      style={{
        borderRadius: "296px",
        background: "rgba(0, 0, 0, 0.50)",
        backgroundBlendMode: "screen",
      }}
    >
      <span className="text-[0.9375rem] font-medium text-white text-center whitespace-nowrap">
        {message}
      </span>
    </div>
  );
}

export default Toast;
