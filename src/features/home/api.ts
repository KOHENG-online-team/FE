import { request } from "../../shared/api";
import type { ApiMeetup } from "../meetup";

export interface MonthlyFriend {
  userId: string;
  name: string | null;
  nationalityCode: string | null;
  nationalityName: string | null;
  /** v1에는 프로필 사진이 없어 항상 null */
  profileImageUrl: null;
  firstMetAt: string;
  lastMetAt: string;
  meetCount: number;
  metThisMonthCount: number;
}

export interface GetMonthlyFriendsResponse {
  year: number;
  month: number;
  newFriendCount: number;
  reunitedFriendCount: number;
  newFriends: MonthlyFriend[];
  reunitedFriends: MonthlyFriend[];
}

export function getMonthlyFriends(
  year?: number,
  month?: number,
): Promise<GetMonthlyFriendsResponse> {
  return request("/friends/monthly", { query: { year, month } });
}

export interface HomeResponse {
  intro: unknown;
  meetupListPath: string;
  recommendedMeetups: ApiMeetup[];
  popularMeetups: ApiMeetup[];
}

export function getHome(lang?: string): Promise<HomeResponse> {
  return request("/home", { query: { lang } });
}
