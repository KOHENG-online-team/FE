import ellipse2 from "../../assets/imgs/home/ellipse2.svg";
import ellipse3 from "../../assets/imgs/home/ellipse3.svg";

/**
 * 배경 원/그라데이션 위치·크기는 디자인 기준 뷰포트 390px 대비 비율(vw)로 환산.
 * 기존엔 고정 px(rem)라 390px가 아닌 기기(SE, Pro Max, 안드로이드 등)에서
 * 배경이 화면 폭을 못 채우거나 원이 어긋나 보이는 문제가 있었음.
 */
function HomeBackground() {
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
            "linear-gradient(206.106deg, rgba(0, 145, 255, 0.2) 0%, rgba(0, 145, 255, 0) 58.613%)",
        }}
      />
    </div>
  );
}

export default HomeBackground;
