import { request } from "./client";
import type { Meetup } from "./meetups";

export interface HomeResponse {
  intro: unknown;
  meetupListPath: string;
  recommendedMeetups: Meetup[];
  popularMeetups: Meetup[];
}

export function getHome(lang?: string): Promise<HomeResponse> {
  return request("/home", { query: { lang } });
}
