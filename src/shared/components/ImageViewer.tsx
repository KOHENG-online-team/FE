import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import BackButton from "./BackButton";
import { registerBackOverlay } from "../lib/backButton";

interface ImageViewerProps {
  count: number;
  initialIndex: number;
  renderSlide: (index: number) => ReactNode;
  onClose: () => void;
}

// 사진 전체 화면 보기. 옆으로 밀어 넘김 (디자인 없이 임시로 정한 모양)
// TODO: 두 손가락 확대(핀치 줌)
function ImageViewer({ count, initialIndex, renderSlide, onClose }: ImageViewerProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(initialIndex);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (track) track.scrollLeft = initialIndex * track.clientWidth;
  }, [initialIndex]);

  useEffect(() => registerBackOverlay(onClose), [onClose]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (track) setIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  // 부모의 backdrop-filter·overflow에 갇히지 않도록 body에 띄움
  return createPortal(
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        data-horizontal-swipe
        className="flex size-full overflow-x-auto snap-x snap-mandatory scrollbar-hide"
      >
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="flex items-center justify-center size-full shrink-0 snap-center">
            {renderSlide(i)}
          </div>
        ))}
      </div>
      <div className="absolute inset-x-4 top-13.75 flex items-center h-12">
        <BackButton onClick={onClose} className="relative" />
        {count > 1 && (
          <p className="absolute left-1/2 -translate-x-1/2 text-body font-medium text-white">
            {index + 1}/{count}
          </p>
        )}
      </div>
    </div>,
    document.body,
  );
}

export default ImageViewer;
