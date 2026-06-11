export type SpaceTab =
  | "all"
  | "engineering"
  | "business"
  | "law";

export interface SpaceTabOption {
  id: string;
  value: SpaceTab;
  label: string;
}

export type SpaceRecord = {
  id: string;
  title: string;
  emblemSrc: string;
  members: number;
  executive: string;
  school: Exclude<SpaceTab, "all">;
  hasNotification?: boolean;
};

export type SpaceStat = {
  id: string;
  label: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
  iconKey: "active" | "members" | "governance" | "engagement";
  trendColorClass: string;
  sparklineSrc: string;
};
