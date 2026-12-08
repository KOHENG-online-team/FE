interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  disabled?: boolean;
  className?: string;
}

function Toggle({ checked, onChange, label, disabled, className = "" }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative shrink-0 w-12 h-7 rounded-full transition-colors ${checked ? "bg-[#0091ff]" : "bg-gray-20"} disabled:opacity-40 ${className}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 size-6 rounded-full transition-transform ${checked ? "translate-x-5 bg-white" : "bg-gray-40"}`}
      />
    </button>
  );
}

export default Toggle;
