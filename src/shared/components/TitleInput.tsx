import { useState } from "react";
import { useTranslation } from "react-i18next";
import Icon from "./Icon";
import { limitText } from "../lib/limitText";

interface TitleInputProps {
  value: string;
  onChange: (value: string) => void;
  maxLength: number;
  placeholder: string;
  // 올리기를 눌렀을 때처럼 입력하지 않았어도 오류를 보여줘야 할 때
  forceError?: boolean;
}

// Figma Input type=title
function TitleInput({ value, onChange, maxLength, placeholder, forceError }: TitleInputProps) {
  const { t } = useTranslation();
  const [focused, setFocused] = useState(false);
  const [touched, setTouched] = useState(false);
  const isEmptyError = (touched || forceError) && !focused && value.trim() === "";
  const isFull = value.length >= maxLength;
  const showCounter = focused || isEmptyError;
  const isCounterRed = isEmptyError || isFull;

  const borderColor = isEmptyError ? "border-[#ff5f57]" : focused ? "border-gray-90" : "border-gray-30";

  return (
    <div className={`relative flex items-center h-13.5 border-b ${borderColor}`}>
      <input
        value={value}
        onChange={(e) => onChange(limitText(value, e.target.value, maxLength))}
        onFocus={() => setFocused(true)}
        onBlur={() => {
          setFocused(false);
          setTouched(true);
        }}
        placeholder={placeholder}
        className="w-full min-w-0 text-heading-2 leading-5 font-bold text-gray-100 placeholder:text-gray-60 outline-none bg-transparent"
      />
      {showCounter && (
        // 글자가 넘치면 오른쪽 끝이 흐려지며 글자 수 아래로 사라지게 배경색 그라데이션을 깔아둠
        <div className="absolute right-0 inset-y-0 flex items-center gap-2 pl-2 bg-linear-to-l from-gray-10 from-74% to-gray-10/0">
          <button
            type="button"
            aria-label={t("common.clear")}
            // 지우기 전에 input의 blur가 먼저 일어나 버튼이 사라지지 않도록 포커스 이동을 막음
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onChange("")}
          >
            <Icon name="circleClose" size="XS" className="text-gray-40" />
          </button>
          <span className={`text-caption-1 leading-5 ${isCounterRed ? "text-[#ff5f57]" : "text-gray-60"}`}>
            {value.length}/{maxLength}
          </span>
        </div>
      )}
    </div>
  );
}

export default TitleInput;
