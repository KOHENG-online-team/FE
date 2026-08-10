import { useNavigate } from "react-router-dom";
import BackButton from "../../components/BackButton";
import GlassButton from "../../components/GlassButton";

function SchoolVerifyComplete() {
  const navigate = useNavigate();

  return (
    <div className="absolute inset-0 z-30 bg-gray-10 overflow-hidden">
      <BackButton className="absolute left-4 top-13.75" />

      <div className="absolute left-4 top-35.75 flex flex-col gap-3.5">
        <div className="flex flex-col text-[1.75rem] font-bold leading-[1.3] text-gray-90 whitespace-nowrap">
          <p>인증 사진 업로드가</p>
          <p>완료되었어요</p>
        </div>
        <div className="flex flex-col text-[1.125rem] font-medium leading-[1.4] text-gray-70 whitespace-nowrap">
          <p>확인 후 1-2일 안에</p>
          <p>인증이 완료될 예정이에요</p>
        </div>
      </div>

      <GlassButton
        label="확인"
        onClick={() => navigate("/home")}
        className="absolute left-4 right-4 bottom-12 h-12"
      />
    </div>
  );
}

export default SchoolVerifyComplete;
