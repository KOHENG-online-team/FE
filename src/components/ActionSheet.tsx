interface ActionSheetButton {
  label: string;
  onClick?: () => void;
}

interface ActionSheetProps {
  buttons: ActionSheetButton[];
  exiting?: boolean;
  animationDelay?: string;
}

function ActionSheet({ buttons, exiting, animationDelay }: ActionSheetProps) {
  return (
    <div
      className={`action-sheet absolute left-[4.4%] right-[4.4%] bottom-[3%] p-[0.875rem] flex flex-col gap-[0.625rem] rounded-[2.125rem] shadow-[0px_0.5rem_2.5rem_0px_rgba(0,0,0,0.12)] ${exiting ? 'exiting' : ''}`}
      style={animationDelay ? { animationDelay } : undefined}
    >
      {buttons.map((btn, i) => (
        <button
          key={i}
          onClick={btn.onClick}
          className={`h-[3rem] w-full rounded-full bg-[rgba(120,120,128,0.16)] text-[1.0625rem] font-medium ${
            i === 0 ? 'text-[#0088ff]' : 'text-black'
          }`}
        >
          {btn.label}
        </button>
      ))}
    </div>
  );
}

export default ActionSheet;
