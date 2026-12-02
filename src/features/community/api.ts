import { request } from "../../shared/api";
import type { PaginatedResult, PublicUser } from "../../shared/api";

export interface CommunityComment {
  id: string;
  postId: string;
  authorId: string;
  author: PublicUser | null;
  body: string;
  language: string | null;
  deletedAt: string | null;
  deletedById: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CommunityPost {
  id: string;
  title: string;
  body: string;
  language: string | null;
  questionTopic: string | null;
  viewCount: number;
  likeCount: number;
  authorId: string;
  author: PublicUser | null;
  deletedAt: string | null;
  deletedById: string | null;
  comments?: CommunityComment[];
  createdAt: string;
  updatedAt: string;
}

export interface CommunityPostListQuery {
  page?: number;
  limit?: number;
  [key: string]: string | number | boolean | undefined;
}

export interface CreateCommunityPostInput {
  title: string;
  body: string;
  language?: string;
}

export interface CreateCommunityCommentInput {
  body: string;
  language?: string;
}

export interface LikeResult {
  liked: boolean;
  likeCount: number;
}

export interface CreateCommunityReportInput {
  reason: string;
}

export interface CommunityReportResult {
  id: string;
  status: string;
  createdAt: string;
}

export function getCommunityPosts(
  query: CommunityPostListQuery = {},
): Promise<PaginatedResult<CommunityPost>> {
  return request("/community/posts", { query });
}

export function getCommunityPost(id: string): Promise<CommunityPost> {
  return request(`/community/posts/${id}`);
}

export function createCommunityPost(
  input: CreateCommunityPostInput,
): Promise<CommunityPost> {
  return request("/community/posts", { method: "POST", body: input });
}

export function createCommunityComment(
  postId: string,
  input: CreateCommunityCommentInput,
): Promise<CommunityComment> {
  return request(`/community/posts/${postId}/comments`, {
    method: "POST",
    body: input,
  });
}

export function deleteCommunityPost(id: string): Promise<{ deleted: true }> {
  return request(`/community/posts/${id}`, { method: "DELETE" });
}

export function deleteCommunityComment(
  id: string,
): Promise<{ deleted: true }> {
  return request(`/community/comments/${id}`, { method: "DELETE" });
}

export function likeCommunityPost(id: string): Promise<LikeResult> {
  return request(`/community/posts/${id}/likes`, { method: "POST" });
}

export function unlikeCommunityPost(id: string): Promise<LikeResult> {
  return request(`/community/posts/${id}/likes`, { method: "DELETE" });
}

export function reportCommunityPost(
  id: string,
  input: CreateCommunityReportInput,
): Promise<CommunityReportResult> {
  return request(`/community/posts/${id}/reports`, {
    method: "POST",
    body: input,
  });
}

export function reportCommunityComment(
  id: string,
  input: CreateCommunityReportInput,
): Promise<CommunityReportResult> {
  return request(`/community/comments/${id}/reports`, {
    method: "POST",
    body: input,
  });
}
