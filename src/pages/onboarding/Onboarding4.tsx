import { useEffect } from "react";
import boardgameImg from "../../assets/imgs/onboarding/onboarding-boardgame.png";

function Onboarding4({ onNext }: { onNext: () => void }) {
  useEffect(() => {
    // 컨페티 삭제 후 사진 등장(6.3초) 뒤 멈춰 있는 시간이 길어 9.3초 → 7.5초로 단축
    const timer = setTimeout(onNext, 7500);
    return () => clearTimeout(timer);
  }, [onNext]);
  return (
    <>
      <div className="text4-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>한국 생활,</p>
        <p>즐겨볼까요?</p>
      </div>

      <div className="text4-appear absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>저희는 유학생들의</p>
        <p>커뮤니티를</p>
        <p>운영하고 있어요</p>
      </div>

      <p className="text4-word absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        보드게임
      </p>

      <div className="onboarding4-photo absolute left-1/2 -translate-x-1/2 top-[43%] w-[12.5rem] h-[15rem] rounded-[1.625rem] overflow-hidden shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)]">
        <img
          src={boardgameImg}
          alt="보드게임"
          className="w-full h-full object-cover"
        />
      </div>
    </>
  );
}

export default Onboarding4;
