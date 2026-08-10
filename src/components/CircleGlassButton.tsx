import type { ReactNode } from "react";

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
      className={`flex items-center justify-center rounded-full overflow-hidden ${className}`}
      style={{ boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
    >
      <div className="absolute inset-0 bg-white/75" />
      <div className="absolute inset-0 bg-white mix-blend-saturation" />
      <div className="absolute inset-0 bg-[#999999] mix-blend-overlay" />
      <div className="absolute inset-0 bg-[#0091ff]" />
      <span className="relative">{children}</span>
    </button>
  );
}

export default CircleGlassButton;
