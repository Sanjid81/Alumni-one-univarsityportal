export type EventTab = "active" | "upcoming" | "recent";

export interface EventTabOption {
  id: string;
  value: EventTab;
  label: string;
}

export type EventRecord = {
  id: string;
  imageSrc: string;
  category: string;
  urgencyLabel: string;
  title: string;
  date: string;
  startAt: string;
  time: string;
  location: string;
  rsvpCount: number;
  tab: EventTab;
};

export type EventStat = {
  id: string;
  label: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
  iconKey: "total" | "active" | "cancelled" | "upcoming";
  trendColorClass: string;
  sparklineSrc: string;
};

export type EventDetail = {
  id: string;
  statusLabel: string;
  title: string;
  summary: string;
  heroImageSrc: string;
  date: string;
  startAt: string;
  endAt: string;
  time: string;
  locationName: string;
  locationAddress: string;
  mapUrl: string;
  audiencePrimary: string;
  audienceSecondary: string;
  organiser: string;
  eventMode: string;
  category: string;
  createdBy: string;
  about: string;
  countdown: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
  registrationTotal: number;
  registrantAvatars: { id: string; src: string; alt: string }[];
  shareUrl: string;
};

export type EventEditForm = {
  id: string;
  pageTitle: string;
  pageSummary: string;
  eventTitle: string;
  eventStatus: string;
  eventCategory: string;
  organiser: string;
  eventMode: string;
  contactName: string;
  date: string;
  startAt: string;
  startTime: string;
  endTime: string;
  previewTime: string;
  venueName: string;
  address: string;
  audienceType: string;
  audienceNote: string;
  description: string;
  visibility: string;
  createdBy: string;
  previewImageSrc: string;
  registrationTotal: number;
  registrantAvatars: { id: string; src: string; alt: string }[];
  shareUrl: string;
};
