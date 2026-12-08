import { request } from "../../shared/api";
import type { PaginatedResult } from "../../shared/api";
import type { HelpCategory } from "./categories";

export type HelpRequestState = "WAITING" | "ANSWERING" | "CLOSED";

export interface HelpRequest {
  id: string;
  title: string;
  body: string;
  category: HelpCategory;
  isAnonymous: boolean;
  author: {
    name: string;
    profileImageUrl: string | null;
  };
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
  images: unknown[];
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
