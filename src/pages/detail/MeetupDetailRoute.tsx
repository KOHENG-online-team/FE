import { Navigate, useNavigate, useParams } from "react-router-dom";
import { meetups } from "../home/homeData";
import Detail from "./Detail";

function MeetupDetailRoute() {
  const { id } = useParams();
  const navigate = useNavigate();
  const meetup = meetups.find((m) => m.id === id);

  if (!meetup) {
    return <Navigate to="/home" replace />;
  }

  return <Detail meetup={meetup} onBack={() => navigate("/home")} />;
}

export default MeetupDetailRoute;
