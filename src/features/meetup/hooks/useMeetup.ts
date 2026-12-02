import { useQuery } from "@tanstack/react-query";
import { getMeetup, type Meetup } from "../api";
import { meetupKeys } from "../queryKeys";
import { mapApiMeetupToCard } from "../meetupData";

// 리스트 밖에서 단건 조회라 index 정보가 없어 tint는 항상 팔레트 첫 값으로 고정됨
const toCard = (meetup: Meetup) => mapApiMeetupToCard(meetup, 0);

/** 모임 상세 (화면용 카드 데이터) */
export function useMeetup(id: string | undefined) {
  return useQuery({
    queryKey: meetupKeys.detail(id ?? ""),
    queryFn: () => getMeetup(id!),
    select: toCard,
    enabled: !!id,
  });
}
