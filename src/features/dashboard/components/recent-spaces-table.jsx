"use client";

import { useState, useEffect, useMemo } from "react";
import { Search } from "lucide-react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { SpaceCard } from "@/components/ui/space-card";
import { spaces as defaultSpaces } from "@/data/spaces";

export function RecentSpacesTable() {
    const router = useRouter();
    const [spacesList, setSpacesList] = useState([]);
    const [alumniList, setAlumniList] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");

    // Initialize/Sync with localStorage
    useEffect(() => {
        if (typeof window !== "undefined") {
            const storedSpaces = localStorage.getItem("spaces_data");
            if (storedSpaces) {
                const parsed = JSON.parse(storedSpaces);
                const hasScamTitle = parsed.some(s => s.title === "Tips to Keep Your Money Safe from Online Scams");
                if (hasScamTitle) {
                    localStorage.setItem("spaces_data", JSON.stringify(defaultSpaces));
                    setSpacesList(defaultSpaces);
                } else {
                    setSpacesList(parsed);
                }
            } else {
                localStorage.setItem("spaces_data", JSON.stringify(defaultSpaces));
                setSpacesList(defaultSpaces);
            }

            const storedAlumni = localStorage.getItem("alumni_data");
            if (storedAlumni) {
                setAlumniList(JSON.parse(storedAlumni));
            }
        }
    }, []);

    // Filter spaces by search query
    const filteredSpaces = useMemo(() => {
        return spacesList.filter(space => {
            const query = searchQuery.toLowerCase().trim();
            return query === "" || 
                space.title.toLowerCase().includes(query) || 
                (space.shortName && space.shortName.toLowerCase().includes(query)) ||
                space.executive.toLowerCase().includes(query);
        });
    }, [spacesList, searchQuery]);

    // Show 4 recent spaces
    const displayedSpaces = filteredSpaces.slice(0, 4);

    const handleViewSpace = (space) => {
        Swal.fire({
            title: `<span class="text-card-title-lg font-semibold text-gray-10">Space Details</span>`,
            html: `
                <div class="text-left text-body-1 text-gray-7 flex flex-col gap-3.5 pt-4">
                    <div><span class="font-semibold text-gray-5">Space Name:</span> ${space.title}</div>
                    <div><span class="font-semibold text-gray-5">Space Short Name:</span> ${space.shortName || "N/A"}</div>
                    <div><span class="font-semibold text-gray-5">Category:</span> <span class="capitalize">${space.school === "engineering" ? "Department" : space.school === "business" ? "Club" : space.school === "law" ? "Association" : space.school}</span></div>
                    <div><span class="font-semibold text-gray-5">Space Admin Name:</span> ${space.executive || "TBA"}</div>
                    <div><span class="font-semibold text-gray-5">Space Admin Email:</span> ${space.email || "TBA"}</div>
                    <div><span class="font-semibold text-gray-5">Operational Status:</span> <span class="capitalize font-medium text-${(space.status || "active") === "inactive" ? "accent-red" : "accent-green"}">${space.status || "active"}</span></div>
                    ${space.mandate ? `<div><span class="font-semibold text-gray-5">Space Mandate:</span> ${space.mandate}</div>` : ""}
                </div>
            `,
            confirmButtonText: "Close",
            confirmButtonColor: "#4b5af5",
        });
    };

    const handleEditSpace = (space) => {
        router.push(`/space-management/establish-domain?edit=${space.id}`);
    };

    const handleDeleteSpace = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "Do you want to delete this space?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#717485",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                const updated = spacesList.filter(s => s.id !== id);
                setSpacesList(updated);
                localStorage.setItem("spaces_data", JSON.stringify(updated));
                Swal.fire({
                    title: "Deleted!",
                    text: "Space has been deleted.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    const handleAccessPortal = (space) => {
        Swal.fire({
            title: `<span class="text-card-title-lg font-semibold text-gray-10">Access Space Portal</span>`,
            text: `Choose action for "${space.title}":`,
            icon: "question",
            showCancelButton: true,
            showDenyButton: true,
            confirmButtonText: "Edit Space",
            denyButtonText: "View Details",
            cancelButtonText: "Cancel",
            confirmButtonColor: "#4b5af5",
            denyButtonColor: "#101828",
            cancelButtonColor: "#717485",
            customClass: {
                popup: "rounded-lg"
            }
        }).then((result) => {
            if (result.isConfirmed) {
                handleEditSpace(space);
            } else if (result.isDenied) {
                handleViewSpace(space);
            }
        });
    };

    return (
        <div className="flex flex-col gap-6 bg-white rounded-md border border-border p-6 mt-4">
            {/* Header row */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-title-2 font-bold text-gray-10">Recent Spaces</h2>
                    <p className="text-body-2 text-gray-5 mt-1">Latest space administrative details and membership counts</p>
                </div>

                <div className="relative w-full sm:w-[320px]">
                    <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-gray-5" />
                    <input
                        type="text"
                        placeholder="Search spaces..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-md border border-border bg-white py-2.5 pl-10 pr-4 text-body-2 text-gray-10 placeholder:text-gray-5 focus:outline-none"
                    />
                </div>
            </div>

            {/* Grid of Space Cards */}
            {displayedSpaces.length === 0 ? (
                <div className="py-12 text-center text-body-1 text-gray-5 border border-dashed border-border rounded-lg">
                    No spaces found matching your search.
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {displayedSpaces.map((space) => {
                        // Calculate dynamic members from alumni directory
                        const dynamicMembers = alumniList.filter((a) => {
                            const aDept = String(a.department || "").toLowerCase().trim();
                            const sTitle = String(space.title || "").toLowerCase().trim();
                            const sShort = String(space.shortName || "").toLowerCase().trim();
                            return aDept === sTitle || (sShort && aDept === sShort);
                        }).length;

                        return (
                            <SpaceCard 
                                key={space.id} 
                                emblemSrc={space.emblemSrc} 
                                title={space.title} 
                                shortName={space.shortName}
                                school={space.school}
                                email={space.email}
                                members={dynamicMembers} 
                                executive={space.executive} 
                                status={space.status}
                                hasNotification={space.hasNotification}
                                onView={() => handleViewSpace(space)}
                                onEdit={() => handleEditSpace(space)}
                                onDelete={() => handleDeleteSpace(space.id)}
                                onAccess={() => handleAccessPortal(space)}
                            />
                        );
                    })}
                </div>
            )}
        </div>
    );
}
