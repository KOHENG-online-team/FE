import { useState } from "react";
import type { Meetup } from "./homeData";
import InfoCard from "../../components/home/InfoCard";
import Login from "../login/Login";
import chevronLeft from "../../assets/imgs/home/chevron-left.svg";

interface DetailProps {
  meetup: Meetup;
  onBack: () => void;
}

function Detail({ meetup, onBack }: DetailProps) {
  const detail = meetup.detail;
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="relative w-full h-full bg-[#3f2b9a] overflow-hidden">
      <div className="absolute inset-0 overflow-y-auto overflow-x-clip">
        <div className="relative w-full h-107.75 shrink-0">
          <img
            src={meetup.image}
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-60"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(63, 43, 154, 0) 0%, #3f2b9a 100%)",
            }}
          />

          <button
            type="button"
            onClick={onBack}
            className="absolute left-4 top-13.75 flex items-center justify-center size-12 rounded-full overflow-hidden backdrop-blur-sm"
            style={{
              boxShadow:
                "4px 8px 20px rgba(0,0,0,0.1), 0px 0px 40px rgba(0,0,0,0.1), 0px 0px 60px rgba(0,0,0,0.05)",
            }}
          >
            <div className="absolute inset-0 bg-white/65" />
            <div className="absolute inset-0 bg-[#dddddd] mix-blend-color-burn" />
            <div className="absolute inset-0 bg-[#f7f7f7] mix-blend-darken" />
            <img src={chevronLeft} alt="뒤로" className="relative size-8" />
          </button>

          <div className="absolute left-4 top-74.5 w-59 flex flex-col gap-3 items-start">
            <div
              className="flex flex-col gap-1.25 text-white font-bold w-full"
              style={{
                textShadow:
                  "4px 8px 20px rgba(0,0,0,0.1), 0px 0px 40px rgba(0,0,0,0.1), 0px 0px 60px rgba(0,0,0,0.05)",
              }}
            >
              <div className="flex items-center text-[1rem]">
                <p className="w-11.5">Week</p>
                <p className="whitespace-nowrap">{meetup.week}</p>
              </div>
              <p className="text-[1.875rem] text-center text-white/80 mix-blend-plus-darker">
                {meetup.title}
              </p>
            </div>

            {meetup.badge.variant === "open" ? (
              <div className="flex gap-1 items-center px-[0.7rem] py-[0.5rem] rounded-xl bg-[#480701]">
                <div className="size-1 rounded-full bg-[#ff5a4b]" />
                <p className="text-[0.875rem] font-bold text-[#ff5a4b] whitespace-nowrap">
                  {meetup.badge.label}
                </p>
              </div>
            ) : (
              <div className="flex items-center px-[0.7rem] py-[0.5rem] rounded-xl bg-white/20 backdrop-blur-sm">
                <p className="text-[0.875rem] font-bold text-white/60 whitespace-nowrap">
                  {meetup.badge.label}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 정보 카드 */}
        {detail && (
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
        )}
      </div>

      {/* 하단 액션 바 */}
      <div className="absolute inset-x-0 bottom-0 h-26.5 bg-white/60 backdrop-blur-sm flex flex-col justify-end items-center pt-5 pb-12 px-4">
        <div className="flex gap-2 items-center w-full">
          <button
            type="button"
            className="relative w-[8.5rem] h-[3rem] flex items-center justify-center gap-1 px-5 py-1.5 rounded-full overflow-hidden backdrop-blur-[20px] backdrop-saturate-180 text-[1.0625rem] font-medium"
            style={{ boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
          >
            <div className="absolute inset-0 bg-white/65" />
            <div className="absolute inset-0 bg-[#dddddd] mix-blend-color-burn" />
            <div className="absolute inset-0 bg-[#f7f7f7] mix-blend-darken" />
            <span className="relative text-[1.0625rem] leading-none font-medium not-italic text-center text-[#1a1a1a] mix-blend-plus-darker">
              친구에게 공유
            </span>
          </button>
          <button
            type="button"
            onClick={() => setShowLogin(true)}
            className="relative isolate w-[13.5rem] h-[3rem] flex items-center justify-center gap-1 px-4 py-1.5 rounded-[62.5rem] overflow-hidden backdrop-blur-[20px] backdrop-saturate-180 text-[1.0625rem] font-medium"
            style={{ boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
          >
            <div className="absolute inset-0 bg-white/75" />
            <div className="absolute inset-0 bg-white mix-blend-saturation" />
            <div className="absolute inset-0 bg-white mix-blend-plus-lighter" />
            <div className="absolute inset-0 bg-[#999999] mix-blend-overlay" />
            <div className="absolute inset-0 bg-[#0091ff] mix-blend-plus-darker" />
            <span className="relative leading-none text-white">
              참가 신청하기
            </span>
          </button>
        </div>
      </div>

      {showLogin && <Login onBack={() => setShowLogin(false)} />}
    </div>
  );
}

export default Detail;
