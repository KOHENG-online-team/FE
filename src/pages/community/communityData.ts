import defaultProfileImg from "../../assets/imgs/common/default-profile.svg";
import type {
  CommunityPost as ApiCommunityPost,
  CommunityComment as ApiCommunityComment,
} from "../../api/community";
import type { PublicUser } from "../../api/types";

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

// 더미 데이터 - API 연동 완료 후 실제 사용처 없음. 만약을 대비해 삭제 대신 주석 처리.
// export const communityPosts: CommunityPost[] = [
//   {
//     id: 1,
//     author: { name: "Sofia Rossi", avatar: profileImg, nationalityCode: "IT" },
//     timestamp: "8/4 12:23",
//     title: "제목 위치입니다",
//     body: [
//       "처음엔 조금 긴장했는데 다들 먼저 말을 걸어줘서 편하게 대화할 수 있었어요. 모임 끝나고 지금도 연락하고",
//     ],
//     likes: 0,
//     comments: [
//       {
//         author: { name: "Sofia Rossi", avatar: profileImg, nationalityCode: "IT" },
//         timestamp: "8/4 12:23",
//         body: "댓글내용이 보여집니다.",
//         likes: 0,
//       },
//       {
//         author: { name: "Sofia Rossi", avatar: profileImg, nationalityCode: "IT" },
//         timestamp: "8/4 12:23",
//         body: "댓글내용이 보여집니다.",
//         likes: 0,
//       },
//     ],
//   },
//   {
//     id: 2,
//     author: { name: "Sofia Rossi", avatar: profileImg, nationalityCode: "IT" },
//     timestamp: "8/4 12:23",
//     title: "제목 위치입니다",
//     body: ["두 번째 더미 게시글입니다."],
//     likes: 0,
//     comments: [],
//   },
// ];

/** "8/4 12:23" 형식으로 변환 */
function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${d.getMonth() + 1}/${d.getDate()} ${hh}:${mm}`;
}

/** 작성자 계정이 삭제되면 백엔드가 author를 null로 내려준다 */
function mapAuthor(author: PublicUser | null): CommunityPost["author"] {
  if (!author) {
    return {
      name: "탈퇴한 사용자",
      avatar: defaultProfileImg,
      nationalityCode: null,
    };
  }
  return {
    name: author.name ?? "익명",
    avatar: author.profileImageUrl ?? defaultProfileImg,
    nationalityCode: author.nationalityCode,
  };
}

export function mapApiCommentToUi(comment: ApiCommunityComment): Comment {
  return {
    id: comment.id,
    authorId: comment.authorId,
    author: mapAuthor(comment.author),
    timestamp: formatTimestamp(comment.createdAt),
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
    timestamp: formatTimestamp(post.createdAt),
    title: post.title,
    body: post.body,
    likes: post.likeCount,
    comments: (post.comments ?? []).map(mapApiCommentToUi),
  };
}
