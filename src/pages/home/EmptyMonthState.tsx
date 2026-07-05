import profile from "../../assets/imgs/home/profile.png";
import country from "../../assets/imgs/home/country.png";

interface EmptyMonthStateProps {
  month: string;
}

function EmptyMonthState({ month }: EmptyMonthStateProps) {
  return (
    <div className="flex flex-col gap-10 items-center w-full">
      {/* 다른 사람들 경험 카드 */}
      <div className="flex flex-col gap-3.25 items-start w-full pt-5 pb-7 px-5 rounded-4xl bg-white/60 backdrop-blur-[20px] backdrop-saturate-180 border border-white/40 shadow-[0px_8px_40px_0px_rgba(0,0,0,0.08)]">
        <p className="text-[1rem] font-bold text-[#535a67]">
          다른 사람들은 이런 경험을 했어요
        </p>
        <div className="flex flex-col gap-2.5 items-start w-full">
          <div className="flex gap-1 items-center">
            <div className="relative shrink-0 size-10">
              <img
                src={profile}
                alt=""
                className="absolute inset-0 size-full rounded-full object-cover"
              />
              <img
                src={country}
                alt=""
                className="absolute left-6.5 top-5 size-5 rounded-full"
              />
            </div>
            <p className="text-[0.875rem] font-medium text-[#535a67]">
              Sofia Rossi
            </p>
          </div>
          <div className="text-[0.875rem] leading-5 font-medium text-black">
            <p>처음엔 조금 긴장했는데 다들 먼저 말을 걸어줘서 편하게</p>
            <p>대화할 수 있었어요. 모임 끝나고 지금도 연락하고 있어요!</p>
          </div>
        </div>
      </div>

      {/* 참여한 모임 없음 안내 */}
      <div className="flex flex-col gap-4 items-center w-full">
        <div className="flex flex-col gap-1 items-center text-center w-full text-[1rem] leading-5">
          <p className="font-medium text-[#535a67] w-full">
            {month}에 참여한 모임이 없어요
          </p>
          <p className="font-normal text-[#8d96a3] w-full">모임에 참여해보렴</p>
        </div>
        <button
          className="flex items-center justify-center gap-1 w-50 h-12 px-5 py-1.5 rounded-[1.25rem] bg-[rgba(0,145,255,0.85)] backdrop-blur-[20px] backdrop-saturate-180 text-white text-[1.0625rem] font-medium"
          style={{ boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
        >
          이번달 소셜링 참여하기
        </button>
      </div>
    </div>
  );
}

export default EmptyMonthState;
