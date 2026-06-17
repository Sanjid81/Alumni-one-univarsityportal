"use client";
import { useState } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldAlert, Activity, ShieldCheck, Download, AlertTriangle } from "lucide-react";
import Swal from "sweetalert2";

export default function AuditLogsPage() {
    const [logs] = useState([
        { id: "LOG-5421", user: "Admin Sabbir", role: "Super Administrator", action: "Updated Institutional Identity branding colors", ip: "192.168.10.25", severity: "info", date: "June 17, 2026, 12:45 PM" },
        { id: "LOG-5420", user: "Dr. Sarah Ahmed", role: "Space Administrator", action: "Approved CS Lab membership request", ip: "192.168.10.42", severity: "success", date: "June 17, 2026, 11:30 AM" },
        { id: "LOG-5419", user: "Asfak Khan", role: "Space Administrator", action: "Created event: Annual Alumni Gala 2025", ip: "192.168.10.12", severity: "success", date: "June 17, 2026, 10:15 AM" },
        { id: "LOG-5418", user: "Unknown User", role: "Guest / External", action: "Failed administrator login attempt", ip: "103.88.22.140", severity: "warning", date: "June 16, 2026, 09:20 PM" },
        { id: "LOG-5417", user: "Admin Sabbir", role: "Super Administrator", action: "Modified roles & permissions of user Dr. Mahmud Rahman", ip: "192.168.10.25", severity: "danger", date: "June 16, 2026, 04:30 PM" },
    ]);

    const handleExport = () => {
        Swal.fire({
            title: "Export Successful",
            text: "Audit logs exported as CSV successfully.",
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        });
    };

    return (
        <div className="flex flex-col gap-5 pb-6">
            <div className="px-6 pt-8">
                <Breadcrumbs items={[
                    { label: "Dashboard", href: "/" },
                    { label: "Audit Logs" },
                ]}/>
            </div>

            <div className="px-6 flex flex-col gap-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-title-1 text-gray-10">Audit Logs</h1>
                        <p className="text-body-1 text-gray-5">
                            Audit trail and security logs of recent administrative activities.
                        </p>
                    </div>
                    <Button variant="secondary" className="shrink-0 border bg-white" onClick={handleExport}>
                        <Download className="size-icon-md" strokeWidth={1.5}/>
                        Export Logs
                    </Button>
                </div>

                {/* Stats cards row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <Card className="p-5 flex items-center gap-4">
                        <div className="flex size-12 items-center justify-center rounded-lg bg-surface text-accent-blue">
                            <Activity className="size-6" strokeWidth={1.5} />
                        </div>
                        <div>
                            <p className="text-tag-1 text-gray-5">Total Actions (24h)</p>
                            <h2 className="text-card-title-lg text-gray-10 font-bold mt-1">124 Actions</h2>
                        </div>
                    </Card>

                    <Card className="p-5 flex items-center gap-4">
                        <div className="flex size-12 items-center justify-center rounded-lg bg-surface text-accent-green">
                            <ShieldCheck className="size-6" strokeWidth={1.5} />
                        </div>
                        <div>
                            <p className="text-tag-1 text-gray-5">Security Status</p>
                            <h2 className="text-card-title-lg text-accent-green font-bold mt-1">All Systems Normal</h2>
                        </div>
                    </Card>

                    <Card className="p-5 flex items-center gap-4">
                        <div className="flex size-12 items-center justify-center rounded-lg bg-surface text-accent-red">
                            <ShieldAlert className="size-6" strokeWidth={1.5} />
                        </div>
                        <div>
                            <p className="text-tag-1 text-gray-5">Security Alerts</p>
                            <h2 className="text-card-title-lg text-accent-red font-bold mt-1">1 Alert</h2>
                        </div>
                    </Card>
                </div>

                {/* Logs Table */}
                <Card className="p-5">
                    <h2 className="text-card-title-1 text-gray-10 mb-4">Security Event Logs</h2>
                    <div className="overflow-x-auto border border-border rounded-lg">
                        <table className="w-full text-left text-body-3 border-collapse">
                            <thead>
                                <tr className="bg-surface border-b border-border text-gray-5 text-[11px] font-bold uppercase tracking-wider">
                                    <th className="px-4 py-3">Log ID</th>
                                    <th className="px-4 py-3">Admin User</th>
                                    <th className="px-4 py-3">Action Details</th>
                                    <th className="px-4 py-3">IP Address</th>
                                    <th className="px-4 py-3">Severity</th>
                                    <th className="px-4 py-3">Timestamp</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border text-[13px] text-gray-10">
                                {logs.map((log) => (
                                    <tr key={log.id} className="hover:bg-surface transition-colors border-b border-border">
                                        <td className="px-4 py-3 font-semibold">{log.id}</td>
                                        <td className="px-4 py-3">
                                            <div>
                                                <p className="font-semibold text-gray-10">{log.user}</p>
                                                <p className="text-[11px] text-gray-5">{log.role}</p>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-gray-10">{log.action}</td>
                                        <td className="px-4 py-3 text-gray-5">{log.ip}</td>
                                        <td className="px-4 py-3">
                                            {log.severity === "success" || log.severity === "info" ? (
                                                <span className="inline-flex items-center gap-1 rounded-full bg-accent-green/10 px-2.5 py-0.5 text-xs font-semibold text-accent-green">
                                                    Normal
                                                </span>
                                            ) : log.severity === "warning" ? (
                                                <span className="inline-flex items-center gap-1 rounded-full bg-accent-orange/10 px-2.5 py-0.5 text-xs font-semibold text-accent-orange">
                                                    Warning
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 rounded-full bg-accent-red/10 px-2.5 py-0.5 text-xs font-semibold text-accent-red">
                                                    Critical
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-gray-5">{log.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </div>
    );
}
