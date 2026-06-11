/**
 * @typedef {object} PageProps
 * @property {Promise<{ id: string }>} params
 */

import { EventEditPage } from "@/features/event-center/components/event-edit-page";
export default async function Page({ params }) {
    const { id } = await params;
    return <EventEditPage id={id}/>;
}
