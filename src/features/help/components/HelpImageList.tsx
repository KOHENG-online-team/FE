import { useState } from "react";
import { useTranslation } from "react-i18next";
import ImageViewer from "../../../shared/components/ImageViewer";
import type { HelpImage } from "../api";
import { useHelpAttachmentUrl } from "../hooks/useHelpAttachmentUrl";

function HelpAttachmentImage({ id, className }: { id: string; className: string }) {
  const url = useHelpAttachmentUrl(id);
  return url ? <img src={url} alt="" className={className} /> : null;
}

// 화면 끝까지 넘겨 보도록 부모 좌우 여백(px-4)을 넘어서 그림
function HelpImageList({ images }: { images: HelpImage[] }) {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  return (
    <>
      <div className="flex gap-2 -mx-4 px-4 overflow-x-auto scrollbar-hide">
        {images.map((image, i) => (
          <button
            key={image.id}
            type="button"
            aria-label={t("help.viewPhoto")}
            onClick={() => setOpenIndex(i)}
            className="size-35 shrink-0 rounded-xl overflow-hidden bg-gray-20"
          >
            <HelpAttachmentImage id={image.id} className="size-full object-cover" />
          </button>
        ))}
      </div>
      {openIndex !== null && (
        <ImageViewer
          count={images.length}
          initialIndex={openIndex}
          onClose={() => setOpenIndex(null)}
          renderSlide={(i) => (
            <HelpAttachmentImage
              id={images[i].id}
              className="max-w-full max-h-full object-contain"
            />
          )}
        />
      )}
    </>
  );
}

export default HelpImageList;
