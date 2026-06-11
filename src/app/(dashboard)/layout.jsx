import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getNavSections } from "@/features/layout/api";

export default async function DashboardLayout({ children, }) {
    const navSections = await getNavSections();
    return <DashboardShell navSections={navSections}>{children}</DashboardShell>;
}
