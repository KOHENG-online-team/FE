export const helpKeys = {
  allRequests: ["help", "requests"] as const,
  requests: (mine: boolean) => ["help", "requests", { mine }] as const,
  detail: (id: string) => ["help", "requests", "detail", id] as const,
  answers: (requestId: string) => ["help", "requests", "detail", requestId, "answers"] as const,
  attachment: (id: string) => ["help", "attachments", id] as const,
};
