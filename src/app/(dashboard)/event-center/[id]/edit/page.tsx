import { EventEditPage } from "@/features/event-center/components/event-edit-page";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <EventEditPage id={id} />;
}
