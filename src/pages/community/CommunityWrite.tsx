import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SubGnb from "../../shared/components/SubGnb";
import CheckButton from "../../shared/components/CheckButton";
import { useToast } from "../../shared/hooks/useToast";
import { useCreatePost } from "../../features/community/hooks/useCreatePost";
import { getFeatureLockedMessage } from "../../features/community/featureLockedMessage";
import { ROUTES } from "../../shared/lib/routes";

const MAX_LENGTH = 2000;

function CommunityWrite() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { showToast } = useToast();
  const createPost = useCreatePost();
  const canSubmit = !!title.trim() && !!body.trim() && !createPost.isPending;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    try {
      await createPost.mutateAsync({ title: title.trim(), body });
      navigate(ROUTES.community);
      showToast(t("community.posted"));
    } catch (error) {
      showToast(getFeatureLockedMessage(error, t("community.postFailed")));
    }
  };

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <SubGnb
        title={
          <span className="font-normal text-gray-60">
            {body.length}/{MAX_LENGTH}
          </span>
        }
        right={
          <CheckButton
            label={t("community.publish")}
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="relative"
          />
        }
      />

      <div className="absolute inset-x-4 top-34.75 bottom-8 flex flex-col gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={t("community.titlePlaceholder")}
          className="shrink-0 text-heading-2 font-bold text-gray-90 placeholder:text-gray-60 w-full outline-none"
        />
        <div className="shrink-0 bg-gray-30 h-px w-full" />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value.slice(0, MAX_LENGTH))}
          placeholder={t("community.bodyPlaceholder")}
          className="flex-1 min-h-0 text-headline-3 font-normal text-gray-90 placeholder:text-gray-60 w-full outline-none resize-none"
        />
      </div>
    </div>
  );
}

export default CommunityWrite;
