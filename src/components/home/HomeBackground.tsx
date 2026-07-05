import ellipse2 from "../../assets/imgs/home/ellipse2.svg";
import ellipse3 from "../../assets/imgs/home/ellipse3.svg";

function HomeBackground() {
  return (
    <>
      <div className="absolute top-47.75 left-0 w-97.5 h-18 bg-linear-to-b from-white to-white/0 pointer-events-none" />
      <img
        src={ellipse2}
        alt=""
        className="absolute left-34.75 -top-44.25 size-120.25 pointer-events-none"
      />
      <img
        src={ellipse3}
        alt=""
        className="absolute -left-px -top-86.25 size-121.25 pointer-events-none"
      />
      <div
        className="absolute left-0 top-0 w-97.5 h-71.5 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(206.106deg, rgba(0, 145, 255, 0.4) 0%, rgba(0, 145, 255, 0) 58.613%)",
        }}
      />
    </>
  );
}

export default HomeBackground;
