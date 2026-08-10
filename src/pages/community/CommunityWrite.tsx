import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../../components/BackButton";
import CircleGlassButton from "../../components/CircleGlassButton";
import checkIcon from "../../assets/imgs/community/check.svg";

const MAX_LENGTH = 2000;

function CommunityWrite() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    // TODO: 실제 게시글 생성 API 연동. 백엔드 연동 전까지 임시로 커뮤니티 목록으로 이동시킴
    navigate("/home/community");
  };

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <BackButton className="absolute left-4 top-13.75" />

      <p className="absolute left-1/2 -translate-x-1/2 top-16.75 text-[1.125rem] font-normal text-gray-60 whitespace-nowrap">
        {title.length + body.length}/{MAX_LENGTH}
      </p>

      <CircleGlassButton
        ariaLabel="게시하기"
        onClick={handleSubmit}
        className="absolute right-4 top-13.75 size-12"
      >
        <img src={checkIcon} alt="" className="size-6" />
      </CircleGlassButton>

      <div className="absolute left-4 top-34.75 w-89.5 flex flex-col gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value.slice(0, MAX_LENGTH))}
          placeholder="제목"
          className="text-[1.25rem] font-bold leading-5 text-gray-90 placeholder:text-gray-60 w-full outline-none"
        />
        <div className="bg-gray-30 h-px w-full" />
        <textarea
          value={body}
          onChange={(e) =>
            setBody(e.target.value.slice(0, MAX_LENGTH - title.length))
          }
          placeholder="글쓰기..."
          rows={10}
          className="text-[1.125rem] font-normal leading-normal text-gray-90 placeholder:text-gray-60 w-full outline-none resize-none"
        />
      </div>
    </div>
  );
}

export default CommunityWrite;
