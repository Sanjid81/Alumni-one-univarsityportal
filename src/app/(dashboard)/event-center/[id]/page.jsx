/**
 * @typedef {object} PageProps
 * @property {Promise<{ id: string }>} params
 */

import { EventDetailPage } from "@/features/event-center/components/event-detail-page";
export default async function Page({ params }) {
    const { id } = await params;
    return <EventDetailPage id={id}/>;
}
