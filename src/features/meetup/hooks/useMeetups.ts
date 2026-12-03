import { useQuery } from "@tanstack/react-query";
import { getMeetups, type Meetup, type MeetupListQuery } from "../api";
import { meetupKeys } from "../queryKeys";
import { mapApiMeetupToCard } from "../meetupData";
import type { PaginatedResult } from "../../../shared/api";

const toCards = (res: PaginatedResult<Meetup>) =>
  res.items.map(mapApiMeetupToCard);

/** 모임 목록 (화면용 카드 데이터) */
export function useMeetups(
  query: MeetupListQuery,
  options: { enabled?: boolean } = {},
) {
  return useQuery({
    queryKey: meetupKeys.list(query),
    queryFn: () => getMeetups(query),
    select: toCards,
    enabled: options.enabled,
  });
}
