import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import {
  getDefaultSettingsForm,
  getNotificationToggles,
} from "@/features/settings/api";
import { SettingsFormPanel } from "@/features/settings/components/settings-form-panel";

export async function SettingsPage() {
  const [initialForm, notificationToggles] = await Promise.all([
    getDefaultSettingsForm(),
    getNotificationToggles(),
  ]);

  return (
    <div className="flex flex-col gap-5 pb-6">
      <div className="px-6 pt-8">
        <Breadcrumbs
          items={[
            { label: "Dashboard", href: "/" },
            { label: "Settings" },
          ]}
        />
      </div>

      <div className="px-6">
        <SettingsFormPanel
          initialForm={initialForm}
          notificationToggles={notificationToggles}
        />
      </div>
    </div>
  );
}
