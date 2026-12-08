import { useLayoutEffect, useRef, useState } from "react";
import { limitText } from "../lib/limitText";

interface BodyTextareaProps {
  value: string;
  onChange: (value: string) => void;
  maxLength: number;
  placeholder: string;
  forceError?: boolean;
  // 서버가 세는 방식과 글자 수를 맞춰야 할 때 (기본은 문자열 길이)
  measure?: (value: string) => number;
}

// Figma Input type=body
const defaultMeasure = (value: string) => value.length;

function BodyTextarea({
  value,
  onChange,
  maxLength,
  placeholder,
  forceError,
  measure = defaultMeasure,
}: BodyTextareaProps) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [focused, setFocused] = useState(false);
  const [touched, setTouched] = useState(false);
  const isEmptyError = (touched || forceError) && !focused && value.trim() === "";
  const length = measure(value);
  const isCounterRed = isEmptyError || length >= maxLength;


  // 브라우저는 커서 줄이 막 보이는 만큼만 스크롤해서 마지막 줄이 아래 그라데이션·글자 수에 가려짐.
  // 끝에서 입력 중이면 아래 여백까지 끝까지 내려 입력하는 줄이 그 위에 보이게 함
  useLayoutEffect(() => {
    const el = ref.current;
    if (el && document.activeElement === el && el.selectionEnd === el.value.length) {
      el.scrollTop = el.scrollHeight;
    }
  }, [value]);

  return (
    <div className="relative h-75 border-b border-gray-30">
      <textarea
        ref={ref}
        value={value}
        onChange={(e) => onChange(limitText(value, e.target.value, maxLength, measure))}
        onFocus={() => setFocused(true)}
        onBlur={() => {
          setFocused(false);
          setTouched(true);
        }}
        placeholder={placeholder}
        // 마지막 줄이 아래 글자 수에 가리지 않도록 아래 여백을 둠
        className="size-full pt-4 pb-9 text-headline-3 leading-[1.5] text-gray-90 placeholder:text-gray-60 outline-none resize-none bg-transparent scrollbar-hide"
      />
      <div className="absolute inset-x-0 bottom-0 flex justify-end px-2.5 py-2 pointer-events-none bg-linear-to-b from-gray-10/0 to-gray-10 to-50%">
        <p className="text-label-1 leading-5 text-gray-60">
          {isCounterRed ? (
            <span className="text-[#ff5f57]">
              {length}/{maxLength}
            </span>
          ) : (
            <>
              <span className={length > 0 ? "text-gray-100" : ""}>{length}</span>/
              {maxLength}
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default BodyTextarea;
