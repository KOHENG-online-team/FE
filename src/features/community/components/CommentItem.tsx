import { useTranslation } from "react-i18next";
import CountryFlag from "../../../shared/components/CountryFlag";
import Icon from "../../../shared/components/Icon";
import type { Comment } from "../communityData";
import ProfileImage from "../../../shared/components/ProfileImage";

interface CommentItemProps {
  comment: Comment;
  onOpenMenu: (comment: Comment) => void;
}

function CommentItem({ comment, onOpenMenu }: CommentItemProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-2 items-start w-full">
      <div className="flex flex-col gap-1 items-start w-full">
        <div className="flex items-center justify-between w-full">
          <div className="flex gap-2 items-center">
            <div className="relative shrink-0 size-8">
              <ProfileImage
                src={comment.author.avatar}
                className="absolute inset-0 size-full"
              />
              <CountryFlag
                nationalityCode={comment.author.nationalityCode}
                size={16}
                className="absolute left-5.25 top-4"
              />
            </div>
            <p className="text-label-1 font-medium text-gray-80">
              {comment.author.name}
            </p>
          </div>
          <div className="flex gap-2 items-center">
            <p className="text-caption-1 font-normal text-gray-70">
              {comment.timestamp}
            </p>
            <button
              type="button"
              aria-label={t("community.commentMenu")}
              onClick={() => onOpenMenu(comment)}
              className="shrink-0"
            >
              <Icon name="more" size="M" className="text-gray-100" />
            </button>
          </div>
        </div>
        <p className="text-label-1-reading font-normal text-gray-80 w-full whitespace-pre-wrap break-words">
          {comment.body}
        </p>
      </div>
      {/* TODO: 백엔드에 댓글 좋아요 API가 생기면 좋아요 버튼 추가 */}
    </div>
  );
}

export default CommentItem;
