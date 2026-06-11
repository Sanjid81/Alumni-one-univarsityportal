import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getDefaultJobCreateForm } from "@/features/careers-hub/api";
import { JobCreateFormPanel } from "@/features/careers-hub/components/job-create-form-panel";

export async function JobCreatePage() {
  const initialForm = await getDefaultJobCreateForm();

  return (
    <div className="flex flex-col gap-5 pb-6">
      <div className="px-6 pt-8">
        <Breadcrumbs
          items={[
            { label: "Careers Hub", href: "/careers-hub" },
            { label: "Post a Job" },
          ]}
        />
      </div>

      <div className="px-6">
        <JobCreateFormPanel initialForm={initialForm} />
      </div>
    </div>
  );
}
