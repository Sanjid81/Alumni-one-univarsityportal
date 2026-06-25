/**
 * @typedef {object} NotificationItemProps
 * @property {NotificationRecord} notification
 * @property {string} className [optional]
 */

import Image from "next/image";
import { Briefcase, Calendar, Settings, Upload, Users, Mail, Check } from "lucide-react";
import { cn } from "@/lib/cn";
const iconMap = {
    calendar: <Calendar className="size-icon-md" strokeWidth={1.5}/>,
    upload: <Upload className="size-icon-md" strokeWidth={1.5}/>,
    users: <Users className="size-icon-md" strokeWidth={1.5}/>,
    briefcase: <Briefcase className="size-icon-md" strokeWidth={1.5}/>,
    settings: <Settings className="size-icon-md" strokeWidth={1.5}/>,
    mail: <Mail className="size-icon-md" strokeWidth={1.5}/>,
};
function isStandardIconType(iconType) {
    return iconType !== "avatar";
}
function NotificationVisual({ iconType, avatarSrc, avatarAlt, }) {
    if (iconType === "avatar" && avatarSrc) {
        return (<div className="relative size-11 shrink-0 overflow-hidden rounded-full">
        <Image src={avatarSrc} alt={avatarAlt ?? "Notification avatar"} fill className="object-cover" sizes="44px"/>
      </div>);
    }
    if (!isStandardIconType(iconType)) {
        return null;
    }
    return (<div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface text-gray-10">
      {iconMap[iconType]}
    </div>);
}
export function NotificationItem({ notification, className, onAcceptInvite }) {
    return (<div className={cn(notification.isUnread && "bg-surface", className)}>
      <div className="flex items-start gap-4 px-2 py-4">
        <div className="mt-1">
          <NotificationVisual iconType={notification.iconType} avatarSrc={notification.avatarSrc} avatarAlt={notification.avatarAlt}/>
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-card-title-2 text-gray-10">{notification.title}</p>
          <p className="mt-1 text-body-1 text-gray-10">
            {notification.description}
          </p>

          {notification.type === "space-invite" && (
            <div className="mt-3">
              {notification.isAccepted ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent-green bg-accent-green/10 px-2 py-1 rounded border border-accent-green/20">
                  <Check className="size-3" strokeWidth={3}/>
                  Invitation Accepted & Activated
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onAcceptInvite?.(notification)}
                  className="inline-flex items-center justify-center rounded bg-accent-blue px-3 py-1.5 text-button-2 text-white hover:bg-accent-blue/90 cursor-pointer transition-colors"
                >
                  Accept Invitation
                </button>
              )}
            </div>
          )}
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          <p className="text-caption-2 uppercase text-gray-10">
            {notification.timestamp}
          </p>
          {notification.isUnread && (<span className="size-2 rounded-full bg-accent-blue" aria-label="Unread"/>)}
        </div>
      </div>
    </div>);
}
