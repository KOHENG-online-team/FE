import { useState } from "react";
import { useTranslation } from "react-i18next";
import CountryFlag from "../../../shared/components/CountryFlag";
import { useToast } from "../../../shared/hooks/useToast";
import Icon from "../../../shared/components/Icon";
import type { CommunityPost } from "../communityData";
import { useToggleLike } from "../hooks/useToggleLike";
import { getFeatureLockedMessage } from "../featureLockedMessage";
import ProfileImage from "../../../shared/components/ProfileImage";

interface PostContentProps {
  post: CommunityPost;
}

function PostContent({ post }: PostContentProps) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const toggleLike = useToggleLike(post.id);
  // API 응답에 "내가 좋아요 눌렀는지" 필드가 없어서 세션 내에서만 추적 - 새로고침하면 초기화됨
  const [liked, setLiked] = useState(false);

  const handleToggleLike = async () => {
    const wasLiked = liked;

    // 낙관적으로 먼저 반영 (좋아요 수는 useToggleLike에서 반영·복구)
    setLiked(!wasLiked);

    try {
      const result = await toggleLike.mutateAsync(wasLiked);
      setLiked(result.liked);
    } catch (error) {
      setLiked(wasLiked);
      showToast(
        getFeatureLockedMessage(
          error,
          t("community.likeFailed"),
          t("community.postNotFound"),
        ),
      );
    }
  };

  return (
    <div className="w-full max-w-89.5 shrink-0 flex flex-col gap-6">
      <div className="flex h-10 items-center justify-between w-full">
        <div className="flex gap-2 items-center">
          <div className="relative shrink-0 size-10">
            <ProfileImage
              src={post.author.avatar}
              className="absolute inset-0 size-full"
            />
            <CountryFlag
              nationalityCode={post.author.nationalityCode}
              size={20}
              className="absolute left-6.5 top-5"
            />
          </div>
          <p className="text-label-1 font-medium text-gray-80">
            {post.author.name}
          </p>
        </div>
        <p className="text-caption-1 font-normal text-gray-70">
          {post.timestamp}
        </p>
      </div>

      <div className="flex flex-col gap-1 items-start w-full">
        <p className="text-body font-bold text-gray-90 w-full">
          {post.title}
        </p>
        <p className="text-label-1-reading font-normal text-gray-80 w-full whitespace-pre-wrap break-words">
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
            className={`text-label-1 font-medium ${liked ? "text-[#ff3b30]" : "text-gray-60"}`}
          >
            {post.likes}
          </p>
        </button>
        <div className="flex gap-1 items-center">
          <Icon name="comment" size="XS" className="text-gray-70" />
          <p className="text-label-1 font-medium text-gray-60">
            {post.comments.length}
          </p>
        </div>
      </div>
    </div>
  );
}

export default PostContent;
