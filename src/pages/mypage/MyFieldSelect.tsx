import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SubGnb from "../../shared/components/SubGnb";
import CheckButton from "../../shared/components/CheckButton";
import Icon from "../../shared/components/Icon";
import Toggle from "../../shared/components/Toggle";
import { HELP_CATEGORIES, type HelpCategory } from "../../features/mypage/helpCategories";

// TODO: 내 분야·알림 설정 API가 생기면 서버 값으로 초기화
const INITIAL_CATEGORIES: HelpCategory[] = [];
const INITIAL_NOTIFICATION = false;

function MyFieldSelect() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [selected, setSelected] = useState<HelpCategory[]>(INITIAL_CATEGORIES);
  const [notification, setNotification] = useState(INITIAL_NOTIFICATION);

  const isChanged =
    notification !== INITIAL_NOTIFICATION ||
    selected.length !== INITIAL_CATEGORIES.length ||
    selected.some((c) => !INITIAL_CATEGORIES.includes(c));

  const toggleCategory = (category: HelpCategory) => {
    setSelected((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    );
  };

  // TODO: 저장 API 연결
  const handleConfirm = () => {
    navigate(-1);
  };

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <SubGnb
        title={t("mypage.myField")}
        right={
          <CheckButton
            label={t("common.save")}
            onClick={handleConfirm}
            disabled={!isChanged}
            className="relative"
          />
        }
      />

      <div className="absolute inset-x-4 top-33 bottom-0 flex flex-col gap-4.5 overflow-y-auto scrollbar-hide">
        <div className="flex flex-col py-0.5 bg-white rounded-[1.375rem] overflow-hidden">
          {HELP_CATEGORIES.map((category, i) => {
            const isSelected = selected.includes(category);
            return (
              <div key={category}>
                {i > 0 && <div className="h-px mx-4 bg-gray-30" />}
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => toggleCategory(category)}
                  className="flex h-13 items-center gap-2 w-full px-4 text-left"
                >
                  <span className="flex-1 min-w-0 truncate text-body text-gray-100">
                    {t(`helpCategory.${category}`)}
                  </span>
                  {isSelected && <Icon name="check" size="M" className="text-[#0091ff]" />}
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex h-13 items-center justify-between gap-2 px-4 bg-white rounded-[1.625rem]">
            <span className="min-w-0 truncate text-body text-gray-100">
              {t("mypage.helpNotification")}
            </span>
            <Toggle
              checked={notification}
              onChange={setNotification}
              label={t("mypage.helpNotification")}
            />
          </div>
          <p className="px-4 text-label-1 text-gray-60">{t("mypage.helpNotificationDescription")}</p>
        </div>
      </div>
    </div>
  );
}

export default MyFieldSelect;
