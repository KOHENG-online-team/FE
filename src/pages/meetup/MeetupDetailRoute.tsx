import { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
// import { meetups } from "../../features/meetup/meetupData"; // 더미 데이터 - 이제 id로 API 단건 조회
import { mapApiMeetupToCard, type Meetup } from "../../features/meetup";
import { meetupsApi } from "../../shared/api";
import Detail from "./Detail";
import { ROUTES } from "../../shared/lib/routes";

function MeetupDetailRoute() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meetup, setMeetup] = useState<Meetup | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;

    meetupsApi
      .getMeetup(id)
      // 리스트 밖에서 단건 조회라 index 정보가 없어 tint는 항상 팔레트 첫 값으로 고정됨
      .then((res) => {
        if (!cancelled) setMeetup(mapApiMeetupToCard(res, 0));
      })
      .catch((error) => {
        if (cancelled) return;
        console.error("[MeetupDetailRoute] getMeetup 실패", error);
        setNotFound(true);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (notFound) {
    return <Navigate to={ROUTES.home} replace />;
  }

  if (!meetup) {
    return null;
  }

  return <Detail meetup={meetup} onBack={() => navigate(ROUTES.home)} />;
}

export default MeetupDetailRoute;
