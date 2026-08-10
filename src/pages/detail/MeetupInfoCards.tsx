import type { MeetupDetail } from "../home/homeData";
import InfoCard from "../../components/detail/InfoCard";

interface MeetupInfoCardsProps {
  detail: MeetupDetail;
}

function MeetupInfoCards({ detail }: MeetupInfoCardsProps) {
  return (
    <div className="flex flex-col gap-4 items-start w-full px-4 pt-4 pb-32">
      <InfoCard title="모임 소개" noBorderTop>
        <div className="text-[0.875rem] leading-5 font-medium text-white text-center">
          {detail.intro.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </InfoCard>

      <InfoCard title="주최자">
        <div className="flex flex-col items-center gap-1">
          <div className="flex flex-col gap-1 items-center">
            <div className="relative shrink-0 size-10">
              <img
                src={detail.host.avatar}
                alt={`${detail.host.name}`}
                className="absolute inset-0 size-full rounded-full object-cover"
              />
              <img
                src={detail.host.flag}
                alt={`${detail.host.flag}`}
                className="absolute left-6.5 top-5 size-5 rounded-full"
              />
            </div>
            <p className="text-[0.875rem] font-medium font-weight-500 text-white">
              {detail.host.name}
            </p>
          </div>
          <p className="text-[0.875rem] font-normal font-weight-400 text-white">
            {detail.host.message}
          </p>
        </div>
      </InfoCard>

      <InfoCard title="모임 컨텐츠">
        <div className="text-[0.875rem] leading-5 font-medium text-white text-center">
          {detail.content.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </InfoCard>

      <InfoCard title="참가 안내">
        <p className="text-[0.875rem] leading-5 font-medium text-white text-center">
          {detail.price}
        </p>
      </InfoCard>

      <InfoCard title="장소">
        <p className="text-[0.875rem] leading-5 font-medium text-white text-center">
          {detail.location}
        </p>
        <div className="aspect-336/200 relative rounded-xl w-full overflow-hidden">
          <img
            src={detail.mapImage}
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </InfoCard>
    </div>
  );
}

export default MeetupInfoCards;
