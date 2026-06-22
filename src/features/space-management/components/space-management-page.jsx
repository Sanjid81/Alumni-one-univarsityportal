import { ClientBoundary } from "@/components/ui/client-boundary";
import { getSpaceStats, getSpaceTabs, getSpaces, } from "@/features/space-management/api";
import { SpaceManagementHeader } from "@/features/space-management/components/space-management-header";
import { SpaceStatCardsRow } from "@/features/space-management/components/space-stat-cards-row";
import { SpacesGrid } from "@/features/space-management/components/spaces-grid";
export async function SpaceManagementPage() {
    const [stats, tabs, spaces] = await Promise.all([
        getSpaceStats(),
        getSpaceTabs(),
        getSpaces(),
    ]);
    return (<div className="flex flex-col gap-6 pb-6">
      <SpaceManagementHeader />
      <div className="flex flex-col gap-5 px-2 sm:px-6">
        {/* <SpaceStatCardsRow stats={stats}/> */}
        <ClientBoundary>
          <SpacesGrid tabs={tabs} spaces={spaces}/>
        </ClientBoundary>
      </div>
    </div>);
}
