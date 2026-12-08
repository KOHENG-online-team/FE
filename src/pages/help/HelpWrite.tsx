import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SubGnb from "../../shared/components/SubGnb";
import CheckButton from "../../shared/components/CheckButton";
import Icon from "../../shared/components/Icon";
import TitleInput from "../../shared/components/TitleInput";
import BodyTextarea from "../../shared/components/BodyTextarea";
import RoundCheckbox from "../../shared/components/RoundCheckbox";
import { useToast } from "../../shared/hooks/useToast";
import { ROUTES } from "../../shared/lib/routes";
import {
  HelpCategorySelect,
  HelpPhotoPicker,
  useCreateHelpRequest,
  type HelpCategory,
} from "../../features/help";

const TITLE_MAX = 40;
const BODY_MAX = 500;
const PHOTO_MAX = 3;
const PHOTO_MAX_SIZE = 5 * 1024 * 1024;

// multipart로 보내면 브라우저가 줄바꿈을 \r\n(2글자)로 바꿔 서버 500자 검사에 걸리므로 줄바꿈을 2글자로 셈
const measureBody = (value: string) => value.length + (value.match(/\n/g)?.length ?? 0);

function HelpWrite() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { showToast } = useToast();
  const createRequest = useCreateHelpRequest();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<HelpCategory | null>(null);
  const [body, setBody] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [selectingCategory, setSelectingCategory] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const isFilled = !!title.trim() && !!category && !!body.trim();

  const handleAddPhoto = (file: File) => {
    if (!file.type.startsWith("image/")) {
      showToast(t("auth.imageOnly"));
      return;
    }
    if (file.size > PHOTO_MAX_SIZE) {
      showToast(t("auth.imageTooLarge"));
      return;
    }
    setPhotos((prev) => [...prev, file].slice(0, PHOTO_MAX));
  };

  const handleSubmit = async () => {
    if (!category || createRequest.isPending) return;
    try {
      await createRequest.mutateAsync({
        title: title.trim(),
        body,
        category,
        isAnonymous,
        images: photos,
      });
      navigate(ROUTES.help);
      showToast(t("help.posted"));
    } catch {
      showToast(t("help.postFailed"));
    }
  };

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <SubGnb
        title={t("help.write")}
        right={
          <CheckButton
            label={t("help.post")}
            onClick={() => void handleSubmit()}
            disabled={!isFilled || createRequest.isPending}
            onDisabledClick={() => {
              if (createRequest.isPending) return;
              setSubmitAttempted(true);
              showToast(t("help.fillRequired"));
            }}
            className="relative"
          />
        }
      />

      <div className="absolute inset-x-0 top-29.75 bottom-0 px-4 pb-10 overflow-y-auto scrollbar-hide">
        <TitleInput
          value={title}
          onChange={setTitle}
          maxLength={TITLE_MAX}
          placeholder={t("help.titlePlaceholder", { max: TITLE_MAX })}
          forceError={submitAttempted}
        />

        <button
          type="button"
          onClick={() => setSelectingCategory(true)}
          className="flex items-center justify-between gap-2 w-full h-13 border-b border-gray-30 text-left"
        >
          <span
            className={`min-w-0 truncate text-headline-3 font-medium ${category ? "text-gray-100" : "text-gray-60"}`}
          >
            {category ? t(`helpCategory.${category}`) : t("help.selectCategory")}
          </span>
          <Icon name="chevronRight" size="XS" className="text-gray-60" />
        </button>

        <BodyTextarea
          value={body}
          onChange={setBody}
          maxLength={BODY_MAX}
          placeholder={t("help.bodyPlaceholder", { max: BODY_MAX })}
          forceError={submitAttempted}
          measure={measureBody}
        />

        <HelpPhotoPicker
          photos={photos}
          max={PHOTO_MAX}
          onAdd={handleAddPhoto}
          onRemove={(index) => setPhotos((prev) => prev.filter((_, i) => i !== index))}
        />

        <button
          type="button"
          role="checkbox"
          aria-checked={isAnonymous}
          onClick={() => setIsAnonymous((prev) => !prev)}
          className="flex items-center gap-2 w-full px-3 py-4 rounded-lg bg-white text-left"
        >
          <RoundCheckbox checked={isAnonymous} />
          <span className="text-body font-medium leading-[1.385] text-gray-100">
            {t("help.postAnonymously")}
          </span>
        </button>
      </div>

      {selectingCategory && (
        <HelpCategorySelect
          initial={category}
          onClose={() => setSelectingCategory(false)}
          onConfirm={(selected) => {
            setCategory(selected);
            setSelectingCategory(false);
          }}
        />
      )}
    </div>
  );
}

export default HelpWrite;
