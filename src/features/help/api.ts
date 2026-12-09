import { ApiError, clearAccessToken, getAccessToken, request } from "../../shared/api";
import { API_BASE_URL } from "../../shared/api/config";
import type { PaginatedResult } from "../../shared/api";
import type { HelpCategory } from "./categories";

export type HelpRequestState = "WAITING" | "ANSWERING" | "CLOSED";

// TODO: 사진 있는 글 응답을 확인하고 형식 맞추기 (지금은 첨부 id만 있다고 가정)
export interface HelpImage {
  id: string;
}

interface HelpAuthor {
  name: string;
  profileImageUrl: string | null;
}

export interface HelpRequest {
  id: string;
  title: string;
  body: string;
  category: HelpCategory;
  isAnonymous: boolean;
  author: HelpAuthor;
  isMine: boolean;
  createdAt: string;
  firstAnsweredAt: string | null;
  answerCount: number;
  state: HelpRequestState;
  expiresAt: string;
  extensionUsed: boolean;
  closedAt: string | null;
  closeReason: string | null;
  isResolved: boolean | null;
  resolvedAt: string | null;
  images: HelpImage[];
}

// TODO: 답변이 달린 글로 응답을 확인하고 형식 맞추기 (요청 응답 형식을 따라 가정)
export interface HelpAnswer {
  id: string;
  body: string;
  author: HelpAuthor;
  isMine: boolean;
  createdAt: string;
  images: HelpImage[];
}

export interface HelpRequestQuery {
  page: number;
  limit: number;
  category?: HelpCategory;
  state?: HelpRequestState;
  mine?: boolean;
}

export interface CreateHelpRequestInput {
  title: string;
  body: string;
  category: HelpCategory;
  isAnonymous: boolean;
  images: File[];
}

export function createHelpRequest(input: CreateHelpRequestInput): Promise<HelpRequest> {
  const formData = new FormData();
  formData.append("title", input.title);
  formData.append("body", input.body);
  formData.append("category", input.category);
  formData.append("isAnonymous", String(input.isAnonymous));
  input.images.forEach((image) => formData.append("images", image));
  return request("/help/requests", { method: "POST", body: formData });
}

export function getHelpRequests(query: HelpRequestQuery): Promise<PaginatedResult<HelpRequest>> {
  return request("/help/requests", { query: { ...query } });
}

const requestPath = (id: string) => `/help/requests/${encodeURIComponent(id)}`;
const answerPath = (id: string) => `/help/answers/${encodeURIComponent(id)}`;

export function getHelpRequest(id: string): Promise<HelpRequest> {
  return request(requestPath(id));
}

export function deleteHelpRequest(id: string): Promise<void> {
  return request(requestPath(id), { method: "DELETE" });
}

export function reportHelpRequest(id: string, reason: string): Promise<void> {
  return request(`${requestPath(id)}/reports`, { method: "POST", body: { reason } });
}

export function getHelpAnswers(
  requestId: string,
  query: { page: number; limit: number },
): Promise<PaginatedResult<HelpAnswer>> {
  return request(`${requestPath(requestId)}/answers`, { query });
}

export function createHelpAnswer(
  requestId: string,
  input: { body: string; images: File[] },
): Promise<HelpAnswer> {
  const formData = new FormData();
  formData.append("body", input.body);
  input.images.forEach((image) => formData.append("images", image));
  return request(`${requestPath(requestId)}/answers`, { method: "POST", body: formData });
}

export function deleteHelpAnswer(id: string): Promise<void> {
  return request(answerPath(id), { method: "DELETE" });
}

export function blockHelpRequestAuthor(id: string): Promise<void> {
  return request(`${requestPath(id)}/author-block`, { method: "POST" });
}

export function blockHelpAnswerAuthor(id: string): Promise<void> {
  return request(`${answerPath(id)}/author-block`, { method: "POST" });
}

export function reportHelpAnswer(id: string, reason: string): Promise<void> {
  return request(`${answerPath(id)}/reports`, { method: "POST", body: { reason } });
}

// 도움 차단은 익명 글 때문에 사용자 정보 없이 서버가 정한 이름표만 줌
export interface HelpAuthorBlock {
  id: string;
  label: string;
  scope: "REQUEST" | "AUTHOR";
  createdAt: string;
}

export function getHelpAuthorBlocks(
  page: number,
  limit: number,
): Promise<PaginatedResult<HelpAuthorBlock>> {
  return request("/help/author-blocks", { query: { page, limit } });
}

export function unblockHelpAuthor(id: string): Promise<void> {
  return request(`/help/author-blocks/${encodeURIComponent(id)}`, { method: "DELETE" });
}

// 첨부 사진은 토큰이 있어야 열려서 img 주소로 바로 못 쓰고 파일로 받아옴
export async function getHelpAttachment(id: string): Promise<Blob> {
  const token = getAccessToken();
  const res = await fetch(`${API_BASE_URL}/help/attachments/${encodeURIComponent(id)}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  // request()와 같게 토큰이 만료되면 지워서 로그인 화면으로 보냄
  if (res.status === 401) clearAccessToken();
  if (!res.ok) throw new ApiError(res.status, undefined);
  return res.blob();
}
