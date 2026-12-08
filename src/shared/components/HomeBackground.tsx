import ellipse2 from "../../assets/imgs/home/ellipse2.svg";
import ellipse3 from "../../assets/imgs/home/ellipse3.svg";

// 기기 폭이 달라도 배경이 어긋나지 않게 디자인 기준 폭 390px 대비 비율(vw)로 환산
interface HomeBackgroundProps {
  tint?: number;
}

function HomeBackground({ tint = 0.2 }: HomeBackgroundProps) {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none">
      <div className="absolute top-[48.97vw] left-0 w-[100vw] h-[18.46vw] bg-linear-to-b from-white to-white/0" />
      <img
        src={ellipse2}
        alt=""
        className="absolute left-[35.64vw] -top-[45.38vw] size-[123.33vw]"
      />
      <img
        src={ellipse3}
        alt=""
        className="absolute -left-[0.26vw] -top-[88.46vw] size-[124.36vw]"
      />
      <div
        className="absolute left-0 top-0 w-[100vw] h-[73.33vw]"
        style={{
          backgroundImage:
            `linear-gradient(206.106deg, rgba(0, 145, 255, ${tint}) 0%, rgba(0, 145, 255, 0) 58.613%)`,
        }}
      />
    </div>
  );
}

export default HomeBackground;
