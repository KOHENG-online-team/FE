import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import BackButton from "../../shared/components/BackButton";
import GlassButton from "../../shared/components/GlassButton";
import ActionSheet from "../../shared/components/ActionSheet";
import Alert from "../../shared/components/Alert";
import CountryFlag from "../../shared/components/CountryFlag";
import { useToast } from "../../shared/components/ToastProvider";
import { useAuth } from "../../shared/context/AuthContext";
import moreIcon from "../../assets/imgs/community/more.svg";
// import heartIcon from "../../assets/imgs/community/heart.svg"; // 댓글 좋아요 숨김 처리로 미사용
import commentIcon from "../../assets/imgs/community/comment.svg";
import sendIcon from "../../assets/imgs/community/send.svg";
// import { communityPosts } from "../../features/community/communityData"; // 더미 데이터 - 이제 id로 API 단건 조회
import {
  mapApiCommentToUi,
  mapApiPostToUi,
  type CommunityPost,
} from "../../features/community/communityData";
import { communityApi, usersApi, ApiError } from "../../shared/api";
import { ROUTES } from "../../shared/lib/routes";

// 신고 사유 입력 화면 디자인이 없어 서버 필수값인 reason을 기본 문구로 전송
const DEFAULT_REPORT_REASON = "사용자가 앱에서 게시글을 신고했습니다.";
const DEFAULT_COMMENT_REPORT_REASON = "사용자가 앱에서 댓글을 신고했습니다.";

function getFeatureLockedMessage(
  error: unknown,
  fallback: string,
  notFoundMessage: string,
): string {
  if (error instanceof ApiError) {
    if (error.code === "SCHOOL_VERIFICATION_REQUIRED")
      return "학교 인증이 필요합니다.";
    if (error.code === "PROFILE_INCOMPLETE")
      return "프로필을 먼저 완성해주세요.";
    if (error.status === 404) return notFoundMessage;
  }
  return fallback;
}

function CommunityPostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState<CommunityPost | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [commentBody, setCommentBody] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [showDeletePostConfirm, setShowDeletePostConfirm] = useState(false);
  const [deletingCommentId, setDeletingCommentId] = useState<string | null>(
    null,
  );
  const [menuComment, setMenuComment] = useState<
    CommunityPost["comments"][number] | null
  >(null);
  // API 응답에 "내가 좋아요 눌렀는지" 필드가 없어서 세션 내에서만 추적 - 새로고침하면 초기화됨
  const [liked, setLiked] = useState(false);
  const { showToast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();
  const isOwnPost = !!user && user.id === post?.authorId;
  const commentInputRef = useRef<HTMLTextAreaElement>(null);

  // 입력 내용에 맞춰 댓글 입력칸 높이 조절 (최대 높이는 max-h로 제한)
  useLayoutEffect(() => {
    const el = commentInputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [commentBody]);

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
        getFeatureLockedMessage(
          error,
          "댓글 작성에 실패했습니다.",
          "게시글을 찾을 수 없습니다.",
        ),
      );
    }
  };

  const handleToggleLike = async () => {
    if (!post) return;
    const wasLiked = liked;

    // 낙관적으로 먼저 반영
    setLiked(!wasLiked);
    setPost((prev) =>
      prev ? { ...prev, likes: prev.likes + (wasLiked ? -1 : 1) } : prev,
    );

    try {
      const result = wasLiked
        ? await communityApi.unlikeCommunityPost(post.id)
        : await communityApi.likeCommunityPost(post.id);
      setLiked(result.liked);
      setPost((prev) => (prev ? { ...prev, likes: result.likeCount } : prev));
    } catch (error) {
      // 실패 시 되돌리기
      setLiked(wasLiked);
      setPost((prev) =>
        prev ? { ...prev, likes: prev.likes + (wasLiked ? 1 : -1) } : prev,
      );
      showToast(
        getFeatureLockedMessage(
          error,
          "좋아요 처리에 실패했습니다.",
          "게시글을 찾을 수 없습니다.",
        ),
      );
    }
  };

  const handleDeletePost = async () => {
    if (!post) return;
    setShowDeletePostConfirm(false);
    try {
      await communityApi.deleteCommunityPost(post.id);
      navigate(ROUTES.community);
    } catch (error) {
      let message = "게시글 삭제에 실패했습니다.";
      if (error instanceof ApiError) {
        if (error.status === 403) {
          message = "본인 게시글만 삭제할 수 있습니다.";
        } else if (error.status === 404) {
          message = "게시글을 찾을 수 없습니다.";
        }
      }
      showToast(message);
    }
  };

  const handleReportPost = async () => {
    if (!post) return;
    setShowMenu(false);
    try {
      await communityApi.reportCommunityPost(post.id, {
        reason: DEFAULT_REPORT_REASON,
      });
      showToast("신고가 완료되었습니다.");
    } catch (error) {
      showToast(
        getFeatureLockedMessage(
          error,
          "신고에 실패했습니다.",
          "게시글을 찾을 수 없습니다.",
        ),
      );
    }
  };

  const handleReportComment = async (commentId: string) => {
    setMenuComment(null);
    try {
      await communityApi.reportCommunityComment(commentId, {
        reason: DEFAULT_COMMENT_REPORT_REASON,
      });
      showToast("신고가 완료되었습니다.");
    } catch (error) {
      showToast(
        getFeatureLockedMessage(
          error,
          "신고에 실패했습니다.",
          "댓글을 찾을 수 없습니다.",
        ),
      );
    }
  };

  const handleBlockUser = async (userId: string) => {
    setShowMenu(false);
    setMenuComment(null);
    try {
      await usersApi.blockUser(userId);
      showToast("차단되었습니다.");
    } catch {
      showToast("차단에 실패했습니다.");
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    setDeletingCommentId(null);
    try {
      await communityApi.deleteCommunityComment(commentId);
      setPost((prev) =>
        prev
          ? {
              ...prev,
              comments: prev.comments.filter((c) => c.id !== commentId),
            }
          : prev,
      );
    } catch (error) {
      let message = "댓글 삭제에 실패했습니다.";
      if (error instanceof ApiError) {
        if (error.status === 403) {
          message = "본인 댓글만 삭제할 수 있습니다.";
        } else if (error.status === 404) {
          message = "댓글을 찾을 수 없습니다.";
        }
      }
      showToast(message);
    }
  };

  if (notFound) {
    return <Navigate to={ROUTES.community} replace />;
  }

  if (!post) {
    return null;
  }

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <BackButton className="absolute z-10 left-4 top-13.75" />
      <button
        type="button"
        onClick={() => setShowMenu(true)}
        className="absolute z-10 right-4 top-13.75 flex items-center justify-center size-10"
      >
        <img src={moreIcon} alt="더보기" className="size-6" />
      </button>

      <div
        className="absolute inset-x-0 top-0 bottom-26.5 pt-31.75 pb-8 flex flex-col items-center overflow-y-auto overflow-x-clip"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0, black 1.25rem)",
          maskImage: "linear-gradient(to bottom, transparent 0, black 1.25rem)",
        }}
      >
        <div className="w-full max-w-89.5 shrink-0 flex flex-col gap-6">
          <div className="flex h-10 items-center justify-between w-full">
            <div className="flex gap-2 items-center">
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
            <p className="text-[0.875rem] leading-normal font-normal text-gray-80 w-full whitespace-pre-wrap break-words">
              {post.body}
            </p>
          </div>

          <div className="flex gap-4 items-center">
            <button
              type="button"
              onClick={handleToggleLike}
              className="flex gap-1 items-center"
            >
              <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M7.99542 3.42387C6.66249 1.8656 4.43979 1.44643 2.76975 2.87334C1.09971 4.30025 0.864601 6.686 2.17609 8.3736C3.2665 9.77673 6.56647 12.7361 7.64802 13.6939C7.76902 13.8011 7.82955 13.8546 7.90009 13.8757C7.96169 13.8941 8.02909 13.8941 8.09069 13.8757C8.16122 13.8546 8.22175 13.8011 8.34275 13.6939C9.42429 12.7361 12.7243 9.77673 13.8147 8.3736C15.1262 6.686 14.9198 4.28525 13.221 2.87334C11.5223 1.46144 9.32829 1.8656 7.99542 3.42387Z"
                  fill={liked ? "#ff3b30" : "none"}
                  stroke={liked ? "#ff3b30" : "#737B87"}
                  strokeWidth="1.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p
                className={`text-[0.875rem] font-medium ${liked ? "text-[#ff3b30]" : "text-gray-60"}`}
              >
                {post.likes}
              </p>
            </button>
            <div className="flex gap-1 items-center">
              <img src={commentIcon} alt="" className="size-5" />
              <p className="text-[0.875rem] font-medium text-gray-60">
                {post.comments.length}
              </p>
            </div>
          </div>
        </div>

        {post.comments.length === 0 ? (
          <div className="mt-9 shrink-0 flex flex-col gap-4 items-center">
            <p className="text-[1rem] font-medium text-gray-80 text-center whitespace-nowrap">
              첫 번째로 댓글을 남겨보세요!
            </p>
            <GlassButton
              label="댓글 남기기"
              className="h-10 px-5"
              onClick={() => document.getElementById("comment-input")?.focus()}
            />
          </div>
        ) : (
          <>
            <div className="w-full h-3 mt-9 shrink-0 bg-gray-30" />
            <div className="w-full max-w-89.5 mt-6 shrink-0 flex flex-col gap-6">
              {post.comments.map((comment) => (
                <div
                  key={comment.id}
                  className="flex flex-col gap-2 items-start w-full"
                >
                  <div className="flex flex-col gap-1 items-start w-full">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex gap-2 items-center">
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
                      <div className="flex gap-2 items-center">
                        <p className="text-[0.75rem] font-normal text-gray-70">
                          {comment.timestamp}
                        </p>
                        <button
                          type="button"
                          aria-label="댓글 메뉴"
                          onClick={() => setMenuComment(comment)}
                          className="shrink-0"
                        >
                          <img src={moreIcon} alt="" className="size-5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-[0.875rem] leading-normal font-normal text-gray-80 w-full whitespace-pre-wrap break-words">
                      {comment.body}
                    </p>
                  </div>
                  {/* TODO: 댓글 좋아요 API 연동 - 백엔드에 댓글 좋아요 엔드포인트/likeCount 필드가 없어 숨김 처리. API 생기면 주석 해제
                  <div className="flex gap-1 items-center">
                    <img src={heartIcon} alt="" className="size-5" />
                    <p className="text-[0.875rem] font-medium text-gray-60">
                      {comment.likes}
                    </p>
                  </div>
                  */}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0 min-h-26.5 bg-white/60 backdrop-blur flex flex-col justify-end items-center pt-5 pb-[max(3rem,calc(env(safe-area-inset-bottom)+1rem))] px-4">
        {/* Figma 댓글 입력창 (node 40000267:2125). 왼쪽 + 버튼은 다음 버전 기능이라 제외 */}
        <div
          className="relative flex items-end gap-1 w-full min-h-12 px-5 py-1.5 rounded-[1.5rem] overflow-hidden text-left"
          style={{ boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
        >
          <div className="absolute inset-0 bg-white/65" />
          <div className="absolute inset-0 bg-[#dddddd] mix-blend-color-burn" />
          <div className="absolute inset-0 bg-[#f7f7f7] mix-blend-darken" />
          {/* 엔터는 줄바꿈, 최대 5줄까지 높이가 늘어나고 이후엔 내부 스크롤(스크롤바 숨김) */}
          <textarea
            id="comment-input"
            ref={commentInputRef}
            rows={1}
            value={commentBody}
            onChange={(e) => setCommentBody(e.target.value)}
            placeholder="댓글을 남겨주세요"
            className="relative flex-1 block py-1.75 max-h-[7.75rem] resize-none bg-transparent text-[1.0625rem] leading-5.5 text-gray-90 placeholder:text-gray-60 outline-none scrollbar-hide"
          />
          {/* send.svg 색이 회색으로 고정돼 있어 마스크로 써서 입력 여부에 따라 색을 바꿈 */}
          <button
            type="button"
            aria-label="댓글 등록"
            onClick={handleSubmitComment}
            className="relative shrink-0 flex items-center justify-center h-9"
          >
            <span
              aria-hidden
              className={`block size-6 ${commentBody ? "bg-[#0091ff]" : "bg-gray-60"}`}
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
            buttons={
              isOwnPost
                ? [
                    {
                      label: "삭제하기",
                      variant: "destructive",
                      onClick: () => {
                        setShowMenu(false);
                        setShowDeletePostConfirm(true);
                      },
                    },
                    {
                      label: "취소",
                      variant: "default",
                      onClick: () => setShowMenu(false),
                    },
                  ]
                : [
                    {
                      label: "신고하기",
                      variant: "destructive",
                      onClick: handleReportPost,
                    },
                    {
                      label: "차단하기",
                      variant: "destructive",
                      onClick: () => handleBlockUser(post.authorId),
                    },
                    {
                      label: "취소",
                      variant: "default",
                      onClick: () => setShowMenu(false),
                    },
                  ]
            }
          />
        </>
      )}

      {menuComment && (
        <>
          <button
            type="button"
            aria-label="닫기"
            onClick={() => setMenuComment(null)}
            className="absolute inset-0"
          />
          <ActionSheet
            instant
            buttons={
              user?.id === menuComment.authorId
                ? [
                    {
                      label: "삭제하기",
                      variant: "destructive",
                      onClick: () => {
                        setMenuComment(null);
                        setDeletingCommentId(menuComment.id);
                      },
                    },
                    {
                      label: "취소",
                      variant: "default",
                      onClick: () => setMenuComment(null),
                    },
                  ]
                : [
                    {
                      label: "신고하기",
                      variant: "destructive",
                      onClick: () => handleReportComment(menuComment.id),
                    },
                    {
                      label: "차단하기",
                      variant: "destructive",
                      onClick: () => handleBlockUser(menuComment.authorId),
                    },
                    {
                      label: "취소",
                      variant: "default",
                      onClick: () => setMenuComment(null),
                    },
                  ]
            }
          />
        </>
      )}

      {showDeletePostConfirm && (
        <>
          <button
            type="button"
            aria-label="닫기"
            onClick={() => setShowDeletePostConfirm(false)}
            className="absolute inset-0"
          />
          <Alert
            title="게시글을 삭제할까요?"
            description="삭제하면 복구할 수 없어요"
            buttons={[
              {
                label: "삭제하기",
                variant: "neutral",
                onClick: handleDeletePost,
              },
              {
                label: "취소",
                variant: "primary",
                onClick: () => setShowDeletePostConfirm(false),
              },
            ]}
          />
        </>
      )}

      {deletingCommentId && (
        <>
          <button
            type="button"
            aria-label="닫기"
            onClick={() => setDeletingCommentId(null)}
            className="absolute inset-0"
          />
          <Alert
            title="댓글을 삭제할까요?"
            buttons={[
              {
                label: "삭제하기",
                variant: "neutral",
                onClick: () => handleDeleteComment(deletingCommentId),
              },
              {
                label: "취소",
                variant: "primary",
                onClick: () => setDeletingCommentId(null),
              },
            ]}
          />
        </>
      )}
    </div>
  );
}

export default CommunityPostDetail;
