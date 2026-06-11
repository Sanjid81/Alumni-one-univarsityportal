import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getEventEditForm } from "@/features/event-center/api";
import { EventEditFormPanel } from "@/features/event-center/components/event-edit-form-panel";

interface EventEditPageProps {
  id: string;
}

export async function EventEditPage({ id }: EventEditPageProps) {
  const form = await getEventEditForm(id);

  if (!form) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-5 pb-6">
      <div className="px-6 pt-8">
        <Breadcrumbs
          items={[
            { label: "Event Center", href: "/event-center" },
            { label: "Events", href: "/event-center" },
            { label: form.id, href: `/event-center/${form.id}` },
            { label: "Edit" },
          ]}
        />
      </div>

      <div className="px-6">
        <EventEditFormPanel initialForm={form} />
      </div>
    </div>
  );
}
