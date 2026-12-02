import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../../shared/components/BackButton";
import CircleGlassButton from "../../shared/components/CircleGlassButton";
import { useToast } from "../../shared/hooks/useToast";
import checkIcon from "../../assets/imgs/community/check.svg";
import { ApiError } from "../../shared/api";
import { useCreatePost } from "../../features/community/hooks/useCreatePost";
import { ROUTES } from "../../shared/lib/routes";

const MAX_LENGTH = 2000;

function CommunityWrite() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const navigate = useNavigate();
  const { showToast } = useToast();
  const createPost = useCreatePost();
  const submitting = createPost.isPending;

  const handleSubmit = async () => {
    if (!title.trim() || !body.trim() || submitting) return;
    try {
      await createPost.mutateAsync({ title: title.trim(), body });
      navigate(ROUTES.community);
      showToast("작성이 완료되었습니다.");
    } catch (error) {
      let message = "작성에 실패했습니다.";
      if (error instanceof ApiError) {
        if (error.code === "SCHOOL_VERIFICATION_REQUIRED") {
          message = "학교 인증이 필요합니다.";
        } else if (error.code === "PROFILE_INCOMPLETE") {
          message = "프로필을 먼저 완성해주세요.";
        }
      }
      showToast(message);
    }
  };

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <BackButton className="absolute left-4 top-13.75" />

      <p className="absolute left-1/2 -translate-x-1/2 top-16.75 text-[1.125rem] font-normal text-gray-60 whitespace-nowrap">
        {body.length}/{MAX_LENGTH}
      </p>

      <CircleGlassButton
        ariaLabel="게시하기"
        onClick={handleSubmit}
        className="absolute right-4 top-13.75 size-12"
      >
        <img src={checkIcon} alt="" className="size-6" />
      </CircleGlassButton>

      <div className="absolute inset-x-4 top-34.75 bottom-8 flex flex-col gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="제목"
          className="shrink-0 text-[1.25rem] font-bold leading-5 text-gray-90 placeholder:text-gray-60 w-full outline-none"
        />
        <div className="shrink-0 bg-gray-30 h-px w-full" />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value.slice(0, MAX_LENGTH))}
          placeholder="글쓰기..."
          className="flex-1 min-h-0 text-[1.125rem] font-normal leading-normal text-gray-90 placeholder:text-gray-60 w-full outline-none resize-none"
        />
      </div>
    </div>
  );
}

export default CommunityWrite;
