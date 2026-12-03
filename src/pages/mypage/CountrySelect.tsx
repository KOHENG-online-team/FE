import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import BackButton from "../../shared/components/BackButton";
import CircleGlassButton from "../../shared/components/CircleGlassButton";
import { useToast } from "../../shared/hooks/useToast";
import { useAuth } from "../../shared/hooks/useAuth";
import { ApiError } from "../../shared/api";
import { useCountries } from "../../features/mypage/hooks/useCountries";
import { useUpdateProfile } from "../../features/mypage/hooks/useUpdateProfile";

function CountrySelect() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [selectedCode, setSelectedCode] = useState<string | null>(
    user?.nationalityCode ?? null,
  );
  const { data: countries = [], isError } = useCountries();
  const updateProfile = useUpdateProfile();
  const saving = updateProfile.isPending;

  useEffect(() => {
    if (isError) showToast(t("mypage.countryLoadFailed"));
  }, [isError, showToast, t]);

  const handleConfirm = async () => {
    if (!selectedCode || saving) return;
    try {
      await updateProfile.mutateAsync({ nationalityCode: selectedCode });
      navigate(-1);
    } catch (error) {
      let message = t("mypage.saveFailed");
      if (error instanceof ApiError) {
        if (error.status === 400) {
          message = t("mypage.invalidCountry");
        } else if (error.status === 404) {
          message = t("mypage.userNotFound");
        }
      }
      showToast(message);
    }
  };

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <BackButton className="absolute left-4 top-13.75" />
      <p className="absolute left-1/2 -translate-x-1/2 top-15.25 text-headline-3 font-bold text-gray-80 whitespace-nowrap">
        {t("mypage.countryLanguage")}
      </p>
      <CircleGlassButton
        ariaLabel={t("common.save")}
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
            <span className="text-body text-black">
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
