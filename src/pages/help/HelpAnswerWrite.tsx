import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SubGnb from "../../shared/components/SubGnb";
import CheckButton from "../../shared/components/CheckButton";
import BodyTextarea from "../../shared/components/BodyTextarea";
import { useToast } from "../../shared/hooks/useToast";
import {
  HELP_BODY_MAX,
  HELP_PHOTO_MAX,
  HelpPhotoPicker,
  getHelpPhotoError,
  measureHelpBody,
  useCreateHelpAnswer,
} from "../../features/help";

function HelpAnswerWrite() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { showToast } = useToast();
  const createAnswer = useCreateHelpAnswer(id);
  const [body, setBody] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const handleAddPhoto = (file: File) => {
    const error = getHelpPhotoError(file);
    if (error) {
      showToast(t(error));
      return;
    }
    setPhotos((prev) => [...prev, file].slice(0, HELP_PHOTO_MAX));
  };

  const handleSubmit = async () => {
    if (createAnswer.isPending) return;
    try {
      await createAnswer.mutateAsync({ body, images: photos });
      navigate(-1);
      showToast(t("help.posted"));
    } catch {
      showToast(t("help.answerFailed"));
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
            disabled={!body.trim() || createAnswer.isPending}
            onDisabledClick={() => {
              if (createAnswer.isPending) return;
              setSubmitAttempted(true);
              showToast(t("help.fillRequired"));
            }}
            className="relative"
          />
        }
      />

      <div className="absolute inset-x-0 top-29.75 bottom-0 px-4 pb-10 overflow-y-auto scrollbar-hide">
        <BodyTextarea
          value={body}
          onChange={setBody}
          maxLength={HELP_BODY_MAX}
          placeholder={t("help.answerBodyPlaceholder", { max: HELP_BODY_MAX })}
          forceError={submitAttempted}
          measure={measureHelpBody}
        />
        <HelpPhotoPicker
          photos={photos}
          max={HELP_PHOTO_MAX}
          onAdd={handleAddPhoto}
          onRemove={(index) => setPhotos((prev) => prev.filter((_, i) => i !== index))}
        />
      </div>
    </div>
  );
}

export default HelpAnswerWrite;
