"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { ArrowLeft, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/form-field";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";
import { spaces } from "@/data/spaces";

export function EstablishDomainForm() {
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("engineering");
    const [status, setStatus] = useState("active");
    const [logoImage, setLogoImage] = useState("");
    const [customLogoUrl, setCustomLogoUrl] = useState("");
    const [executor, setExecutor] = useState("");
    const [email, setEmail] = useState("");
    const [mandate, setMandate] = useState("");

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setLogoImage(event.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim() || !executor || !email.trim()) {
            Swal.fire({
                title: "Error!",
                text: "Please fill in all required fields (Topological Designation, Principal Executor, and Email).",
                icon: "error",
                confirmButtonColor: "#4b5af5"
            });
            return;
        }

        const emblemSrc = logoImage || customLogoUrl.trim() || "/images/space-emblem-1.png";

        const newSpaceRecord = {
            id: "space-" + Math.floor(100 + Math.random() * 900),
            emblemSrc,
            school: category,
            title: title.trim(),
            members: 1,
            executive: executor,
            status,
            email: email.trim(),
            mandate: mandate.trim(),
            hasNotification: false
        };

        // Add to cached in-memory array database
        spaces.unshift(newSpaceRecord);

        // Call global window.addSpace in case state needs to be updated
        if (typeof window !== "undefined" && window.addSpace) {
            window.addSpace(newSpaceRecord);
        }

        Swal.fire({
            title: "Created!",
            text: `New space "${newSpaceRecord.title}" has been established successfully.`,
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        });

        router.push("/space-management");
    };

    const handleCancel = () => {
        router.push("/space-management");
    };

    return (
        <div className="flex flex-col gap-6 px-4 py-6 sm:p-6 max-w-4xl mx-auto w-full">
            {/* Header section */}
            <header className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                    <SidebarToggle />
                    <button 
                        type="button" 
                        onClick={handleCancel}
                        className="inline-flex items-center gap-1.5 text-body-2 text-gray-5 hover:text-gray-10 transition-colors cursor-pointer"
                    >
                        <ArrowLeft className="size-4" />
                        Back to Spaces
                    </button>
                </div>
                <h1 className="text-title-1 text-gray-10">Establish Institutional Domain</h1>
                <p className="text-body-1 text-gray-5">
                    Define the governance metrics and topological reach of this node.
                </p>
            </header>

            {/* Form Section */}
            <Card className="p-6">
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="border-b border-border pb-2">
                        <h2 className="text-card-title-lg font-semibold text-gray-10">Domain Specifications</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Topological Designation Field */}
                        <div className="md:col-span-2">
                            <TextField 
                                label="Topological Designation *" 
                                required 
                                placeholder="e.g. Computer Science & Artificial Intelligence Lab" 
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        </div>

                        {/* Space Category Field */}
                        <div className="flex flex-col gap-2">
                            <label className="text-body-2 text-gray-5">Space Category *</label>
                            <div className="relative">
                                <select 
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full appearance-none rounded-md border border-border bg-white px-4 py-3 pr-10 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                                >
                                    <option value="engineering">Department</option>
                                    <option value="business">Club</option>
                                    <option value="law">Association</option>
                                </select>
                                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-5" aria-hidden>
                                    <svg className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                    </svg>
                                </span>
                            </div>
                        </div>

                        {/* Operational Status Field */}
                        <div className="flex flex-col gap-2">
                            <label className="text-body-2 text-gray-5">Operational Status *</label>
                            <div className="relative">
                                <select 
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value)}
                                    className="w-full appearance-none rounded-md border border-border bg-white px-4 py-3 pr-10 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-5" aria-hidden>
                                    <svg className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                    </svg>
                                </span>
                            </div>
                        </div>

                        {/* Logo Upload Section */}
                        <div className="md:col-span-2 border border-border/80 rounded-md p-4 bg-gray-50/50 flex flex-col gap-3">
                            <span className="text-body-2 font-semibold text-gray-10">Institutional Emblem / Logo</span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {/* Upload Logo Image */}
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-body-3 text-gray-5 font-semibold">Upload Logo Image</label>
                                    <input 
                                        type="file" 
                                        accept="image/*" 
                                        onChange={handleFileChange}
                                        className="w-full rounded-md border border-border bg-white px-3 py-1.5 text-body-3 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:text-body-3 file:font-semibold file:bg-gray-10 file:text-white hover:file:bg-gray-10/90 file:cursor-pointer"
                                    />
                                </div>
                                {/* Or Custom Logo URL */}
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-body-3 text-gray-5 font-semibold">Or Custom Logo URL</label>
                                    <input 
                                        className="w-full rounded-md border border-border bg-white px-3 py-2 text-body-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" 
                                        placeholder="https://example.com/logo.png"
                                        value={customLogoUrl}
                                        onChange={(e) => setCustomLogoUrl(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Principal Executor (Space Admin) */}
                        <div className="flex flex-col gap-2">
                            <label className="text-body-2 text-gray-5">Principal Executor (Space Admin) *</label>
                            <div className="relative">
                                <select 
                                    value={executor}
                                    onChange={(e) => setExecutor(e.target.value)}
                                    className="w-full appearance-none rounded-md border border-border bg-white px-4 py-3 pr-10 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                                >
                                    <option value="">Select Administrator</option>
                                    <option value="Asfak Khan">Asfak Khan</option>
                                    <option value="Dr. Sarah Ahmed">Dr. Sarah Ahmed</option>
                                    <option value="Dr. Mahmud Rahman">Dr. Mahmud Rahman</option>
                                </select>
                                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-5" aria-hidden>
                                    <svg className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                    </svg>
                                </span>
                            </div>
                        </div>

                        {/* Institutional Communication (Email) */}
                        <TextField 
                            label="Institutional Communication (Email) *" 
                            required 
                            type="email"
                            placeholder="e.g. yourname@domain.com" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        {/* Space Mandate (Description) */}
                        <div className="flex flex-col gap-2 md:col-span-2">
                            <label className="text-body-2 text-gray-5">Space Mandate (Description)</label>
                            <textarea 
                                className="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 h-28 resize-none" 
                                placeholder="Briefly define the mandate for this institutional space..."
                                value={mandate}
                                onChange={(e) => setMandate(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex justify-end gap-3 border-t border-border pt-5 mt-3">
                        <button 
                            type="button" 
                            onClick={handleCancel}
                            className="px-4 py-2.5 border border-border rounded-md text-body-2 text-gray-5 hover:bg-neutral-grey transition-colors cursor-pointer"
                        >
                            Cancel
                        </button>
                        <Button type="submit" className="cursor-pointer text-nowrap">
                            <Shield className="size-4" strokeWidth={2} />
                            Establish Domain
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
