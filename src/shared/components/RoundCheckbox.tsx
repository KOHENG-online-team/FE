import CheckIcon from "../../assets/icons/m/check.svg?react";

interface RoundCheckboxProps {
  checked: boolean;
}

// Figma Round Checkbox. 누르는 영역은 라벨까지 포함한 바깥 요소가 맡음
function RoundCheckbox({ checked }: RoundCheckboxProps) {
  return (
    <span aria-hidden className="flex items-center justify-center size-6 shrink-0">
      <span
        className={`flex items-center justify-center size-5 rounded-full border-[0.09375rem] ${checked ? "bg-[#0091ff] border-[#0091ff]" : "border-gray-30"}`}
      >
        {checked && <CheckIcon className="size-4 text-white" />}
      </span>
    </span>
  );
}

export default RoundCheckbox;
