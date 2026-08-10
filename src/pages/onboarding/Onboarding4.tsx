import { useEffect } from "react";
import boardgameImg from "../../assets/imgs/onboarding/onboarding-boardgame.png";
import boardgameConfetti from "../../assets/gifs/boardgame-confetti.gif";

function Onboarding4({ onNext }: { onNext: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onNext, 9300);
    return () => clearTimeout(timer);
  }, [onNext]);
  return (
    <>
      <div className="text4-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>한국에서 혼자가</p>
        <p>아니고 싶어?</p>
      </div>

      <div className="text4-appear absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>우리는 유학생들의</p>
        <p>커뮤니티를</p>
        <p>운영하고 있어</p>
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

      <img
        src={boardgameConfetti}
        alt="보드게임 컨페티"
        className="onboarding4-confetti absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
    </>
  );
}

export default Onboarding4;
