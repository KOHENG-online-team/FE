import i18n from "i18next";
import { DEFAULT_PROFILE_IMAGE } from "../../shared/lib/defaultProfileImage";
import type {
  CommunityPost as ApiCommunityPost,
  CommunityComment as ApiCommunityComment,
} from "./api";
import type { PublicUser } from "../../shared/api/types";
import { formatRelativeTime } from "../../shared/lib/relativeTime";

export interface Comment {
  id: string;
  authorId: string;
  author: { name: string; avatar: string; nationalityCode: string | null };
  timestamp: string;
  body: string;
  likes: number;
}

export interface CommunityPost {
  id: string;
  authorId: string;
  author: { name: string; avatar: string; nationalityCode: string | null };
  timestamp: string;
  title: string;
  body: string;
  likes: number;
  comments: Comment[];
}


/** 작성자 계정이 삭제되면 백엔드가 author를 null로 내려준다 */
function mapAuthor(author: PublicUser | null): CommunityPost["author"] {
  if (!author) {
    return {
      name: i18n.t("community.deletedUser"),
      avatar: DEFAULT_PROFILE_IMAGE,
      nationalityCode: null,
    };
  }
  return {
    name: author.name ?? i18n.t("community.anonymous"),
    avatar: author.profileImageUrl ?? DEFAULT_PROFILE_IMAGE,
    nationalityCode: author.nationalityCode,
  };
}

export function mapApiCommentToUi(comment: ApiCommunityComment): Comment {
  return {
    id: comment.id,
    authorId: comment.authorId,
    author: mapAuthor(comment.author),
    timestamp: formatRelativeTime(comment.createdAt),
    body: comment.body,
    // 백엔드에 댓글 좋아요 기능 자체가 없어서 항상 0
    likes: 0,
  };
}

export function mapApiPostToUi(post: ApiCommunityPost): CommunityPost {
  return {
    id: post.id,
    authorId: post.authorId,
    author: mapAuthor(post.author),
    timestamp: formatRelativeTime(post.createdAt),
    title: post.title,
    body: post.body,
    likes: post.likeCount,
    comments: (post.comments ?? []).map(mapApiCommentToUi),
  };
}
