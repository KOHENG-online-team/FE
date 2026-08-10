import { Navigate, useNavigate, useParams } from "react-router-dom";
import { meetups } from "../home/homeData";
import Detail from "./Detail";

function MeetupDetailRoute() {
  const { week } = useParams();
  const navigate = useNavigate();
  const meetup = meetups.find((m) => m.week === Number(week));

  if (!meetup) {
    return <Navigate to="/home" replace />;
  }

  return <Detail meetup={meetup} onBack={() => navigate("/home")} />;
}

export default MeetupDetailRoute;
