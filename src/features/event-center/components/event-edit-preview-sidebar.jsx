"use client";

/**
 * @typedef {object} PreviewRowProps
 * @property {import('react').ReactNode} icon
 * @property {string} label
 * @property {import('react').ReactNode} children
 */

/**
 * @typedef {object} EventEditPreviewSidebarProps
 * @property {EventEditForm} form
 */

import Image from "next/image";
import { Calendar, Clock, Eye, MapPin, User, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { RegistrationSummaryCard } from "@/components/ui/registration-summary-card";
import { ShareEventCard } from "@/components/ui/share-event-card";
import { Tag } from "@/components/ui/tag";
import Swal from "sweetalert2";
import { FileUploadDropzone } from "@/components/ui/file-upload-dropzone";

function PreviewRow({ icon, label, children }) {
    return (<div className="flex items-start justify-between gap-4">
      <div className="flex w-[130px] shrink-0 items-center gap-1.5 text-menu-2 text-gray-5">
        <span aria-hidden>{icon}</span>
        <span>{label}</span>
      </div>
      <div className="min-w-0 flex-1 text-body-2 text-gray-10">{children}</div>
    </div>);
}

export function EventEditPreviewSidebar({ form, onImageSelect }) {
    const handleViewRegistration = () => {
        // Mock list of registered people
        const registrants = [
            { name: "Amara Johnson", phone: "01711-234567", email: "amara.johnson@g.bracu.ac.bd" },
            { name: "Lucas Patel", phone: "01812-345678", email: "lucas.patel@g.bracu.ac.bd" },
            { name: "Sofia Martinez", phone: "01613-456789", email: "sofia.martinez@g.bracu.ac.bd" },
            { name: "Ethan Kim", phone: "01914-567890", email: "ethan.kim@g.bracu.ac.bd" },
            { name: "Priya Sharma", phone: "01515-678901", email: "priya.sharma@g.bracu.ac.bd" },
            { name: "Liam O'Connor", phone: "01316-789012", email: "liam.oconnor@g.bracu.ac.bd" },
            { name: "Yuki Tanaka", phone: "01417-890123", email: "yuki.tanaka@g.bracu.ac.bd" },
            { name: "Zainab Al-Mansoor", phone: "01818-901234", email: "zainab.almansoor@g.bracu.ac.bd" },
            { name: "Mateo Silva", phone: "01719-012345", email: "mateo.silva@g.bracu.ac.bd" }
        ].slice(0, form.registrationTotal > 0 ? Math.min(form.registrationTotal, 9) : 0);

        if (form.registrationTotal > registrants.length) {
            const diff = form.registrationTotal - registrants.length;
            for (let i = 0; i < Math.min(diff, 5); i++) {
                registrants.push({
                    name: `Alumnus Ref ${100 + i}`,
                    phone: `01720-${Math.floor(100000 + Math.random() * 900000)}`,
                    email: `alumnus${100 + i}@g.bracu.ac.bd`
                });
            }
        }

        const tableBodyHtml = registrants.length === 0 
            ? `<tr><td colspan="4" class="px-4 py-8 text-center text-gray-5 text-body-1">No registrations found for this event yet.</td></tr>`
            : registrants.map(r => `
                <tr class="hover:bg-surface transition-colors border-b border-border">
                    <td class="px-4 py-3 font-medium text-gray-10">${r.name}</td>
                    <td class="px-4 py-3 text-gray-5">${r.phone}</td>
                    <td class="px-4 py-3 text-gray-5">${r.email}</td>
                    <td class="px-4 py-3 text-center">
                        <button type="button" class="p-1 hover:bg-gray-100 rounded text-gray-5 hover:text-gray-10 cursor-pointer" onclick="window.handleRegistrantAction('${r.name}')">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="mx-auto"><path d="M3 8a1 1 0 1 1 2 0 1 1 0 0 1-2 0zm4 0a1 1 0 1 1 2 0 1 1 0 0 1-2 0zm4 0a1 1 0 1 1 2 0 1 1 0 0 1-2 0z" fill="currentColor"/></svg>
                        </button>
                    </td>
                </tr>
            `).join('');

        Swal.fire({
            html: `
                <div class="text-left font-sans">
                    <div class="font-bold text-gray-10 text-[20px] mb-1">Registered People List (${form.registrationTotal})</div>
                    <div class="text-[13px] text-gray-5 font-normal">Set the governance indicators and network scope for this node.</div>
                    
                    <div class="overflow-x-auto border border-border rounded-lg mt-4 max-h-[380px] overflow-y-auto pr-1">
                        <table class="w-full text-left text-body-3 border-collapse">
                            <thead>
                                <tr class="bg-surface text-gray-5 border-b border-border text-[11px] font-bold uppercase tracking-wider">
                                    <th class="px-4 py-3">Name</th>
                                    <th class="px-4 py-3">Phone</th>
                                    <th class="px-4 py-3">Email</th>
                                    <th class="px-4 py-3 text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-border text-[13px]">
                                ${tableBodyHtml}
                            </tbody>
                        </table>
                    </div>

                    <div class="flex items-center justify-between mt-5 pt-4 border-t border-border w-full">
                        <button id="modal-cancel-btn" class="px-4 py-2.5 border border-border rounded-md text-[13px] font-semibold text-gray-10 bg-white hover:bg-surface transition-colors cursor-pointer">
                            Cancel
                        </button>
                        <div class="flex items-center gap-2.5">
                            <button id="modal-export-xls-btn" class="inline-flex items-center gap-1.5 px-4 py-2.5 border border-border rounded-md text-[13px] font-semibold text-gray-10 bg-white hover:bg-surface transition-colors cursor-pointer">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                                Export XLS
                            </button>
                            <button id="modal-export-csv-btn" class="inline-flex items-center gap-1.5 px-4 py-2.5 border border-border rounded-md text-[13px] font-semibold text-gray-10 bg-white hover:bg-surface transition-colors cursor-pointer">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                                Export CSV
                            </button>
                        </div>
                    </div>
                </div>
            `,
            showConfirmButton: false,
            width: '780px',
            customClass: {
                popup: 'rounded-lg'
            },
            didOpen: () => {
                document.getElementById('modal-cancel-btn').addEventListener('click', () => {
                    Swal.close();
                });
                document.getElementById('modal-export-xls-btn').addEventListener('click', () => {
                    Swal.close();
                    Swal.fire({
                        title: "Exported!",
                        text: "Registrants list exported as XLS successfully.",
                        icon: "success",
                        timer: 1500,
                        showConfirmButton: false
                    });
                });
                document.getElementById('modal-export-csv-btn').addEventListener('click', () => {
                    Swal.close();
                    Swal.fire({
                        title: "Exported!",
                        text: "Registrants list exported as CSV successfully.",
                        icon: "success",
                        timer: 1500,
                        showConfirmButton: false
                    });
                });
                window.handleRegistrantAction = (name) => {
                    Swal.fire({
                        title: name,
                        text: `Governance actions for registrant: ${name}`,
                        icon: "info",
                        timer: 1200,
                        showConfirmButton: false
                    });
                };
            }
        });
    };

    return (<div className="flex w-full flex-col gap-5 xl:w-[506px] xl:shrink-0">
      <Card className="border border-border p-5">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="text-card-title-1 text-gray-10">Event Preview</h2>
          <Tag variant="urgency" className='text-[10px] font-normal'>{form.eventStatus}</Tag>
        </div>

        <div className="relative mb-5 aspect-[356/190] w-full overflow-hidden rounded-md">
          <Image src={form.previewImageSrc} alt={form.eventTitle} fill className="object-cover" sizes="506px"/>
        </div>

        <h3 className="mb-6 line-clamp-2 text-card-title-1 text-gray-10">
          {form.eventTitle}
        </h3>

        <div className="flex flex-col gap-5">
          <PreviewRow icon={<Calendar className="size-icon-md" strokeWidth={1.5}/>} label="Date">
            {form.date}
          </PreviewRow>
          <PreviewRow icon={<Clock className="size-icon-md" strokeWidth={1.5}/>} label="Time">
            {form.previewTime}
          </PreviewRow>
          <PreviewRow icon={<MapPin className="size-icon-md" strokeWidth={1.5}/>} label="Location">
            <div className="flex flex-col gap-2">
              <p>{form.venueName}</p>
              <p className="text-body-3 font-normal text-gray-5">{form.address}</p>
            </div>
          </PreviewRow>
          <PreviewRow icon={<Users className="size-icon-md" strokeWidth={1.5}/>} label="Audience">
            <div className="flex flex-col gap-2">
              <p>{form.audienceType}</p>
              <p className="text-body-3 font-normal text-gray-5">{form.audienceNote}</p>
            </div>
          </PreviewRow>
          <PreviewRow icon={<Users className="size-icon-md" strokeWidth={1.5}/>} label="Organiser">
            {form.organiser}
          </PreviewRow>
          <PreviewRow icon={<Eye className="size-icon-md" strokeWidth={1.5}/>} label="Visibility">
            {form.visibility}
          </PreviewRow>
          <PreviewRow icon={<User className="size-icon-md" strokeWidth={1.5}/>} label="Created By">
            {form.createdBy}
          </PreviewRow>
        </div>
      </Card>

      <FileUploadDropzone 
        title="Upload Event Image"
        onFileSelect={onImageSelect}
      />

      <RegistrationSummaryCard 
        total={form.registrationTotal} 
        avatars={form.registrantAvatars}
        onViewRegistration={handleViewRegistration}
      />
      <ShareEventCard url={form.shareUrl}/>
    </div>);
}
