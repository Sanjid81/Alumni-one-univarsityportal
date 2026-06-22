"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { ArrowLeft, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/form-field";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";
import { alumniApplicants } from "@/data/alumni";

export function AddAlumniForm() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        department: "Engineering & Technology",
        graduationYear: "",
        batch: "",
        status: "pending"
    });

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const { name, phone, email, department, graduationYear, batch, status } = formData;

        if (!name.trim() || !phone.trim() || !email.trim()) {
            Swal.fire({
                title: "Error!",
                text: "Please fill in all required fields (Name, Phone, and Email).",
                icon: "error",
                confirmButtonColor: "#4b5af5"
            });
            return;
        }

        const newId = "AL" + Math.floor(1000 + Math.random() * 9000);
        const finalBatch = batch.trim() || (graduationYear.trim() 
            ? `${parseInt(graduationYear.trim()) - 1975} (${graduationYear.trim()})`
            : "48 (2019 - 2023)");

        const newAlumni = {
            id: newId,
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            department,
            graduationYear: graduationYear.trim() || "2023",
            batch: finalBatch,
            status
        };

        // Add to cached in-memory array database
        alumniApplicants.unshift(newAlumni);

        Swal.fire({
            title: "Added!",
            text: "New alumni record has been added successfully.",
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        });

        router.push("/alumni-directory");
    };

    const handleCancel = () => {
        router.push("/alumni-directory");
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
                        Back to Directory
                    </button>
                </div>
                <h1 className="text-title-1 text-gray-10">Add New Alumni</h1>
                <p className="text-body-1 text-gray-5">
                    Create a new alumni profile and register their academic and contact details.
                </p>
            </header>

            {/* Form Section */}
            <Card className="p-6">
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="border-b border-border pb-2">
                        <h2 className="text-card-title-lg font-semibold text-gray-10">Alumni Details</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Name Field */}
                        <div className="md:col-span-2">
                            <TextField 
                                label="Full Name *" 
                                required 
                                placeholder="Enter full name" 
                                value={formData.name}
                                onChange={(e) => handleChange("name", e.target.value)}
                            />
                        </div>

                        {/* Phone Field */}
                        <TextField 
                            label="Phone Number *" 
                            required 
                            placeholder="Enter phone number" 
                            value={formData.phone}
                            onChange={(e) => handleChange("phone", e.target.value)}
                        />

                        {/* Email Field */}
                        <TextField 
                            label="Email Address *" 
                            required 
                            type="email"
                            placeholder="Enter email address" 
                            value={formData.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                        />

                        {/* Department Field */}
                        <div className="flex flex-col gap-2">
                            <label className="text-body-2 text-gray-5">Department</label>
                            <div className="relative">
                                <select 
                                    value={formData.department}
                                    onChange={(e) => handleChange("department", e.target.value)}
                                    className="w-full appearance-none rounded-md border border-border bg-white px-4 py-3 pr-10 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                                >
                                    <option value="Engineering & Technology">Engineering & Technology</option>
                                    <option value="Arts, Humanities & Social Sciences">Arts, Humanities & Social Sciences</option>
                                    <option value="Business & Economics">Business & Economics</option>
                                    <option value="Science">Science</option>
                                    <option value="Health & Medicine">Health & Medicine</option>
                                    <option value="Law & Political Science">Law & Political Science</option>
                                    <option value="Education & Pedagogy">Education & Pedagogy</option>
                                    <option value="Psychology & Cognitive Sciences">Psychology & Cognitive Sciences</option>
                                </select>
                                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-5" aria-hidden>
                                    <svg className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                    </svg>
                                </span>
                            </div>
                        </div>

                        {/* Status Field */}
                        <div className="flex flex-col gap-2">
                            <label className="text-body-2 text-gray-5">Application Status</label>
                            <div className="relative">
                                <select 
                                    value={formData.status}
                                    onChange={(e) => handleChange("status", e.target.value)}
                                    className="w-full appearance-none rounded-md border border-border bg-white px-4 py-3 pr-10 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                                >
                                    <option value="pending">Pending</option>
                                    <option value="active">Active</option>
                                    <option value="rejected">Rejected</option>
                                </select>
                                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-5" aria-hidden>
                                    <svg className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                    </svg>
                                </span>
                            </div>
                        </div>

                        {/* Graduation Year Field */}
                        <TextField 
                            label="Graduation Year" 
                            placeholder="Ex: 2020" 
                            value={formData.graduationYear}
                            onChange={(e) => handleChange("graduationYear", e.target.value)}
                        />

                        {/* Batch Field */}
                        <TextField 
                            label="Batch / Year Cohort" 
                            placeholder="Ex: Batch 45 (or leave empty to auto-calculate)" 
                            value={formData.batch}
                            onChange={(e) => handleChange("batch", e.target.value)}
                        />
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
                            <Plus className="size-4" strokeWidth={2} />
                            Add Alumni
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
