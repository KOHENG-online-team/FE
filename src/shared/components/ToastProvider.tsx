import { createContext, useContext, useState, type ReactNode } from "react";
import Toast, { type ToastPlacement } from "./Toast";

interface ToastContextValue {
  showToast: (
    message: string,
    duration?: number,
    multiline?: boolean,
    placement?: ToastPlacement,
  ) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{
    message: string;
    duration?: number;
    multiline?: boolean;
    placement?: ToastPlacement;
  } | null>(null);

  const showToast = (
    message: string,
    duration?: number,
    multiline?: boolean,
    placement?: ToastPlacement,
  ) => {
    setToast({ message, duration, multiline, placement });
  };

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

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
