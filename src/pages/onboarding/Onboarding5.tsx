import { useEffect } from "react";
import karaokeImg from "../../assets/imgs/onboarding/onboarding-karaoke.png";
import karaokeConfetti from "../../assets/gifs/karaoke-confetti.gif";

function Onboarding5({ onNext }: { onNext: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onNext, 4000);
    return () => clearTimeout(timer);
  }, [onNext]);
  return (
    <>
      <div className="text5-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>보드게임</p>
      </div>

      <p className="text5-word absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        노래방
      </p>

      <div className="onboarding5-photo absolute left-1/2 -translate-x-1/2 top-[43%] w-[12.5rem] h-[15rem] rounded-[1.625rem] overflow-hidden shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)]">
        <img
          src={karaokeImg}
          alt="노래방"
          className="w-full h-full object-cover"
        />
      </div>

      <img
        src={karaokeConfetti}
        alt="노래방 컨페티"
        className="onboarding5-confetti absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
    </>
  );
}

export default Onboarding5;
