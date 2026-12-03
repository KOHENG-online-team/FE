import { useMutation } from "@tanstack/react-query";
import { reportCommunityComment } from "../api";

/** 댓글 신고 */
export function useReportComment() {
  return useMutation({
    mutationFn: ({ commentId, reason }: { commentId: string; reason: string }) =>
      reportCommunityComment(commentId, { reason }),
  });
}
