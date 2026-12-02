interface AlertButton {
  label: string;
  onClick: () => void;
  variant: "neutral" | "primary";
}

interface AlertProps {
  title: string;
  description?: string;
  buttons: AlertButton[];
}

const buttonStyle: Record<AlertButton["variant"], string> = {
  neutral: "bg-[rgba(120,120,128,0.16)] text-black",
  primary: "bg-[#08f] text-white",
};

function Alert({ title, description, buttons }: AlertProps) {
  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2.5rem)] max-w-75 flex flex-col gap-2.5 items-start p-3.5 bg-white rounded-[2.125rem] shadow-[0px_0.5rem_2.5rem_0px_rgba(0,0,0,0.12)]">
      <div className="flex flex-col items-center gap-2.5 w-full pt-2 pb-6 px-2">
        <p className="w-full text-[1.0625rem] font-semibold text-black leading-[1.375rem] tracking-[-0.02688rem]">
          {title}
        </p>
        {description && (
          <p className="w-full text-[1.0625rem] font-normal text-black leading-[1.375rem] tracking-[-0.02688rem]">
            {description}
          </p>
        )}
      </div>
      <div className="flex gap-4 items-center w-full">
        {buttons.map((btn) => (
          <button
            key={btn.label}
            type="button"
            onClick={btn.onClick}
            className={`flex-1 h-12 rounded-full text-[1.0625rem] font-medium ${buttonStyle[btn.variant]}`}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Alert;
