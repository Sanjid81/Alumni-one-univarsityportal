import { JobCard } from "@/components/ui/job-card";
import { FileUploadDropzone } from "@/components/ui/file-upload-dropzone";
import { jobCreateFormToPreview } from "@/features/careers-hub/lib/job-preview";
import type { JobCreateForm } from "@/features/careers-hub/types";

interface JobCreatePreviewSidebarProps {
  form: JobCreateForm;
  onLogoSelect?: (file: File) => void;
}

export function JobCreatePreviewSidebar({
  form,
  onLogoSelect,
}: JobCreatePreviewSidebarProps) {
  const previewJob = jobCreateFormToPreview(form);

  return (
    <div className="flex w-full flex-col gap-5 xl:w-[506px] xl:shrink-0">
      <JobCard
        job={previewJob}
        modeLabel={form.jobMode}
        className="w-full"
      />
      <FileUploadDropzone onFileSelect={onLogoSelect} />
    </div>
  );
}
