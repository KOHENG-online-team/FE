import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import BackButton from "../../components/BackButton";
import GlassButton from "../../components/GlassButton";
import ActionSheet from "../../components/ActionSheet";
import CountryFlag from "../../components/CountryFlag";
import { useToast } from "../../components/ToastProvider";
import { useAuth } from "../../context/AuthContext";
import moreIcon from "../../assets/imgs/community/more.svg";
import heartIcon from "../../assets/imgs/community/heart.svg";
import commentIcon from "../../assets/imgs/community/comment.svg";
// import { communityPosts } from "./communityData"; // 더미 데이터 - 이제 id로 API 단건 조회
import { mapApiCommentToUi, mapApiPostToUi, type CommunityPost } from "./communityData";
import { communityApi, ApiError } from "../../api";

function CommunityPostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState<CommunityPost | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [commentBody, setCommentBody] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const { showToast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    if (!id) return;
    let cancelled = false;

    communityApi
      .getCommunityPost(id)
      .then((res) => {
        if (!cancelled) setPost(mapApiPostToUi(res));
      })
      .catch((error) => {
        if (cancelled) return;
        console.error("[CommunityPostDetail] getCommunityPost 실패", error);
        setNotFound(true);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleSubmitComment = async () => {
    if (!id || !commentBody.trim()) return;
    try {
      const created = await communityApi.createCommunityComment(id, {
        body: commentBody.trim(),
      });
      setCommentBody("");
      // 작성 응답에는 author가 없음(조회 시에만 포함) - 로그인한 내 정보로 채워서 반영
      if (user) {
        setPost((prev) =>
          prev
            ? {
                ...prev,
                comments: [
                  ...prev.comments,
                  mapApiCommentToUi({ ...created, author: user }),
                ],
              }
            : prev,
        );
      }
    } catch (error) {
      showToast(
        error instanceof ApiError
          ? error.message
          : "댓글 작성에 실패했어요. 다시 시도해주세요.",
      );
    }
  };

  if (notFound) {
    return <Navigate to="/home/community" replace />;
  }

  if (!post) {
    return null;
  }

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <BackButton className="absolute left-4 top-13.75" />
      <button
        type="button"
        onClick={() => setShowMenu(true)}
        className="absolute right-4 top-13.75 flex items-center justify-center size-10"
      >
        <img src={moreIcon} alt="더보기" className="size-6" />
      </button>

      <div className="absolute left-4 top-31.75 w-89.5 flex flex-col gap-6">
        <div className="flex h-10 items-center justify-between w-full">
          <div className="flex gap-1 items-center">
            <div className="relative shrink-0 size-10">
              <img
                src={post.author.avatar}
                alt=""
                className="absolute inset-0 size-full rounded-full object-cover"
              />
              <CountryFlag
                nationalityCode={post.author.nationalityCode}
                size={20}
                className="absolute left-6.5 top-5"
              />
            </div>
            <p className="text-[0.875rem] font-medium text-gray-80">
              {post.author.name}
            </p>
          </div>
          <p className="text-[0.75rem] font-normal text-gray-70">
            {post.timestamp}
          </p>
        </div>

        <div className="flex flex-col gap-1 items-start w-full">
          <p className="text-[1rem] font-bold leading-5 text-gray-90 w-full">
            {post.title}
          </p>
          <p className="text-[0.875rem] leading-normal font-normal text-gray-80 w-full">
            {post.body}
          </p>
        </div>

        <div className="flex gap-4 items-center">
          <div className="flex gap-1 items-center">
            <img src={heartIcon} alt="" className="size-5" />
            <p className="text-[0.875rem] font-medium text-gray-60">
              {post.likes}
            </p>
          </div>
          <div className="flex gap-1 items-center">
            <img src={commentIcon} alt="" className="size-5" />
            <p className="text-[0.875rem] font-medium text-gray-60">
              {post.comments.length}
            </p>
          </div>
        </div>
      </div>

      {post.comments.length === 0 ? (
        <div className="absolute left-1/2 -translate-x-1/2 top-121.75 flex flex-col gap-4 items-center">
          <p className="text-[1rem] font-medium text-gray-80 text-center whitespace-nowrap">
            가장먼저 댓글을 남겨보세요!
          </p>
          <GlassButton
            label="댓글 남기기"
            className="h-10 px-5"
            onClick={() =>
              document.getElementById("comment-input")?.focus()
            }
          />
        </div>
      ) : (
        <>
          <div className="absolute inset-x-0 top-112.75 h-3 bg-gray-30" />
          <div className="absolute left-4 top-121.75 w-89.5 flex flex-col gap-6">
            {post.comments.map((comment) => (
              <div key={comment.id} className="flex flex-col gap-2 items-start w-full">
                <div className="flex flex-col gap-1 items-start w-full">
                  <div className="flex items-center justify-between w-full">
                    <div className="flex gap-1 items-center">
                      <div className="relative shrink-0 size-8">
                        <img
                          src={comment.author.avatar}
                          alt=""
                          className="absolute inset-0 size-full rounded-full object-cover"
                        />
                        <CountryFlag
                          nationalityCode={comment.author.nationalityCode}
                          size={16}
                          className="absolute left-5.25 top-4"
                        />
                      </div>
                      <p className="text-[0.875rem] font-medium text-gray-80">
                        {comment.author.name}
                      </p>
                    </div>
                    <p className="text-[0.75rem] font-normal text-gray-70">
                      {comment.timestamp}
                    </p>
                  </div>
                  <p className="text-[0.875rem] leading-normal font-normal text-gray-80 w-full">
                    {comment.body}
                  </p>
                </div>
                <div className="flex gap-1 items-center">
                  <img src={heartIcon} alt="" className="size-5" />
                  <p className="text-[0.875rem] font-medium text-gray-60">
                    {comment.likes}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="absolute inset-x-0 bottom-0 h-26.5 bg-white/60 backdrop-blur flex flex-col justify-end items-center pt-5 pb-12 px-4">
        <div
          className="relative flex items-center w-full h-9 px-5 rounded-full overflow-hidden text-left"
          style={{ boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
        >
          <div className="absolute inset-0 bg-white/65" />
          <div className="absolute inset-0 bg-[#dddddd] mix-blend-color-burn" />
          <div className="absolute inset-0 bg-[#f7f7f7] mix-blend-darken" />
          <input
            id="comment-input"
            value={commentBody}
            onChange={(e) => setCommentBody(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmitComment();
            }}
            placeholder="댓글을 남겨주세요"
            className="relative flex-1 bg-transparent text-[1.0625rem] text-gray-90 placeholder:text-gray-60 outline-none"
          />
        </div>
      </div>

      {showMenu && (
        <>
          <button
            type="button"
            aria-label="닫기"
            onClick={() => setShowMenu(false)}
            className="absolute inset-0"
          />
          <ActionSheet
            instant
            buttons={[
              {
                label: "신고하기",
                variant: "destructive",
                // TODO: 게시글 신고 기능 연동
                onClick: () => {
                  setShowMenu(false);
                  showToast("신고가 완료되었어요");
                },
              },
              {
                label: "취소",
                variant: "default",
                onClick: () => setShowMenu(false),
              },
            ]}
          />
        </>
      )}
    </div>
  );
}

export default CommunityPostDetail;
