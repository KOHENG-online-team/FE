import type { PaginatedResult } from "./types";

const MAX_LIMIT = 100;

/** 짧은 목록을 끝까지 받아서 한 배열로 합침 (차단 목록처럼 섞어서 정렬해야 할 때) */
export async function fetchAllPages<T>(
  fetchPage: (page: number, limit: number) => Promise<PaginatedResult<T>>,
): Promise<T[]> {
  const items: T[] = [];
  for (let page = 1; ; page += 1) {
    const result = await fetchPage(page, MAX_LIMIT);
    items.push(...result.items);
    if (result.items.length === 0 || result.page * result.limit >= result.total) return items;
  }
}
