import heartIcon from "../../assets/imgs/community/heart.svg";
import commentIcon from "../../assets/imgs/community/comment.svg";
import type { CommunityPost } from "../../pages/community/communityData";

interface PostCardProps extends CommunityPost {
  onClick?: () => void;
}

function PostCard({
  author,
  timestamp,
  title,
  body,
  likes,
  comments,
  onClick,
}: PostCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col gap-3.25 items-start w-full p-5 rounded-4xl bg-white/60 backdrop-blur-[20px] backdrop-saturate-180 border border-white/40 shadow-[0px_8px_40px_0px_rgba(0,0,0,0.08)] text-left">
      <div className="flex flex-col gap-2.5 items-start w-full">
        <div className="flex items-center justify-between w-full">
          <div className="flex gap-1 items-center">
            <div className="relative shrink-0 size-10">
              <img
                src={author.avatar}
                alt=""
                className="absolute inset-0 size-full rounded-full object-cover"
              />
              <img
                src={author.flag}
                alt=""
                className="absolute left-6.5 top-5 size-5 rounded-full"
              />
            </div>
            <p className="text-[0.875rem] font-medium text-gray-80">
              {author.name}
            </p>
          </div>
          <p className="text-[0.75rem] font-normal text-gray-70">
            {timestamp}
          </p>
        </div>
        <div className="flex flex-col gap-1 items-start w-full">
          <p className="text-[1rem] font-bold leading-5 text-gray-90 w-full">
            {title}
          </p>
          <div className="text-[0.875rem] leading-5 font-normal text-gray-80 w-full">
            {body.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>
      </div>
      <div className="flex gap-3 items-center">
        <div className="flex gap-1 items-center">
          <img src={heartIcon} alt="" className="size-4" />
          <p className="text-[0.75rem] font-medium text-gray-60">{likes}</p>
        </div>
        <div className="flex gap-1 items-center">
          <img src={commentIcon} alt="" className="size-4" />
          <p className="text-[0.75rem] font-medium text-gray-60">
            {comments}
          </p>
        </div>
      </div>
    </button>
  );
}

export default PostCard;
