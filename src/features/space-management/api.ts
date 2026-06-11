import { spaceStats, spaceTabs, spaces } from "@/features/space-management/data";
import type { SpaceRecord, SpaceStat, SpaceTabOption } from "@/features/space-management/types";

export async function getSpaceTabs(): Promise<SpaceTabOption[]> {
  return spaceTabs;
}

export async function getSpaceStats(): Promise<SpaceStat[]> {
  return spaceStats;
}

export async function getSpaces(): Promise<SpaceRecord[]> {
  return spaces;
}
