// 여러 도메인이 함께 쓰는 쿼리 키. 도메인 전용 키는 features/{도메인}/queryKeys.ts
export const userKeys = {
  me: ["users", "me"] as const,
  blocks: ["users", "me", "blocks"] as const,
};
