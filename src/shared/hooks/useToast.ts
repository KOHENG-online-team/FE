import { createContext, useContext } from "react";
import type { ToastPlacement } from "../components/Toast";

interface ToastContextValue {
  showToast: (
    message: string,
    duration?: number,
    multiline?: boolean,
    placement?: ToastPlacement,
  ) => void;
}

export const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
