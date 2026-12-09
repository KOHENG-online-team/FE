import { useRef, type ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import Icon from "../../../shared/components/Icon";
import { useObjectUrl } from "../../../shared/hooks/useObjectUrl";

interface HelpPhotoPickerProps {
  photos: File[];
  max: number;
  onAdd: (files: File[]) => void;
  onRemove: (index: number) => void;
}

function PhotoThumbnail({ photo }: { photo: File }) {
  const url = useObjectUrl(photo);
  return url ? (
    <img src={url} alt="" className="size-full rounded-xl object-cover" />
  ) : null;
}

function HelpPhotoPicker({
  photos,
  max,
  onAdd,
  onRemove,
}: HelpPhotoPickerProps) {
  const { t } = useTranslation();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    // 같은 사진을 지웠다가 다시 고를 수 있도록 값 초기화
    e.target.value = "";
    if (files.length > 0) onAdd(files);
  };

  return (
    <div className="flex flex-col gap-3 py-4">
      <p className="text-body font-medium leading-[1.385] text-gray-100">
        {t("help.photoGuide", { max })}
        <span className="text-[#0091ff]"> {t("help.optional")}</span>
      </p>
      <div className="flex gap-2">
        {photos.length < max && (
          <button
            type="button"
            aria-label={t("help.addPhoto")}
            onClick={() => inputRef.current?.click()}
            className="flex items-center justify-center size-20 shrink-0 rounded-xl bg-gray-30"
          >
            <Icon name="plus" size="M" className="text-white" />
          </button>
        )}
        {photos.map((photo, i) => (
          <div
            key={`${photo.name}-${photo.lastModified}-${i}`}
            className="relative size-20 shrink-0"
          >
            <PhotoThumbnail photo={photo} />
            <button
              type="button"
              aria-label={t("help.removePhoto")}
              onClick={() => onRemove(i)}
              className="absolute -top-1 -right-1"
            >
              <Icon name="circleClose" size="XS" className="text-gray-100" />
            </button>
          </div>
        ))}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}

export default HelpPhotoPicker;
