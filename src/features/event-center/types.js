/**
 * @typedef {"active" | "upcoming" | "recent"} EventTab
 */

/**
 * @typedef {object} EventTabOption
 * @property {string} id
 * @property {EventTab} value
 * @property {string} label
 */

/**
 * @typedef {{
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
}} EventRecord
 */

/**
 * @typedef {{
  id: string;
  label: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
  iconKey: "total" | "active" | "cancelled" | "upcoming";
  trendColorClass: string;
  sparklineSrc: string;
}} EventStat
 */

/**
 * @typedef {{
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
}} EventDetail
 */

/**
 * @typedef {{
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
}} EventEditForm
 */
