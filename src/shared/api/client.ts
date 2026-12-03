import i18n from "i18next";
import { API_BASE_URL } from "./config";
import { clearAccessToken, getAccessToken } from "./token";

interface ErrorBody {
  message?: string | string[];
  error?: string;
  statusCode?: number;
  code?: string;
}

export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly messages?: string[];

  constructor(status: number, body: unknown) {
    const { message, code, messages } = parseErrorBody(body);
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.messages = messages;
  }
}

function parseErrorBody(body: unknown): {
  message: string;
  code?: string;
  messages?: string[];
} {
  if (body && typeof body === "object") {
    const b = body as ErrorBody;
    if (typeof b.code === "string" && typeof b.message === "string") {
      return { message: b.message, code: b.code };
    }
    if (Array.isArray(b.message)) {
      return { message: b.message.join(", "), messages: b.message };
    }
    if (typeof b.message === "string") {
      return { message: b.message };
    }
  }
  return { message: i18n.t("common.unknownError") };
}

export interface RequestOptions {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined>;
  /** 요청에 accessToken을 붙일지 여부. 기본값 true. */
  auth?: boolean;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

function buildUrl(
  path: string,
  query?: RequestOptions["query"],
): string {
  const url = new URL(`${API_BASE_URL}${path}`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

export async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = "GET", body, query, auth = true, headers, signal } = options;
  const isFormData = body instanceof FormData;
  const token = auth ? getAccessToken() : null;

  const res = await fetch(buildUrl(path, query), {
    method,
    headers: {
      ...(body !== undefined && !isFormData
        ? { "Content-Type": "application/json" }
        : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body === undefined ? undefined : isFormData ? body : JSON.stringify(body),
    signal,
  });

  if (res.status === 401 && auth) {
    clearAccessToken();
  }

  const text = await res.text();
  const data = text ? JSON.parse(text) : undefined;

  if (!res.ok) {
    throw new ApiError(res.status, data);
  }

  return data as T;
}
