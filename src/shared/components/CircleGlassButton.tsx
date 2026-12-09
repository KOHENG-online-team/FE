import type { ReactNode } from "react";
import GlassSurface from "./GlassSurface";

interface CircleGlassButtonProps {
  onClick?: () => void;
  className?: string;
  ariaLabel: string;
  children: ReactNode;
}

function CircleGlassButton({
  onClick,
  className = "",
  ariaLabel,
  children,
}: CircleGlassButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`flex items-center justify-center rounded-full overflow-hidden backdrop-blur-[20px] backdrop-saturate-180 ${className}`}
      style={{ boxShadow: "0 0.5rem 2.5rem 0 rgba(0,0,0,0.12)" }}
    >
      <GlassSurface variant="primary" />
      <span className="relative">{children}</span>
    </button>
  );
}

export default CircleGlassButton;
