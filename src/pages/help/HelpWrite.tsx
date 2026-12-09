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
  HELP_BODY_MAX,
  HELP_PHOTO_MAX,
  HelpCategorySelect,
  HelpPhotoPicker,
  getHelpPhotoError,
  measureHelpBody,
  useCreateHelpRequest,
  type HelpCategory,
} from "../../features/help";

const TITLE_MAX = 40;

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
    const error = getHelpPhotoError(file);
    if (error) {
      showToast(t(error));
      return;
    }
    setPhotos((prev) => [...prev, file].slice(0, HELP_PHOTO_MAX));
  };

  const handleSubmit = async () => {
    if (!category || createRequest.isPending) return;
    try {
      const created = await createRequest.mutateAsync({
        title: title.trim(),
        body,
        category,
        isAnonymous,
        images: photos,
      });
      // 뒤로 가기가 글쓰기가 아니라 도움 홈으로 가도록 글쓰기 기록을 상세로 바꿈
      navigate(ROUTES.helpDetail(created.id), { replace: true });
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
          maxLength={HELP_BODY_MAX}
          placeholder={t("help.bodyPlaceholder", { max: HELP_BODY_MAX })}
          forceError={submitAttempted}
          measure={measureHelpBody}
        />

        <HelpPhotoPicker
          photos={photos}
          max={HELP_PHOTO_MAX}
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
