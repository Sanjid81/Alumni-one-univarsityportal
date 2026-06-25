"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Swal from "sweetalert2";
import { ArrowLeft, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/form-field";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";
import { spaces } from "@/data/spaces";
import { notifications as defaultNotifications } from "@/data/notifications";

export function EstablishDomainForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const editId = searchParams.get("edit");
    const isEditMode = !!editId;

    const [title, setTitle] = useState(""); // Space Full Name
    const [shortName, setShortName] = useState(""); // Space Short Name
    const [category, setCategory] = useState("engineering");
    const [status, setStatus] = useState("inactive"); // Default to inactive until accepted
    const [logoImage, setLogoImage] = useState("");
    const [customLogoUrl, setCustomLogoUrl] = useState("");
    const [adminName, setAdminName] = useState("");
    const [adminEmail, setAdminEmail] = useState("");
    const [mandate, setMandate] = useState("");
    const [hasNameMatch, setHasNameMatch] = useState(false);

    // Real-time Space Name check
    useEffect(() => {
        if (!title.trim()) {
            setHasNameMatch(false);
            return;
        }
        let existingList = [];
        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("spaces_data");
            if (stored) {
                existingList = JSON.parse(stored);
            } else {
                existingList = spaces;
            }
        }
        const match = existingList.some(s => 
            s.id !== editId && 
            s.title.toLowerCase().trim() === title.toLowerCase().trim()
        );
        setHasNameMatch(match);
    }, [title, editId]);

    // Load existing space data in edit mode
    useEffect(() => {
        if (isEditMode) {
            let existingList = [];
            const stored = localStorage.getItem("spaces_data");
            if (stored) {
                existingList = JSON.parse(stored);
            } else {
                existingList = spaces;
            }
            const spaceToEdit = existingList.find(s => s.id === editId);
            if (spaceToEdit) {
                setTitle(spaceToEdit.title || "");
                setShortName(spaceToEdit.shortName || "");
                setCategory(spaceToEdit.school || "engineering");
                setStatus(spaceToEdit.status || "active");
                setLogoImage("");
                setCustomLogoUrl(spaceToEdit.emblemSrc.startsWith("data:") ? "" : (spaceToEdit.emblemSrc || ""));
                setAdminName(spaceToEdit.executive || "");
                setAdminEmail(spaceToEdit.email || "");
                setMandate(spaceToEdit.mandate || "");
            }
        }
    }, [editId, isEditMode]);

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

        if (!title.trim() || !shortName.trim() || !adminName.trim() || !adminEmail.trim()) {
            Swal.fire({
                title: "Error!",
                text: "Please fill in all required fields (Space Full Name, Space Short Name, Admin Name, and Admin Email).",
                icon: "error",
                confirmButtonColor: "#4b5af5"
            });
            return;
        }

        // Duplicates Validation (Case-insensitive check for Full Name and Short Name)
        let existingList = [];
        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("spaces_data");
            if (stored) {
                existingList = JSON.parse(stored);
            } else if (window.getSpacesList) {
                existingList = window.getSpacesList();
            } else {
                existingList = spaces;
            }
        }

        const isDuplicate = existingList.some(s => 
            s.id !== editId && 
            s.title.toLowerCase().trim() === title.toLowerCase().trim() &&
            s.school.toLowerCase().trim() === category.toLowerCase().trim()
        );

        if (isDuplicate) {
            Swal.fire({
                title: "Duplicate Space Name!",
                text: `A space with the name "${title}" already exists in the same category. Please choose a unique name for this category.`,
                icon: "error",
                confirmButtonColor: "#ef4444"
            });
            return;
        }

        const emblemSrc = logoImage || customLogoUrl.trim() || "/images/space-emblem-1.png";

        if (isEditMode) {
            // Edit/Save Logic
            const updatedList = existingList.map(s => {
                if (s.id === editId) {
                    return {
                        ...s,
                        title: title.trim(),
                        shortName: shortName.trim(),
                        school: category,
                        executive: adminName.trim(),
                        email: adminEmail.trim(),
                        mandate: mandate.trim(),
                        emblemSrc
                    };
                }
                return s;
            });
            localStorage.setItem("spaces_data", JSON.stringify(updatedList));

            Swal.fire({
                title: "Updated!",
                text: "Space details have been saved successfully.",
                icon: "success",
                timer: 1500,
                showConfirmButton: false
            });

            router.push("/space-management");
        } else {
            // Create/Invite Logic
            const newSpaceRecord = {
                id: "space-" + Math.floor(100 + Math.random() * 900),
                emblemSrc,
                school: category,
                title: title.trim(),
                shortName: shortName.trim(),
                members: 0,
                executive: adminName.trim(),
                email: adminEmail.trim(),
                status: "inactive", // inactive by default until email invitation accepted
                mandate: mandate.trim(),
                hasNotification: false
            };

            // Save to localStorage
            const stored = localStorage.getItem("spaces_data");
            let updatedList = [];
            if (stored) {
                updatedList = JSON.parse(stored);
            } else {
                updatedList = [...spaces];
            }
            updatedList.unshift(newSpaceRecord);
            localStorage.setItem("spaces_data", JSON.stringify(updatedList));

            // Save to notifications localStorage
            const inviteNotification = {
                id: "invite-" + newSpaceRecord.id,
                title: `Space Admin Invitation: ${newSpaceRecord.title}`,
                description: `Hi ${newSpaceRecord.executive}, you have been invited to manage the space "${newSpaceRecord.title}" (${newSpaceRecord.shortName}). Please accept this invitation to activate the space.`,
                isUnread: true,
                iconType: "mail",
                category: "inbox",
                type: "space-invite",
                spaceId: newSpaceRecord.id,
                spaceTitle: newSpaceRecord.title,
                isAccepted: false,
                createdAt: new Date().toISOString(),
                timestamp: "Just now"
            };

            const storedNotifications = localStorage.getItem("notifications_data");
            let updatedNotifications = [];
            if (storedNotifications) {
                updatedNotifications = JSON.parse(storedNotifications);
            } else {
                updatedNotifications = [...defaultNotifications];
            }
            updatedNotifications.unshift(inviteNotification);
            localStorage.setItem("notifications_data", JSON.stringify(updatedNotifications));

            // Call global window.addSpace in case state needs to be updated
            if (typeof window !== "undefined" && window.addSpace) {
                window.addSpace(newSpaceRecord);
            }

            // Launch native mail client with prefilled mailto link
            const mailtoUrl = `mailto:${newSpaceRecord.email}?subject=${encodeURIComponent(
                "Invitation to Admin Space Management"
            )}&body=${encodeURIComponent(
                `Hello ${newSpaceRecord.executive},\n\nYou have been invited to serve as the Space Admin for the newly proposed space: ${newSpaceRecord.title} (${newSpaceRecord.shortName}).\n\nPlease accept the invitation to activate this space by clicking the link below:\nhttp://localhost:3000/space-management?activate=${newSpaceRecord.id}\n\nBest regards,\nUniversity Admin Portal`
            )}`;

            if (typeof window !== "undefined") {
                window.location.href = mailtoUrl;
            }

            Swal.fire({
                title: "Space Proposed!",
                text: `Proposal for "${newSpaceRecord.title}" submitted. Opening email client to invite ${newSpaceRecord.email} & sent to Admin Inbox.`,
                icon: "success",
                timer: 3000,
                showConfirmButton: false
            }).then(() => {
                router.push("/space-management");
            });
        }
    };

    const handleCancel = () => {
        router.push("/space-management");
    };

    return (
        <div className="flex flex-col gap-6 px-4 py-6 sm:p-8 w-full max-w-none">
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
                <h1 className="text-title-1 text-gray-10">{isEditMode ? "Edit Space" : "Establish Institutional Space"}</h1>
                <p className="text-body-1 text-gray-5">
                    {isEditMode ? "Modify the specifications and admin details of this space." : "Define the governance metrics and reach of this space."}
                </p>
            </header>

            {/* Form Section */}
            <Card className="p-8">
                <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                        
                        {/* Left Column: Domain Specifications */}
                        <div className="flex flex-col gap-6">
                            <div className="border-b border-border pb-3">
                                <h2 className="text-card-title-lg font-bold text-gray-10">Domain Specifications</h2>
                                <p className="text-caption-2 text-gray-5 mt-0.5">Define the identity and category of the institutional space.</p>
                            </div>

                            {/* Space Name Field */}
                            <div className="flex flex-col gap-1">
                                <TextField 
                                    label="Space Name" 
                                    required 
                                    placeholder="Enter your space name" 
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                />
                                {hasNameMatch && (
                                    <span className="text-[11px] font-semibold text-accent-red mt-0.5">
                                        Already have this space name
                                    </span>
                                )}
                            </div>

                            {/* Space Short Name Field */}
                            <TextField 
                                label="Space Short Name" 
                                required 
                                placeholder="Enter space short name (e.g. CSE, ROBO)" 
                                value={shortName}
                                onChange={(e) => setShortName(e.target.value)}
                            />

                            {/* Space Category Field */}
                            <div className="flex flex-col gap-2">
                                <label className="text-body-2 text-gray-5 font-semibold">Space Category *</label>
                                <div className="relative">
                                    <select 
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="w-full appearance-none rounded-md border border-border bg-white px-4 py-3 pr-10 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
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

                            {/* Space Mandate (Description) */}
                            <div className="flex flex-col gap-2">
                                <label className="text-body-2 text-gray-5 font-semibold">Space Mandate (Description)</label>
                                <textarea 
                                    className="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none h-32 resize-none focus:ring-2 focus:ring-accent-blue/20" 
                                    placeholder="Briefly define the mandate for this institutional space..."
                                    value={mandate}
                                    onChange={(e) => setMandate(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Right Column: Administration & Branding */}
                        <div className="flex flex-col gap-6">
                            <div className="border-b border-border pb-3">
                                <h2 className="text-card-title-lg font-bold text-gray-10">Administration & Branding</h2>
                                <p className="text-caption-2 text-gray-5 mt-0.5">Assign space administration and emblem assets.</p>
                            </div>

                            {/* Admin Name */}
                            <TextField 
                                label="Admin Name" 
                                required 
                                placeholder="Enter Space Admin Name" 
                                value={adminName}
                                onChange={(e) => setAdminName(e.target.value)}
                            />

                            {/* Admin Email */}
                            <TextField 
                                label="Admin Email" 
                                required 
                                type="email"
                                placeholder="e.g. admin@domain.com" 
                                value={adminEmail}
                                onChange={(e) => setAdminEmail(e.target.value)}
                            />

                            {/* Logo Upload Section with Live Preview */}
                            <div className="border border-border rounded-lg p-5 bg-surface/50 flex flex-col gap-4">
                                <span className="text-body-2 font-bold text-gray-10">Institutional Emblem / Logo</span>
                                
                                <div className="flex flex-col sm:flex-row items-center gap-5">
                                    {/* Preview Circle */}
                                    <div className="size-20 rounded-full overflow-hidden border-2 border-border bg-white flex items-center justify-center shrink-0 shadow-sm">
                                        <img 
                                            src={logoImage || customLogoUrl.trim() || "/images/space-emblem-1.png"} 
                                            alt="Emblem preview" 
                                            className="h-full w-full object-cover"
                                            onError={(e) => { e.target.src = "/images/space-emblem-1.png"; }}
                                        />
                                    </div>

                                    {/* Inputs container */}
                                    <div className="flex-1 w-full flex flex-col gap-3">
                                        {/* Upload Logo Image */}
                                        <div className="flex flex-col gap-1">
                                            <label className="text-[11px] text-gray-5 font-semibold uppercase">Upload Logo Image</label>
                                            <input 
                                                type="file" 
                                                accept="image/*" 
                                                onChange={handleFileChange}
                                                className="w-full rounded-md border border-border bg-white px-3 py-1.5 text-body-3 text-gray-10 focus:outline-none file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:text-body-3 file:font-semibold file:bg-gray-10 file:text-white hover:file:bg-gray-10/90 file:cursor-pointer"
                                            />
                                        </div>
                                        {/* Or Custom Logo URL */}
                                        <div className="flex flex-col gap-1">
                                            <label className="text-[11px] text-gray-5 font-semibold uppercase">Or Custom Logo URL</label>
                                            <input 
                                                className="w-full rounded-md border border-border bg-white px-3 py-2 text-body-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/20" 
                                                placeholder="https://example.com/logo.png"
                                                value={customLogoUrl}
                                                onChange={(e) => setCustomLogoUrl(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex justify-end gap-3 border-t border-border pt-6 mt-4">
                        <button 
                            type="button" 
                            onClick={handleCancel}
                            className="px-5 py-2.5 border border-border rounded-md text-body-2 text-gray-5 hover:bg-neutral-grey transition-colors cursor-pointer"
                        >
                            Cancel
                        </button>
                        <Button type="submit" className="cursor-pointer text-nowrap px-6 py-2.5">
                            <Shield className="size-4" strokeWidth={2} />
                            {isEditMode ? "Save Changes" : "Establish Domain"}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
