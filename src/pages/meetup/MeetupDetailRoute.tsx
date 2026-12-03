import { Navigate, useNavigate, useParams } from "react-router-dom";
// import { meetups } from "../../features/meetup/meetupData"; // 더미 데이터 - 이제 id로 API 단건 조회
import { useMeetup } from "../../features/meetup";
import Detail from "./Detail";
import { ROUTES } from "../../shared/lib/routes";

function MeetupDetailRoute() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: meetup, isError } = useMeetup(id);

  // 백그라운드 재조회 실패 시에는 받아 둔 데이터를 그대로 보여주고, 처음 조회에 실패했을 때만 홈으로
  if (!meetup) {
    return isError ? <Navigate to={ROUTES.home} replace /> : null;
  }

  return <Detail meetup={meetup} onBack={() => navigate(ROUTES.home)} />;
}

export default MeetupDetailRoute;
