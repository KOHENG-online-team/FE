export const helpKeys = {
  allRequests: ["help", "requests"] as const,
  requests: (mine: boolean) => ["help", "requests", { mine }] as const,
};
