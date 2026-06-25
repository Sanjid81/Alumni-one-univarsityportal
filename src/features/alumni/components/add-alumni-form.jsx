"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { ArrowLeft, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/form-field";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";
import { alumniApplicants } from "@/data/alumni";

function SearchableSelect({ label, value, onChange, options, placeholder, required }) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState(value || "");
    const containerRef = useRef(null);

    useEffect(() => {
        setSearch(value || "");
    }, [value]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const filteredOptions = options.filter(opt =>
        opt.label.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div ref={containerRef} className="relative flex flex-col gap-2 w-full">
            <label className="text-body-2 text-gray-5">{label} {required && "*"}</label>
            <div className="relative">
                <input
                    type="text"
                    placeholder={placeholder}
                    value={search}
                    onChange={(e) => {
                        const val = e.target.value;
                        setSearch(val);
                        onChange(val);
                        setIsOpen(true);
                    }}
                    onFocus={() => {
                        setIsOpen(true);
                    }}
                    className="w-full rounded-md border border-border bg-white px-4 py-3 pr-10 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                    required={required}
                />
                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-5">
                    <svg className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                </span>
            </div>

            {isOpen && (
                <div className="absolute top-full left-0 z-50 mt-1 w-full max-h-60 overflow-y-auto rounded-md border border-border bg-white p-1 shadow-lg">
                    {filteredOptions.length > 0 ? (
                        filteredOptions.map((opt) => (
                            <button
                                key={opt.value}
                                type="button"
                                onClick={() => {
                                    onChange(opt.value);
                                    setSearch(opt.label);
                                    setIsOpen(false);
                                }}
                                className="w-full text-left rounded px-3 py-2 text-body-2 hover:bg-primary-blue/10 hover:text-primary-blue transition-colors cursor-pointer"
                            >
                                {opt.label}
                            </button>
                        ))
                    ) : (
                        <div className="px-3 py-2 text-body-3 text-gray-5 italic">
                            No options found
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export function AddAlumniForm() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        id: "",
        name: "",
        phone: "",
        email: "",
        department: "",
        batch: ""
    });
    const [existingAlumni, setExistingAlumni] = useState([]);

    useEffect(() => {
        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("alumni_data");
            if (stored) {
                setExistingAlumni(JSON.parse(stored));
            } else {
                setExistingAlumni(alumniApplicants);
            }
        }
    }, []);

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const errors = {
        id: formData.id.trim() && existingAlumni.some(item => String(item.id).toLowerCase() === formData.id.trim().toLowerCase()) 
            ? "Alumni ID already exists" 
            : "",
        email: formData.email.trim() && existingAlumni.some(item => String(item.email).toLowerCase() === formData.email.trim().toLowerCase()) 
            ? "Personal Email already exists" 
            : "",
        phone: formData.phone.trim() && existingAlumni.some(item => String(item.phone).replace(/[\s\-\+]/g, "") === formData.phone.trim().replace(/[\s\-\+]/g, "")) 
            ? "Phone Number already exists" 
            : ""
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const { id, name, phone, email, department, batch } = formData;

        if (!id.trim() || !name.trim() || !phone.trim() || !email.trim() || !department.trim() || !batch.trim()) {
            Swal.fire({
                title: "Error!",
                text: "All fields are required. Please fill in all fields.",
                icon: "error",
                confirmButtonColor: "#4b5af5"
            });
            return;
        }

        if (errors.id || errors.email || errors.phone) {
            Swal.fire({
                title: "Validation Failed!",
                text: "Please fix the duplicate field errors before submitting.",
                icon: "error",
                confirmButtonColor: "#ef4444"
            });
            return;
        }

        const newAlumni = {
            id: id.trim(),
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            department,
            graduationYear: "2023",
            batch: batch,
            status: "pending"
        };

        alumniApplicants.unshift(newAlumni);

        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("alumni_data");
            const list = stored ? JSON.parse(stored) : [...alumniApplicants];
            const updatedList = [newAlumni, ...list.filter(item => item.id !== newAlumni.id)];
            localStorage.setItem("alumni_data", JSON.stringify(updatedList));
        }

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

    const spaceOptions = [
        { value: "Engineering & Technology", label: "Engineering & Technology" },
        { value: "Arts, Humanities & Social Sciences", label: "Arts, Humanities & Social Sciences" },
        { value: "Business & Economics", label: "Business & Economics" },
        { value: "Science", label: "Science" },
        { value: "Health & Medicine", label: "Health & Medicine" },
        { value: "Law & Political Science", label: "Law & Political Science" },
        { value: "Education & Pedagogy", label: "Education & Pedagogy" },
        { value: "Psychology & Cognitive Sciences", label: "Psychology & Cognitive Sciences" },
    ];

    const batchOptions = Array.from({ length: 26 }, (_, i) => {
        const b = `Batch ${35 + i}`;
        return { value: b, label: b };
    });

    return (
        <div className="flex flex-col gap-6 px-4 py-6 sm:p-6 w-full">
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
                        {/* ID Field */}
                        <div className="md:col-span-2 flex flex-col gap-1">
                            <TextField 
                                label="Alumni ID" 
                                required 
                                placeholder="Enter Alumni ID" 
                                value={formData.id}
                                onChange={(e) => handleChange("id", e.target.value)}
                            />
                            {errors.id && (
                                <p className="text-xs text-accent-red mt-0.5 font-medium">{errors.id}</p>
                            )}
                        </div>

                        {/* Name Field */}
                        <div className="md:col-span-2">
                            <TextField 
                                label="Full Name" 
                                required 
                                placeholder="Enter full name" 
                                value={formData.name}
                                onChange={(e) => handleChange("name", e.target.value)}
                            />
                        </div>

                        {/* Phone Field */}
                        <div className="flex flex-col gap-1 w-full">
                            <TextField 
                                label="Phone Number" 
                                required 
                                placeholder="Enter phone number" 
                                value={formData.phone}
                                onChange={(e) => handleChange("phone", e.target.value)}
                            />
                            {errors.phone && (
                                <p className="text-xs text-accent-red mt-0.5 font-medium">{errors.phone}</p>
                            )}
                        </div>

                        {/* Email Field */}
                        <div className="flex flex-col gap-1 w-full">
                            <TextField 
                                label="Personal Email" 
                                required 
                                type="email"
                                placeholder="Enter your personal email" 
                                value={formData.email}
                                onChange={(e) => handleChange("email", e.target.value)}
                            />
                            {errors.email && (
                                <p className="text-xs text-accent-red mt-0.5 font-medium">{errors.email}</p>
                            )}
                        </div>

                        {/* Space Field (Searchable Select) */}
                        <SearchableSelect 
                            label="Space"
                            value={formData.department}
                            onChange={(val) => handleChange("department", val)}
                            options={spaceOptions}
                            placeholder="Select your space"
                            required
                        />

                        {/* Batch Field (Searchable Select) */}
                        <SearchableSelect 
                            label="Batch"
                            value={formData.batch}
                            onChange={(val) => handleChange("batch", val)}
                            options={batchOptions}
                            placeholder="Select Batch"
                            required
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
