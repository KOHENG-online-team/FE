import type { MeetupListQuery } from "./api";

export const meetupKeys = {
  all: ["meetups"] as const,
  list: (query: MeetupListQuery) => ["meetups", "list", query] as const,
  detail: (id: string) => ["meetups", "detail", id] as const,
};

export const applicationKeys = {
  mine: ["applications", "me"] as const,
};
