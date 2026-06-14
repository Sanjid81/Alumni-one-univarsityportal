"use client";

import { useState, useEffect, useRef } from "react";
import Swal from "sweetalert2";
import { MoreHorizontal, X, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { SplitButton, Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { SearchInput } from "@/components/ui/input";
import { TextField } from "@/components/ui/form-field";
import { alumniStatusLabels } from "@/features/dashboard/types";

function StatusCell({ status }) {
    if (status === "pending" || status === "active") {
        return (<Badge variant={status}>
        {alumniStatusLabels[status]}
      </Badge>);
    }
    return <Badge variant="pending">Rejected</Badge>;
}

function RowActionDropdown({ row, onDelete, onToggleStatus, onEdit }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;
        const handleOutsideClick = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, [isOpen]);

    return (
        <div ref={dropdownRef} className="relative">
            <button 
                type="button" 
                onClick={() => setIsOpen(!isOpen)} 
                className="text-gray-5 hover:text-gray-10 cursor-pointer" 
                aria-label={`Actions for ${row.name}`}
            >
                <MoreHorizontal className="size-icon-md"/>
            </button>
            {isOpen && (
                <div className="absolute right-0 top-full z-20 mt-1 min-w-[140px] rounded-md border border-border bg-white p-1 shadow-menu text-body-3 text-gray-7">
                    <button 
                        type="button" 
                        onClick={() => { onEdit(); setIsOpen(false); }}
                        className="flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-neutral-grey rounded-sm text-gray-7 hover:text-gray-10 w-full"
                    >
                        Edit Info
                    </button>
                    <button 
                        type="button" 
                        onClick={() => { onToggleStatus(); setIsOpen(false); }}
                        className="flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-neutral-grey rounded-sm text-gray-7 hover:text-gray-10 w-full"
                    >
                        Mark {row.status === "active" ? "Pending" : "Active"}
                    </button>
                    <div className="h-px bg-border my-1" />
                    <button 
                        type="button" 
                        onClick={() => { onDelete(); setIsOpen(false); }}
                        className="flex w-full items-center gap-2 px-3 py-2 text-left text-accent-red hover:bg-accent-red/5 rounded-sm w-full"
                    >
                        Delete
                    </button>
                </div>
            )}
        </div>
    );
}

export function RecentAlumniTable({ alumni }) {
    const [alumniList, setAlumniList] = useState(alumni);
    const [searchQuery, setSearchQuery] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAlumni, setEditingAlumni] = useState(null);
    const [newAlumni, setNewAlumni] = useState({
        name: "",
        phone: "",
        email: "",
        department: "Engineering & Technology",
        graduationYear: "",
        batch: "",
        status: "pending"
    });

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const handleDeleteAlumni = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "Do you want to delete this alumni record?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#717485",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                setAlumniList(alumniList.filter(a => a.id !== id));
                Swal.fire({
                    title: "Deleted!",
                    text: "Alumni record has been deleted.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    const handleToggleStatus = (id) => {
        setAlumniList(alumniList.map(a => 
            a.id === id 
                ? { ...a, status: a.status === "active" ? "pending" : "active" } 
                : a
        ));
        
        const item = alumniList.find(a => a.id === id);
        const newStatusText = item && item.status === "active" ? "Pending" : "Active";
        
        Swal.fire({
            title: "Status Updated!",
            text: `Alumni status set to ${newStatusText}.`,
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        });
    };

    const handleAddAlumniSubmit = (e) => {
        e.preventDefault();
        
        const newId = String(
            alumniList.length > 0
                ? Math.max(...alumniList.map(a => parseInt(a.id, 10) || 0)) + 1
                : 45459
        );
        
        const finalBatch = newAlumni.batch || (newAlumni.graduationYear 
            ? `Batch ${parseInt(newAlumni.graduationYear) - 1975}`
            : "Batch 48");

        const alumniRecord = {
            id: newId,
            name: newAlumni.name,
            phone: newAlumni.phone,
            email: newAlumni.email,
            department: newAlumni.department,
            graduationYear: newAlumni.graduationYear || "2023",
            batch: finalBatch,
            status: "pending",
        };

        setAlumniList([alumniRecord, ...alumniList]);
        setIsModalOpen(false);
        setNewAlumni({
            name: "",
            phone: "",
            email: "",
            department: "Engineering & Technology",
            graduationYear: "",
            batch: "",
            status: "pending"
        });

        Swal.fire({
            title: "Added!",
            text: "New alumni added successfully.",
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        });
    };

    const handleEditAlumniSubmit = (e) => {
        e.preventDefault();
        
        const finalBatch = editingAlumni.batch || (editingAlumni.graduationYear 
            ? `Batch ${parseInt(editingAlumni.graduationYear) - 1975}`
            : "Batch 48");

        setAlumniList(alumniList.map(a => 
            a.id === editingAlumni.id 
                ? { ...editingAlumni, batch: finalBatch } 
                : a
        ));
        setEditingAlumni(null);

        Swal.fire({
            title: "Updated!",
            text: "Alumni details updated successfully.",
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        });
    };

    const filteredAlumni = alumniList.filter((item) => {
        const query = searchQuery.toLowerCase();
        return (
            item.name.toLowerCase().includes(query) ||
            item.email.toLowerCase().includes(query) ||
            item.id.toLowerCase().includes(query) ||
            item.department.toLowerCase().includes(query) ||
            item.batch.toLowerCase().includes(query)
        );
    });

    const columns = [
        { key: "id", label: "ID", cell: (row) => row.id },
        { key: "name", label: "Name", cell: (row) => row.name },
        { key: "phone", label: "Phone Number", cell: (row) => row.phone },
        { key: "email", label: "Email", cell: (row) => row.email },
        { key: "department", label: "Department", cell: (row) => row.department },
        {
            key: "graduationYear",
            label: "Graduation Year",
            cell: (row) => row.graduationYear,
        },
        { key: "batch", label: "Batch", cell: (row) => row.batch },
        {
            key: "status",
            label: "Status",
            cell: (row) => <StatusCell status={row.status}/>,
        },
        {
            key: "action",
            label: "Action",
            cell: (row) => (
                <RowActionDropdown 
                    row={row} 
                    onDelete={() => handleDeleteAlumni(row.id)}
                    onToggleStatus={() => handleToggleStatus(row.id)}
                    onEdit={() => setEditingAlumni(row)}
                />
            ),
        },
    ];

    return (<>
      <Card className="overflow-hidden p-0">
        <div className="flex flex-col gap-4 p-6 xl:flex-row xl:items-center lg:justify-between">
          <CardHeader title="Recent Alumni" titleHref="/alumni-directory" description="Latest alumni activity across departments" className="flex-1"/>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <SearchInput 
              placeholder="Search alumni" 
              className="w-full sm:w-[400px]" 
              aria-label="Search alumni"
              value={searchQuery}
              onChange={handleSearchChange}
            />
            <SplitButton 
              label="Add Alumni"
              onPrimaryClick={() => setIsModalOpen(true)}
            />
          </div>
        </div>
  
        <div className="overflow-x-auto px-6 pb-6">
          <DataTable columns={columns} rows={filteredAlumni} rowKey={(row) => row.id} minWidth="md" theadRowClassName="border-b border-border"/>
        </div>
      </Card>

      {/* Add Alumni Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-[500px] max-h-[calc(100vh-2rem)] overflow-y-auto bg-white rounded-md p-6 shadow-lg border border-border animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
              <h3 className="text-card-title-1 text-gray-10">Add New Alumni</h3>
              <button 
                type="button" 
                onClick={() => setIsModalOpen(false)} 
                className="text-gray-5 hover:text-gray-10 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleAddAlumniSubmit} className="flex flex-col gap-4">
              <TextField 
                label="Full Name" 
                required 
                placeholder="alumni name" 
                value={newAlumni.name}
                onChange={(e) => setNewAlumni({ ...newAlumni, name: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-4">
                <TextField 
                  label="Phone Number" 
                  required 
                  placeholder="number +88" 
                  value={newAlumni.phone}
                  onChange={(e) => setNewAlumni({ ...newAlumni, phone: e.target.value })}
                />
                <TextField 
                  label="Email Address" 
                  required 
                  type="email"
                  placeholder="alumni email" 
                  value={newAlumni.email}
                  onChange={(e) => setNewAlumni({ ...newAlumni, email: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-body-2 text-gray-5">Department</label>
                  <div className="relative">
                    <select 
                      value={newAlumni.department}
                      onChange={(e) => setNewAlumni({ ...newAlumni, department: e.target.value })}
                      className="w-full appearance-none rounded-md border border-border bg-white px-4 py-3 pr-10 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                    >
                      <option value="Engineering & Technology">Engineering & Technology</option>
                      <option value="Arts, Humanities & Social Sciences">Arts, Humanities & Social Sciences</option>
                      <option value="Business & Economics">Business & Economics</option>
                      <option value="Science">Science</option>
                      <option value="Health & Life Sciences">Health & Life Sciences</option>
                      <option value="Law & Education">Law & Education</option>
                    </select>
                    <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-5" aria-hidden>
                      <svg className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                    </span>
                  </div>
                </div>
                <TextField 
                  label="Graduation Year" 
                  placeholder="Ex: 2020" 
                  value={newAlumni.graduationYear}
                  onChange={(e) => setNewAlumni({ ...newAlumni, graduationYear: e.target.value })}
                />
              </div>
              <div className="max-w-xs">
                <TextField 
                  label="Batch (Optional)" 
                  placeholder="Ex: Batch 45" 
                  value={newAlumni.batch}
                  onChange={(e) => setNewAlumni({ ...newAlumni, batch: e.target.value })}
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-border pt-4 mt-2">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-border rounded-md text-body-2 text-gray-5 hover:bg-neutral-grey cursor-pointer"
                >
                  Cancel
                </button>
                <Button type="submit" className="cursor-pointer text-nowrap"  >
                  <Plus className="size-4" strokeWidth={2}/>
                  Add Alumni
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Alumni Modal */}
      {editingAlumni && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-[500px] max-h-[calc(100vh-2rem)] overflow-y-auto bg-white rounded-md p-6 shadow-lg border border-border animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
              <h3 className="text-card-title-1 text-gray-10">Edit Alumni Information</h3>
              <button 
                type="button" 
                onClick={() => setEditingAlumni(null)} 
                className="text-gray-5 hover:text-gray-10 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleEditAlumniSubmit} className="flex flex-col gap-4">
              <TextField 
                label="Full Name" 
                required 
                placeholder="alumni name" 
                value={editingAlumni.name}
                onChange={(e) => setEditingAlumni({ ...editingAlumni, name: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-4">
                <TextField 
                  label="Phone Number" 
                  required 
                  placeholder="number +88" 
                  value={editingAlumni.phone}
                  onChange={(e) => setEditingAlumni({ ...editingAlumni, phone: e.target.value })}
                />
                <TextField 
                  label="Email Address" 
                  required 
                  type="email"
                  placeholder="alumni email" 
                  value={editingAlumni.email}
                  onChange={(e) => setEditingAlumni({ ...editingAlumni, email: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-body-2 text-gray-5">Department</label>
                  <div className="relative">
                    <select 
                      value={editingAlumni.department}
                      onChange={(e) => setEditingAlumni({ ...editingAlumni, department: e.target.value })}
                      className="w-full appearance-none rounded-md border border-border bg-white px-4 py-3 pr-10 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                    >
                      <option value="Engineering & Technology">Engineering & Technology</option>
                      <option value="Arts, Humanities & Social Sciences">Arts, Humanities & Social Sciences</option>
                      <option value="Business & Economics">Business & Economics</option>
                      <option value="Science">Science</option>
                      <option value="Health & Life Sciences">Health & Life Sciences</option>
                      <option value="Law & Education">Law & Education</option>
                    </select>
                    <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-5" aria-hidden>
                      <svg className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                    </span>
                  </div>
                </div>
                <TextField 
                  label="Graduation Year" 
                  placeholder="Ex: 2020" 
                  value={editingAlumni.graduationYear}
                  onChange={(e) => setEditingAlumni({ ...editingAlumni, graduationYear: e.target.value })}
                />
              </div>
              <div className="max-w-xs">
                <TextField 
                  label="Batch (Optional)" 
                  placeholder="Ex: Batch 45" 
                  value={editingAlumni.batch}
                  onChange={(e) => setEditingAlumni({ ...editingAlumni, batch: e.target.value })}
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-border pt-4 mt-2">
                <button 
                  type="button" 
                  onClick={() => setEditingAlumni(null)}
                  className="px-4 py-2 border border-border rounded-md text-body-2 text-gray-5 hover:bg-neutral-grey cursor-pointer"
                >
                  Cancel
                </button>
                <Button type="submit">
                  Save Changes
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>);
}
