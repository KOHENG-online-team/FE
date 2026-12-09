import { useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import GlassSurface from "../../../shared/components/GlassSurface";
import { useToast } from "../../../shared/hooks/useToast";
import Icon from "../../../shared/components/Icon";
import { useCreateComment } from "../hooks/useCreateComment";
import { getFeatureLockedMessage } from "../featureLockedMessage";

export const COMMENT_INPUT_ID = "comment-input";

interface CommentInputProps {
  postId: string;
}

function CommentInput({ postId }: CommentInputProps) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const createComment = useCreateComment(postId);
  const [body, setBody] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useLayoutEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    input.style.height = "auto";
    input.style.height = `${input.scrollHeight}px`;
  }, [body]);

  const handleSubmit = async () => {
    if (!postId || !body.trim()) return;
    try {
      await createComment.mutateAsync({ body: body.trim() });
      setBody("");
    } catch (error) {
      showToast(
        getFeatureLockedMessage(
          error,
          t("community.commentFailed"),
          t("community.postNotFound"),
        ),
      );
    }
  };

  return (
    <div className="absolute inset-x-0 bottom-0 min-h-26.5 bg-white/60 backdrop-blur flex flex-col justify-end items-center pt-5 pb-[max(3rem,calc(env(safe-area-inset-bottom)+1rem))] px-4">
      {/* 디자인의 왼쪽 + 버튼은 다음 버전 기능이라 제외 */}
      <div
        className="relative flex items-end gap-1 w-full min-h-12 px-5 py-1.5 rounded-[1.5rem] overflow-hidden text-left"
        style={{ boxShadow: "0 0.5rem 2.5rem 0 rgba(0,0,0,0.12)" }}
      >
        <GlassSurface variant="secondary" />
        <textarea
          id={COMMENT_INPUT_ID}
          ref={inputRef}
          rows={1}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={t("community.commentPlaceholder")}
          className="relative flex-1 block py-1.75 max-h-[7.75rem] resize-none bg-transparent text-body text-gray-90 placeholder:text-gray-60 outline-none scrollbar-hide"
        />
        <button
          type="button"
          aria-label={t("community.submitComment")}
          onClick={handleSubmit}
          className="relative shrink-0 flex items-center justify-center h-9"
        >
          <Icon
            name="send"
            size="M"
            className={body ? "text-[#0091ff]" : "text-gray-60"}
          />
        </button>
      </div>
    </div>
  );
}

export default CommentInput;
