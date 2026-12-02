import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../../shared/components/BackButton";
import CircleGlassButton from "../../shared/components/CircleGlassButton";
import { useToast } from "../../shared/components/ToastProvider";
import { useAuth } from "../../shared/context/AuthContext";
import { countriesApi, usersApi, ApiError } from "../../shared/api";
import type { Country } from "../../shared/api";

function CountrySelect() {
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();
  const { showToast } = useToast();
  const [countries, setCountries] = useState<Country[]>([]);
  const [selectedCode, setSelectedCode] = useState<string | null>(
    user?.nationalityCode ?? null,
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;

    countriesApi
      .getCountries()
      .then((res) => {
        if (!cancelled) {
          // 외국인 사용자가 많아 영문 국가명(name) 알파벳순으로 표시
          setCountries([...res].sort((a, b) => a.name.localeCompare(b.name, "en")));
        }
      })
      .catch((error) => {
        if (!cancelled) {
          console.error("[CountrySelect] getCountries 실패", error);
          showToast("국가 목록을 불러오지 못했습니다.");
        }
      });

    return () => {
      cancelled = true;
    };
    // showToast는 렌더마다 새로 생성되는 함수라 의존성에 넣으면 재요청 루프가 생김 - 마운트 시 1회만 조회
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleConfirm = async () => {
    if (!selectedCode || saving) return;
    setSaving(true);
    try {
      await usersApi.updateProfile({ nationalityCode: selectedCode });
      await refreshUser();
      navigate(-1);
    } catch (error) {
      let message = "저장에 실패했습니다.";
      if (error instanceof ApiError) {
        if (error.status === 400) {
          message = "국가 정보가 올바르지 않습니다.";
        } else if (error.status === 404) {
          message = "사용자 정보를 찾을 수 없습니다.";
        }
      }
      showToast(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <BackButton className="absolute left-4 top-13.75" />
      <p className="absolute left-1/2 -translate-x-1/2 top-15.25 text-[1.125rem] font-bold text-gray-80 whitespace-nowrap">
        국가/ 언어 선택
      </p>
      <CircleGlassButton
        ariaLabel="저장"
        onClick={handleConfirm}
        className={`absolute right-4 top-13.75 size-12 ${
          !selectedCode || saving ? "opacity-50" : ""
        }`}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 6L9 17L4 12"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </CircleGlassButton>

      <div className="absolute inset-x-4 top-35.75 bottom-8 flex flex-col items-center bg-white rounded-[1.625rem] overflow-y-auto">
        {countries.map((country) => (
          <button
            key={country.code}
            type="button"
            onClick={() => setSelectedCode(country.code)}
            className="flex h-13 shrink-0 items-center justify-between w-full px-4 border-t border-[#e6e6e6] first:border-t-0"
          >
            <span className="text-[1.0625rem] text-black">
              {country.name}
            </span>
            {selectedCode === country.code && (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M20 6L9 17L4 12"
                  stroke="#0091FF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CountrySelect;
