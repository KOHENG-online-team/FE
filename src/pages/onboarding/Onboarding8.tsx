import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ActionSheet from "../../components/ActionSheet";
import Login from "../login/Login";

function Onboarding8() {
  const [exiting, setExiting] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [returning, setReturning] = useState(false);
  const navigate = useNavigate();

  const handleShowLogin = () => {
    setExiting(true);
    setTimeout(() => setShowLogin(true), 400);
  };

  const handleBackFromLogin = () => {
    setShowLogin(false);
    setExiting(false);
    setReturning(true);
  };

  return (
    <>
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          left: "-9.4375rem",
          top: "-0.25rem",
          width: "43.25rem",
          height: "43.25rem",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(200,230,255,0.2) 40%, transparent 70%)",
        }}
      />

      <p className="text8-appear absolute top-[34%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        너도 함께할래?
      </p>

      <ActionSheet
        animationDelay={returning ? "0s" : "3.1s"}
        exiting={exiting}
        buttons={[
          {
            label: "로그인하고 모임 신청하기",
            onClick: handleShowLogin,
            variant: "primary",
          },
          { label: "둘러보기", onClick: handleShowLogin },
        ]}
      />

      {showLogin && (
        <Login
          onBack={handleBackFromLogin}
          onGoogleLogin={(result) =>
            navigate(result.nextStep === "COMPLETE" ? "/home" : "/verify")
          }
          onAppleLogin={(result) =>
            navigate(result.nextStep === "COMPLETE" ? "/home" : "/verify")
          }
          googleLabel="구글 로그인"
          titleLines={["지금 로그인하고", "유학생 커뮤니티를 이용해보세요"]}
          showAppleLogin
        />
      )}
    </>
  );
}

export default Onboarding8;
