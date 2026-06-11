/**
 * @typedef {| "all"
  | "engineering"
  | "business"
  | "law"} SpaceTab
 */

/**
 * @typedef {object} SpaceTabOption
 * @property {string} id
 * @property {SpaceTab} value
 * @property {string} label
 */

/**
 * @typedef {{
  id: string;
  title: string;
  emblemSrc: string;
  members: number;
  executive: string;
  school: Exclude<SpaceTab, "all">;
  hasNotification?: boolean;
}} SpaceRecord
 */

/**
 * @typedef {{
  id: string;
  label: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
  iconKey: "active" | "members" | "governance" | "engagement";
  trendColorClass: string;
  sparklineSrc: string;
}} SpaceStat
 */
