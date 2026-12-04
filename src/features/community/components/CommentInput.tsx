import { useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import GlassSurface from "../../../shared/components/GlassSurface";
import { useToast } from "../../../shared/hooks/useToast";
import sendIcon from "../../../assets/imgs/community/send.svg";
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
        style={{ boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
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
        {/* send.svg 색이 회색으로 고정돼 있어 마스크로 써서 입력 여부에 따라 색을 바꿈 */}
        <button
          type="button"
          aria-label={t("community.submitComment")}
          onClick={handleSubmit}
          className="relative shrink-0 flex items-center justify-center h-9"
        >
          <span
            aria-hidden
            className={`block size-6 ${body ? "bg-[#0091ff]" : "bg-gray-60"}`}
            style={{
              // Vite가 작은 svg를 data URI로 인라인해서 공백/따옴표가 섞이므로 따옴표로 감싸야 함
              maskImage: `url("${sendIcon}")`,
              WebkitMaskImage: `url("${sendIcon}")`,
              maskSize: "100% 100%",
              WebkitMaskSize: "100% 100%",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
            }}
          />
        </button>
      </div>
    </div>
  );
}

export default CommentInput;
