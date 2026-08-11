import { useEffect, useRef, type ReactNode } from "react";
import { loadGoogleIdentityScript } from "../../lib/googleIdentity";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

interface GoogleLoginButtonProps {
  className?: string;
  children: ReactNode;
  onCredential: (idToken: string) => void;
}

/**
 * 디자인은 children(우리 커스텀 버튼)을 그대로 보여주고,
 * 실제 클릭은 투명하게 겹친 구글 공식 버튼이 처리하도록 위임한다.
 * (구글 팝업은 구글이 렌더링한 버튼을 통해서만 안정적으로 뜨기 때문)
 */
function GoogleLoginButton({
  className = "",
  children,
  onCredential,
}: GoogleLoginButtonProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const onCredentialRef = useRef(onCredential);

  useEffect(() => {
    onCredentialRef.current = onCredential;
  }, [onCredential]);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) {
      console.warn(
        "VITE_GOOGLE_CLIENT_ID가 설정되지 않아 구글 로그인 버튼이 동작하지 않습니다.",
      );
      return;
    }

    let cancelled = false;

    loadGoogleIdentityScript()
      .then(() => {
        if (cancelled || !overlayRef.current || !window.google) return;

        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response) => onCredentialRef.current(response.credential),
        });

        const width = Math.round(
          wrapperRef.current?.getBoundingClientRect().width ?? 300,
        );

        window.google.accounts.id.renderButton(overlayRef.current, {
          type: "standard",
          size: "large",
          width: Math.min(width, 400),
        });
      })
      .catch((error) => {
        console.error(error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <div aria-hidden className="pointer-events-none">
        {children}
      </div>
      <div
        ref={overlayRef}
        className="absolute inset-0 flex items-center justify-center overflow-hidden opacity-0"
      />
    </div>
  );
}

export default GoogleLoginButton;
