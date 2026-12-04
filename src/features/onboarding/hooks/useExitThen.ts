import { useEffect, useRef, useState } from "react";

// 버튼 시트가 내려가는 시간
const EXIT_DURATION_MS = 400;

export function useExitThen(initialExiting = false) {
  const [exiting, setExiting] = useState(initialExiting);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const exitThen = (action: () => void) => {
    setExiting(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(action, EXIT_DURATION_MS);
  };

  const cancelExit = () => {
    clearTimeout(timerRef.current);
    setExiting(false);
  };

  return { exiting, exitThen, cancelExit };
}
