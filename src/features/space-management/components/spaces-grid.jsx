"use client";
import { useMemo, useState, useEffect } from "react";
import Swal from "sweetalert2";
import { useRouter, useSearchParams } from "next/navigation";
import { FilterableGridShell } from "@/components/ui/filterable-grid-shell";
import { SpaceCard } from "@/components/ui/space-card";
import { isParamValue, useUrlParam } from "@/hooks/use-url-param";

export function SpacesGrid({ tabs, spaces }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const activateId = searchParams.get("activate");
    const [spacesList, setSpacesList] = useState([]);
    const [isInitialized, setIsInitialized] = useState(false);
    const [search, setSearch] = useUrlParam("q", "");

    // Load from localStorage
    useEffect(() => {
        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("spaces_data");
            if (stored) {
                setSpacesList(JSON.parse(stored));
            } else {
                localStorage.setItem("spaces_data", JSON.stringify(spaces));
                setSpacesList(spaces);
            }
            setIsInitialized(true);
        }
    }, [spaces]);

    // Save to localStorage
    useEffect(() => {
        if (isInitialized && typeof window !== "undefined") {
            localStorage.setItem("spaces_data", JSON.stringify(spacesList));
        }
    }, [spacesList, isInitialized]);

    // Intercept and handle email activation link
    useEffect(() => {
        if (!isInitialized || !activateId) return;

        const spaceToActivate = spacesList.find(s => s.id === activateId);
        if (spaceToActivate) {
            if (spaceToActivate.status === "inactive") {
                const updatedList = spacesList.map(s => {
                    if (s.id === activateId) {
                        return { ...s, status: "active" };
                    }
                    return s;
                });
                setSpacesList(updatedList);
                localStorage.setItem("spaces_data", JSON.stringify(updatedList));

                Swal.fire({
                    title: "Space Activated!",
                    text: `Space "${spaceToActivate.title}" has been successfully activated.`,
                    icon: "success",
                    timer: 2000,
                    showConfirmButton: false
                });
            } else {
                Swal.fire({
                    title: "Already Active",
                    text: `Space "${spaceToActivate.title}" is already active.`,
                    icon: "info",
                    timer: 2000,
                    showConfirmButton: false
                });
            }
            // Clear URL param
            router.replace("/space-management");
        }
    }, [activateId, isInitialized, spacesList, router]);

    useEffect(() => {
        if (typeof window !== "undefined") {
            window.addSpace = (newSpace) => {
                setSpacesList((prev) => [newSpace, ...prev]);
            };
            window.getSpacesList = () => spacesList;
        }
        return () => {
            if (typeof window !== "undefined") {
                delete window.addSpace;
                delete window.getSpacesList;
            }
        };
    }, [spacesList]);

    const filteredSpaces = useMemo(() => {
        const query = search.trim().toLowerCase();
        return spacesList.filter((space) => {
            const matchesSearch = query.length === 0 ||
                space.title.toLowerCase().includes(query) ||
                (space.shortName && space.shortName.toLowerCase().includes(query)) ||
                space.executive.toLowerCase().includes(query);
            return matchesSearch;
        });
    }, [search, spacesList]);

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
                    <div><span class="font-semibold text-gray-5">Total Members:</span> ${space.members}</div>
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
                setSpacesList(spacesList.filter(s => s.id !== id));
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

    return (<FilterableGridShell tabs={[]} activeTab="all" onTabChange={() => {}} search={search} onSearchChange={setSearch} searchPlaceholder="Search spaces by title or executive...">
      {filteredSpaces.map((space) => {
          let dynamicMembers = 0;
          if (typeof window !== "undefined") {
              const alumniStored = localStorage.getItem("alumni_data");
              if (alumniStored) {
                  const alumniList = JSON.parse(alumniStored);
                  dynamicMembers = alumniList.filter((a) => {
                      const aDept = String(a.department || "").toLowerCase().trim();
                      const sTitle = String(space.title || "").toLowerCase().trim();
                      const sShort = String(space.shortName || "").toLowerCase().trim();
                      return aDept === sTitle || (sShort && aDept === sShort);
                  }).length;
              }
          }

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
    </FilterableGridShell>);
}
