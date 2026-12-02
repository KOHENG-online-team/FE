import { useCallback, useState, type ReactNode } from "react";
import Toast, { type ToastPlacement } from "./Toast";
import { ToastContext } from "../hooks/useToast";

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{
    message: string;
    duration?: number;
    multiline?: boolean;
    placement?: ToastPlacement;
  } | null>(null);

  // 의존성 배열에 넣어도 재실행되지 않도록 고정된 함수로 제공
  const showToast = useCallback(
    (
      message: string,
      duration?: number,
      multiline?: boolean,
      placement?: ToastPlacement,
    ) => {
      setToast({ message, duration, multiline, placement });
    },
    [],
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <Toast
          message={toast.message}
          duration={toast.duration}
          multiline={toast.multiline}
          placement={toast.placement}
          onDone={() => setToast(null)}
        />
      )}
    </ToastContext.Provider>
  );
}
