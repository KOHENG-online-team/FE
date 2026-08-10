import BackButton from "../../components/BackButton";
import chevronLeft from "../../assets/imgs/home/chevron-left.svg";
import profileImg from "../../assets/imgs/home/profile.png";
import countryImg from "../../assets/imgs/home/country.png";

function MyPage() {
  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <BackButton className="absolute left-4 top-13.75" />

      <div className="absolute left-4 top-36.25 w-89.5 flex items-center justify-between">
        <div className="flex gap-4 items-center">
          <div className="relative shrink-0 size-15">
            <img
              src={profileImg}
              alt=""
              className="absolute inset-0 size-full rounded-full object-cover"
            />
            <img
              src={countryImg}
              alt=""
              className="absolute left-9 top-9 size-6 rounded-full"
            />
          </div>
          <p className="text-[1rem] font-medium text-gray-80">Sofia Rossi</p>
        </div>
        {/* TODO: 프로필 편집 화면 연동 */}
        <p className="text-[0.875rem] font-normal text-gray-70 underline">
          편집
        </p>
      </div>

      <div className="absolute left-4 top-59.5 w-89.5 flex flex-col items-center bg-white rounded-[1.625rem] overflow-hidden">
        <button
          type="button"
          // TODO: 국가/언어 선택 화면 연동
          className="flex h-13 items-center justify-between w-full px-4"
        >
          <span className="text-[1.0625rem] text-black">국가/ 언어 선택</span>
          <span className="flex items-center gap-4">
            <span className="text-[1.0625rem] text-black/60">나라이름</span>
            <img
              src={chevronLeft}
              alt=""
              className="size-3.5 -scale-x-100 opacity-30"
            />
          </span>
        </button>
        <div className="h-px w-full bg-[#e6e6e6]" />
        <button
          type="button"
          // TODO: 내 모임 목록 화면 연동
          className="flex h-13 items-center justify-between w-full px-4"
        >
          <span className="text-[1.0625rem] text-black">내 모임</span>
          <img
            src={chevronLeft}
            alt=""
            className="size-3.5 -scale-x-100 opacity-30"
          />
        </button>
      </div>
    </div>
  );
}

export default MyPage;
