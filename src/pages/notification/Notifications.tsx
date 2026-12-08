import { useTranslation } from "react-i18next";
import SubGnb from "../../shared/components/SubGnb";
import EmptyMessage from "../../shared/components/EmptyMessage";
import { NotificationItem, type AppNotification } from "../../features/notification";

// TODO: 알림 API가 생기면 목록 조회로 교체
const notifications: AppNotification[] = [];

function Notifications() {
  const { t } = useTranslation();

  return (
    <div className="relative w-full h-full bg-white overflow-hidden">
      <SubGnb title={t("notification.title")} />

      {notifications.length === 0 ? (
        <EmptyMessage message={t("notification.empty")} />
      ) : (
        <div className="absolute inset-x-0 top-25.75 bottom-0 overflow-y-auto scrollbar-hide">
          {notifications.map((notification) => (
            <div key={notification.id} className="border-b border-gray-30">
              <NotificationItem notification={notification} />
            </div>
          ))}
          <p className="px-4 py-8 text-center text-label-1 text-gray-60">
            {t("notification.retention")}
          </p>
        </div>
      )}
    </div>
  );
}

export default Notifications;
