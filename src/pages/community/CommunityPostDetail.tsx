import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import BackButton from "../../shared/components/BackButton";
import GlassButton from "../../shared/components/GlassButton";
import Alert from "../../shared/components/Alert";
import { useToast } from "../../shared/hooks/useToast";
import { useAuth } from "../../shared/hooks/useAuth";
import Icon from "../../shared/components/Icon";
import type { Comment } from "../../features/community/communityData";
import { useCommunityPost } from "../../features/community/hooks/useCommunityPost";
import { useDeleteComment } from "../../features/community/hooks/useDeleteComment";
import { useDeletePost } from "../../features/community/hooks/useDeletePost";
import { useReportPost } from "../../features/community/hooks/useReportPost";
import { useReportComment } from "../../features/community/hooks/useReportComment";
import { useBlockUser } from "../../features/community/hooks/useBlockUser";
import { getFeatureLockedMessage } from "../../features/community/featureLockedMessage";
import PostContent from "../../features/community/components/PostContent";
import CommentItem from "../../features/community/components/CommentItem";
import CommentInput, { COMMENT_INPUT_ID } from "../../features/community/components/CommentInput";
import ContentMenuSheet from "../../features/community/components/ContentMenuSheet";
import { ApiError } from "../../shared/api";
import { ROUTES } from "../../shared/lib/routes";

// 신고 사유 입력 화면 디자인이 없어 서버 필수값인 reason을 기본 문구로 전송 (운영자가 보는 값이라 번역하지 않음)
const DEFAULT_REPORT_REASON = "사용자가 앱에서 게시글을 신고했습니다.";
const DEFAULT_COMMENT_REPORT_REASON = "사용자가 앱에서 댓글을 신고했습니다.";

function getDeleteErrorMessage(
  error: unknown,
  messages: { fallback: string; ownOnly: string; notFound: string },
): string {
  if (error instanceof ApiError) {
    if (error.status === 403) return messages.ownOnly;
    if (error.status === 404) return messages.notFound;
  }
  return messages.fallback;
}

function CommunityPostDetail() {
  const { id = "" } = useParams();
  const { data: post, isError } = useCommunityPost(id);
  const deleteComment = useDeleteComment(id);
  const deletePost = useDeletePost();
  const reportPost = useReportPost();
  const reportComment = useReportComment();
  const blockUser = useBlockUser();
  const [showPostMenu, setShowPostMenu] = useState(false);
  const [showDeletePostConfirm, setShowDeletePostConfirm] = useState(false);
  const [menuComment, setMenuComment] = useState<Comment | null>(null);
  const [deletingCommentId, setDeletingCommentId] = useState<string | null>(null);
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleDeletePost = async () => {
    if (!post) return;
    setShowDeletePostConfirm(false);
    try {
      await deletePost.mutateAsync(post.id);
      navigate(ROUTES.community);
    } catch (error) {
      showToast(
        getDeleteErrorMessage(error, {
          fallback: t("community.deletePostFailed"),
          ownOnly: t("community.deleteOwnPostOnly"),
          notFound: t("community.postNotFound"),
        }),
      );
    }
  };

  const handleReportPost = async () => {
    if (!post) return;
    setShowPostMenu(false);
    try {
      await reportPost.mutateAsync({
        postId: post.id,
        reason: DEFAULT_REPORT_REASON,
      });
      showToast(t("community.reported"));
    } catch (error) {
      showToast(
        getFeatureLockedMessage(
          error,
          t("community.reportFailed"),
          t("community.postNotFound"),
        ),
      );
    }
  };

  const handleReportComment = async (commentId: string) => {
    setMenuComment(null);
    try {
      await reportComment.mutateAsync({
        commentId,
        reason: DEFAULT_COMMENT_REPORT_REASON,
      });
      showToast(t("community.reported"));
    } catch (error) {
      showToast(
        getFeatureLockedMessage(
          error,
          t("community.reportFailed"),
          t("community.commentNotFound"),
        ),
      );
    }
  };

  const handleBlockUser = async (userId: string) => {
    setShowPostMenu(false);
    setMenuComment(null);
    try {
      await blockUser.mutateAsync(userId);
      showToast(t("community.blocked"));
    } catch {
      showToast(t("community.blockFailed"));
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    setDeletingCommentId(null);
    try {
      await deleteComment.mutateAsync(commentId);
    } catch (error) {
      showToast(
        getDeleteErrorMessage(error, {
          fallback: t("community.deleteCommentFailed"),
          ownOnly: t("community.deleteOwnCommentOnly"),
          notFound: t("community.commentNotFound"),
        }),
      );
    }
  };

  // 백그라운드 재조회 실패 시에는 받아 둔 데이터를 그대로 보여주고, 처음 조회에 실패했을 때만 목록으로
  if (!post) {
    return isError ? <Navigate to={ROUTES.community} replace /> : null;
  }

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <BackButton className="absolute z-10 left-4 top-13.75" />
      <button
        type="button"
        onClick={() => setShowPostMenu(true)}
        className="absolute z-10 right-4 top-13.75 flex items-center justify-center size-10"
      >
        <Icon name="more" size="M" label={t("common.more")} className="text-gray-100" />
      </button>

      <div
        className="absolute inset-x-0 top-0 bottom-26.5 pt-31.75 pb-8 flex flex-col items-center overflow-y-auto overflow-x-clip"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0, black 1.25rem)",
          maskImage: "linear-gradient(to bottom, transparent 0, black 1.25rem)",
        }}
      >
        <PostContent post={post} />

        {post.comments.length === 0 ? (
          <div className="mt-9 shrink-0 flex flex-col gap-4 items-center">
            <p className="text-body font-medium text-gray-80 text-center whitespace-nowrap">
              {t("community.firstComment")}
            </p>
            <GlassButton
              label={t("community.leaveComment")}
              className="h-10 px-5"
              onClick={() => document.getElementById(COMMENT_INPUT_ID)?.focus()}
            />
          </div>
        ) : (
          <>
            <div className="w-full h-3 mt-9 shrink-0 bg-gray-30" />
            <div className="w-full max-w-89.5 mt-6 shrink-0 flex flex-col gap-6">
              {post.comments.map((comment) => (
                <CommentItem
                  key={comment.id}
                  comment={comment}
                  onOpenMenu={setMenuComment}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <CommentInput postId={id} />

      {showPostMenu && (
        <ContentMenuSheet
          isOwner={!!user && user.id === post.authorId}
          onClose={() => setShowPostMenu(false)}
          onDelete={() => {
            setShowPostMenu(false);
            setShowDeletePostConfirm(true);
          }}
          onReport={handleReportPost}
          onBlock={() => handleBlockUser(post.authorId)}
        />
      )}

      {menuComment && (
        <ContentMenuSheet
          isOwner={user?.id === menuComment.authorId}
          onClose={() => setMenuComment(null)}
          onDelete={() => {
            setMenuComment(null);
            setDeletingCommentId(menuComment.id);
          }}
          onReport={() => handleReportComment(menuComment.id)}
          onBlock={() => handleBlockUser(menuComment.authorId)}
        />
      )}

      {showDeletePostConfirm && (
        <>
          <button
            type="button"
            aria-label={t("common.close")}
            onClick={() => setShowDeletePostConfirm(false)}
            className="absolute inset-0"
          />
          <Alert
            title={t("community.deletePostTitle")}
            description={t("community.deletePostDescription")}
            buttons={[
              {
                label: t("community.delete"),
                variant: "neutral",
                onClick: handleDeletePost,
              },
              {
                label: t("common.cancel"),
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
            aria-label={t("common.close")}
            onClick={() => setDeletingCommentId(null)}
            className="absolute inset-0"
          />
          <Alert
            title={t("community.deleteCommentTitle")}
            buttons={[
              {
                label: t("community.delete"),
                variant: "neutral",
                onClick: () => handleDeleteComment(deletingCommentId),
              },
              {
                label: t("common.cancel"),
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
