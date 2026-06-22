import { EstablishDomainForm } from "@/features/space-management/components/establish-domain-form";

export const metadata = {
    title: "Establish Institutional Domain | AlumniOne",
    description: "Create a new institutional space and register its metrics, category, and executor details.",
};

export default function Page() {
    return <EstablishDomainForm />;
}
