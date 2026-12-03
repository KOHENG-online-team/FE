export const communityKeys = {
  posts: ["community", "posts"] as const,
  post: (id: string) => ["community", "post", id] as const,
};
