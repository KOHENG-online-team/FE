import type { MeetupDetail } from "../home/homeData";
import InfoCard from "../../components/detail/InfoCard";
import CountryFlag from "../../components/CountryFlag";

function MapLinkButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-1 min-w-0 h-9 items-center justify-center rounded-full border border-white/40 bg-white/15 text-[0.8125rem] font-medium text-white"
    >
      {label}
    </a>
  );
}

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
              <CountryFlag
                nationalityCode={detail.host.nationalityCode}
                size={20}
                className="absolute left-6.5 top-5"
              />
            </div>
            <p className="text-[0.875rem] font-medium font-weight-500 text-white">
              {detail.host.name}
            </p>
          </div>
        </div>
      </InfoCard>

      {detail.content.length > 0 && (
        <InfoCard title="모임 컨텐츠">
          <div className="text-[0.875rem] leading-5 font-medium text-white text-center">
            {detail.content.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </InfoCard>
      )}

      <InfoCard title="참가 안내">
        <div className="text-[0.875rem] leading-5 font-medium text-white text-center">
          <p>{detail.price}</p>
          {detail.bankAccount && <p>{detail.bankAccount}</p>}
        </div>
      </InfoCard>

      <InfoCard title="장소">
        <p className="text-[0.875rem] leading-5 font-medium text-white text-center">
          {detail.location.name}
        </p>
        {/* 상세 주소와 찾아오는 길 안내는 한 묶음으로 붙여서 표시 */}
        {(detail.location.address || detail.location.guide.length > 0) && (
          <div className="text-center">
            {detail.location.address && (
              <p className="text-[0.875rem] leading-5 font-medium text-white/70">
                {detail.location.address}
              </p>
            )}
            {detail.location.guide.map((line, i) => (
              <p key={i} className="text-[0.8125rem] leading-5 text-white/80">
                {line}
              </p>
            ))}
          </div>
        )}
        {/* 외부 지도 앱/웹으로 열기 - Capacitor가 외부 링크는 웹뷰 밖(지도 앱 또는 브라우저)으로 넘김 */}
        <div className="flex gap-2 w-full">
          <MapLinkButton href={detail.location.googleMapUrl} label="구글맵에서 보기" />
          <MapLinkButton href={detail.location.naverMapUrl} label="네이버맵에서 보기" />
        </div>
        {/* TODO: 지도 이미지 - 실제 지도 연동 전까지 보류
        <div className="aspect-336/200 relative rounded-xl w-full overflow-hidden">
          <img
            src={detail.mapImage}
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
        </div>
        */}
      </InfoCard>
    </div>
  );
}

export default MeetupInfoCards;
