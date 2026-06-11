import Image from "next/image";
import {
  Briefcase,
  Calendar,
  Settings,
  Upload,
  Users,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type {
  NotificationIconType,
  NotificationRecord,
} from "@/features/notifications/types";

const iconMap: Record<
  Exclude<NotificationIconType, "avatar">,
  React.ReactNode
> = {
  calendar: <Calendar className="size-icon-md" strokeWidth={1.5} />,
  upload: <Upload className="size-icon-md" strokeWidth={1.5} />,
  users: <Users className="size-icon-md" strokeWidth={1.5} />,
  briefcase: <Briefcase className="size-icon-md" strokeWidth={1.5} />,
  settings: <Settings className="size-icon-md" strokeWidth={1.5} />,
};

interface NotificationItemProps {
  notification: NotificationRecord;
  className?: string;
}

function isStandardIconType(
  iconType: NotificationIconType,
): iconType is Exclude<NotificationIconType, "avatar"> {
  return iconType !== "avatar";
}

function NotificationVisual({
  iconType,
  avatarSrc,
  avatarAlt,
}: Pick<NotificationRecord, "iconType" | "avatarSrc" | "avatarAlt">) {
  if (iconType === "avatar" && avatarSrc) {
    return (
      <div className="relative size-11 shrink-0 overflow-hidden rounded-full">
        <Image
          src={avatarSrc}
          alt={avatarAlt ?? "Notification avatar"}
          fill
          className="object-cover"
          sizes="44px"
        />
      </div>
    );
  }

  if (!isStandardIconType(iconType)) {
    return null;
  }

  return (
    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface text-gray-10">
      {iconMap[iconType]}
    </div>
  );
}

export function NotificationItem({
  notification,
  className,
}: NotificationItemProps) {
  return (
    <div
      className={cn(
        notification.isUnread && "bg-surface",
        className,
      )}
    >
      <div className="flex items-center gap-4 px-2 py-4">
        <NotificationVisual
          iconType={notification.iconType}
          avatarSrc={notification.avatarSrc}
          avatarAlt={notification.avatarAlt}
        />

        <div className="min-w-0 flex-1">
          <p className="text-card-title-2 text-gray-10">{notification.title}</p>
          <p className="mt-1 text-body-1 text-gray-10">
            {notification.description}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          <p className="text-caption-2 uppercase text-gray-10">
            {notification.timestamp}
          </p>
          {notification.isUnread && (
            <span
              className="size-2 rounded-full bg-accent-blue"
              aria-label="Unread"
            />
          )}
        </div>
      </div>
    </div>
  );
}
