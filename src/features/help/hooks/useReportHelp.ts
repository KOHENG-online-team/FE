import { useMutation } from "@tanstack/react-query";
import { reportHelpAnswer, reportHelpRequest } from "../api";

export function useReportHelpRequest() {
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) => reportHelpRequest(id, reason),
  });
}

export function useReportHelpAnswer() {
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) => reportHelpAnswer(id, reason),
  });
}
