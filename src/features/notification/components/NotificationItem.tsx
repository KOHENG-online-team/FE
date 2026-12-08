import { formatRelativeTime } from "../../../shared/lib/relativeTime";
import type { AppNotification } from "../types";

interface NotificationItemProps {
  notification: AppNotification;
}

function NotificationItem({ notification }: NotificationItemProps) {
  return (
    <div className="flex items-start gap-4 p-4">
      <p className="flex-1 min-w-0 text-label-1 text-gray-80 break-normal">{notification.message}</p>
      <p className="shrink-0 text-caption-1 leading-5 text-gray-60">
        {formatRelativeTime(notification.createdAt)}
      </p>
    </div>
  );
}

export default NotificationItem;
