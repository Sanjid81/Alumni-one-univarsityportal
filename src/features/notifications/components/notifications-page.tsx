import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ClientBoundary } from "@/components/ui/client-boundary";
import {
  getNotificationTabs,
  getNotifications,
} from "@/features/notifications/api";
import { NotificationsPanel } from "@/features/notifications/components/notifications-panel";

export async function NotificationsPage() {
  const [tabs, notifications] = await Promise.all([
    getNotificationTabs(),
    getNotifications(),
  ]);

  return (
    <div className="flex flex-col gap-5 pb-6">
      <div className="px-6 pt-8">
        <Breadcrumbs
          items={[
            { label: "Dashboard", href: "/" },
            { label: "Notifications" },
          ]}
        />
      </div>

      <div className="px-6">
        <ClientBoundary>
          <NotificationsPanel
            initialNotifications={notifications}
            tabs={tabs}
          />
        </ClientBoundary>
      </div>
    </div>
  );
}
