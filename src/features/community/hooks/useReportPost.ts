import { useMutation } from "@tanstack/react-query";
import { reportCommunityPost } from "../api";

/** 게시글 신고 */
export function useReportPost() {
  return useMutation({
    mutationFn: ({ postId, reason }: { postId: string; reason: string }) =>
      reportCommunityPost(postId, { reason }),
  });
}
