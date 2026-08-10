import { useEffect } from "react";
import partyImg from "../../assets/imgs/onboarding/onboarding-party.png";
import partyConfetti from "../../assets/gifs/party-confetti.gif";

function Onboarding6({ onNext }: { onNext: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onNext, 4000);
    return () => clearTimeout(timer);
  }, [onNext]);
  return (
    <>
      <div className="text5-prev absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <p>노래방</p>
      </div>

      <p className="text5-word absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        개강파티
      </p>

      <div className="onboarding5-photo absolute left-1/2 -translate-x-1/2 top-[43%] w-[12.5rem] h-[15rem] rounded-[1.625rem] overflow-hidden shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)]">
        <img
          src={partyImg}
          alt="개강파티"
          className="w-full h-full object-cover"
        />
      </div>

      <img
        src={partyConfetti}
        alt="개강파티 컨페티"
        className="onboarding5-confetti absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
    </>
  );
}

export default Onboarding6;
