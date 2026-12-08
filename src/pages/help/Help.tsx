import HomeBackground from "../../shared/components/HomeBackground";
import MainGnb from "../../shared/components/MainGnb";

// TODO: 도움 화면 퍼블리싱 시 내용 추가
function Help() {
  return (
    <div className="relative isolate w-full h-full bg-white overflow-hidden">
      <HomeBackground />
      <MainGnb active="help" className="absolute inset-x-4 top-20.5" />
    </div>
  );
}

export default Help;
