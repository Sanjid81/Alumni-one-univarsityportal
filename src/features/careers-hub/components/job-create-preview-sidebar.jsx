/**
 * @typedef {object} JobCreatePreviewSidebarProps
 * @property {JobCreateForm} form
 * @property {(file: File) => void} onLogoSelect [optional]
 */

import { JobCard } from "@/components/ui/job-card";
import { FileUploadDropzone } from "@/components/ui/file-upload-dropzone";
import { jobCreateFormToPreview } from "@/features/careers-hub/lib/job-preview";
export function JobCreatePreviewSidebar({ form, onLogoSelect, }) {
    const previewJob = jobCreateFormToPreview(form);
    return (<div className="flex w-full flex-col gap-5 xl:w-[506px] xl:shrink-0">
      <JobCard job={previewJob} modeLabel={form.jobMode} className="w-full"/>
      <FileUploadDropzone onFileSelect={onLogoSelect}/>
    </div>);
}
