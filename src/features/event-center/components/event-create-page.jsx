import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getDefaultEventCreateForm } from "@/features/event-center/api";
import { EventCreateFormPanel } from "@/features/event-center/components/event-create-form-panel";

export async function EventCreatePage() {
    const initialForm = await getDefaultEventCreateForm();
    
    return (
      <div className="flex flex-col gap-5 pb-6">
        <div className="px-6 pt-8">
          <Breadcrumbs items={[
              { label: "Event Center", href: "/event-center" },
              { label: "Events", href: "/event-center" },
              { label: "Create" },
          ]}/>
        </div>
  
        <div className="p-3 md:px-6">
          <EventCreateFormPanel initialForm={initialForm}/>
        </div>
      </div>
    );
}
