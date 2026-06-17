"use client";

import Swal from "sweetalert2";
import { Card } from "@/components/ui/card";
import { CountdownDisplay } from "@/components/ui/countdown-display";
import { RegistrationSummaryCard } from "@/components/ui/registration-summary-card";
import { ShareEventCard } from "@/components/ui/share-event-card";

export function EventDetailSidebar({ event }) {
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
        ].slice(0, event.registrationTotal > 0 ? Math.min(event.registrationTotal, 9) : 0);

        if (event.registrationTotal > registrants.length) {
            const diff = event.registrationTotal - registrants.length;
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
                    <div class="font-bold text-gray-10 text-[20px] mb-1">Registered People List (${event.registrationTotal})</div>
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

    return (<div className="flex w-full flex-col gap-5 xl:max-w-[654px]">
      <Card className="p-4 sm:p-6">
        <h2 className="mb-4 text-card-title-1 text-gray-10">Event Status</h2>
        <CountdownDisplay segments={[
            { value: event.countdown.days, label: "Days" },
            { value: event.countdown.hours, label: "Hours" },
            { value: event.countdown.minutes, label: "Minutes" },
            { value: event.countdown.seconds, label: "Seconds" },
        ]}/>
      </Card>

      <Card className="p-4 sm:p-6">
        <h2 className="mb-4 text-card-title-1 text-gray-10">About This Event</h2>
        <p className="text-body-3 text-gray-5">{event.about}</p>
      </Card>

      <RegistrationSummaryCard 
        total={event.registrationTotal} 
        avatars={event.registrantAvatars} 
        className="p-4 sm:p-6"
        onViewRegistration={handleViewRegistration}
      />
      <ShareEventCard url={event.shareUrl} className="p-4 sm:p-6"/>
    </div>);
}
