"use client";
import { useState, useEffect, useRef, useMemo } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";
import {
  Search,
  ChevronDown,
  Plus,
  MoreHorizontal,
  X,
  Trash2,
  Edit2,
  ToggleLeft,
} from "lucide-react";
import Swal from "sweetalert2";
import { cn } from "@/lib/cn";

export default function RolesPermissionsPage() {
  // -------------------------------------------------------------
  // Initial User Roster (Exactly matching the mockup image)
  // -------------------------------------------------------------
  const [users, setUsers] = useState([
    { id: "EEE4542", name: "Moinul Hasan", email: "alex.perez1990@webmail.co", role: "Alumni", addedDate: "25 April 2023", status: "Active" },
    { id: "ABC1239", name: "Taslima Akter", email: "julia_ross89@mailservice.org", role: "Space Admin", addedDate: "25 April 2023", status: "Active" },
    { id: "ZXY9876", name: "Anika Rahman", email: "tech.guru2023@domain.net", role: "Student", addedDate: "25 April 2023", status: "Active" },
    { id: "LMN5643", name: "Sabbir Hosen", email: "sarah.connor@example.com", role: "System Administrator", addedDate: "25 April 2023", status: "Active" },
    { id: "QRT8520", name: "Fahim Chowdhury", email: "moinulf24@gmail.com", role: "University Admin", addedDate: "25 April 2023", status: "Active" },
    { id: "PLM3098", name: "Nusrat Jahan", email: "chloe.bennett75@inbox.com", role: "Space Admin", addedDate: "25 April 2023", status: "Active" },
    { id: "VBN7412", name: "Riaz Uddin", email: "markus_feldman42@fastmail.net", role: "System Administrator", addedDate: "25 April 2023", status: "Active" },
    { id: "HJK6754", name: "Sadia Islam", email: "nina.lawson@proemail.org", role: "University Admin", addedDate: "25 April 2023", status: "Active" },
    { id: "DSA2387", name: "Arifur Rahman", email: "derek.jameson@webmail.co.uk", role: "Alumni", addedDate: "25 April 2023", status: "Active" },
    { id: "FGH1290", name: "Lamia Chowdhury", email: "emily_zhang2021@mailcity.com", role: "Space Admin", addedDate: "25 April 2023", status: "Active" },
    { id: "TUV5631", name: "Jannat Ara", email: "derek.jameson@webmail.co.uk", role: "System Administrator", addedDate: "25 April 2023", status: "Active" },
    { id: "JKL9087", name: "Kamrul Hasan", email: "emily_zhang2021@mailcity.com", role: "Alumni", addedDate: "25 April 2023", status: "Active" }
  ]);

  // Page state variables
  const [searchQuery, setSearchQuery] = useState("");
  const [sortFilter, setSortFilter] = useState("Recent Added"); // "Recent Added" | "A-Z" | "Role" | "Status"
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(12); // Showing 12 items as in mockup
  const [activeActionMenu, setActiveActionMenu] = useState(null); // format: user ID

  // Create Modal state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserRole, setNewUserRole] = useState("");
  const [newUserStatus, setNewUserStatus] = useState("Active");
  const [newUserPassword, setNewUserPassword] = useState("");

  // Refs
  const sortDropdownRef = useRef(null);
  const actionMenuRef = useRef(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        sortDropdownRef.current &&
        !sortDropdownRef.current.contains(e.target)
      ) {
        setIsSortOpen(false);
      }
      if (actionMenuRef.current && !actionMenuRef.current.contains(e.target)) {
        setActiveActionMenu(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // -------------------------------------------------------------
  // Search / Filter / Sort calculations
  // -------------------------------------------------------------
  const sortedAndFilteredUsers = useMemo(() => {
    // First filter by search
    let list = users.filter((user) => {
      const query = searchQuery.toLowerCase();
      return (
        user.name.toLowerCase().includes(query) ||
        user.role.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.id.toLowerCase().includes(query)
      );
    });

    // Then apply sorting
    if (sortFilter === "A-Z") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortFilter === "Role") {
      list.sort((a, b) => a.role.localeCompare(b.role));
    } else if (sortFilter === "Status") {
      list.sort((a, b) => a.status.localeCompare(b.status));
    } else {
      // "Recent Added" - sort by ID descending or Date
      list.sort((a, b) => b.id.localeCompare(a.id));
    }

    return list;
  }, [users, searchQuery, sortFilter]);

  // Pagination calculations
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedAndFilteredUsers.slice(start, start + pageSize);
  }, [sortedAndFilteredUsers, currentPage, pageSize]);

  const totalPages = Math.max(
    1,
    Math.ceil(sortedAndFilteredUsers.length / pageSize),
  );

  // Reset pagination to page 1 on search change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, sortFilter]);

  // -------------------------------------------------------------
  // Actions & Handlers
  // -------------------------------------------------------------
  const handleDeleteUser = (id, name) => {
    setActiveActionMenu(null);
    Swal.fire({
      title: "Are you sure?",
      text: `Do you want to delete user ${name}? This action cannot be undone.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#717485",
      confirmButtonText: "Yes, delete",
    }).then((result) => {
      if (result.isConfirmed) {
        setUsers((prev) => prev.filter((user) => user.id !== id));
        Swal.fire({
          title: "Deleted!",
          text: `${name} has been removed successfully.`,
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  const handleToggleStatus = (id, name, currentStatus) => {
    setActiveActionMenu(null);
    const nextStatus = currentStatus === "Active" ? "Inactive" : "Active";
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, status: nextStatus } : user,
      ),
    );
    Swal.fire({
      title: "Status Changed",
      text: `${name}'s status has been updated to ${nextStatus}.`,
      icon: "success",
      timer: 1200,
      showConfirmButton: false,
    });
  };

  const handleEditUser = (user) => {
    setActiveActionMenu(null);
    Swal.fire({
      title: "Edit User",
      html: `
        <div class="text-left flex flex-col gap-3">
          <div>
            <label class="text-body-3 font-semibold text-gray-7">Full Name *</label>
            <input id="edit-name" class="w-full mt-1 border border-border rounded px-3.5 py-2.5 text-body-2" value="${user.name}">
          </div>
          <div>
            <label class="text-body-3 font-semibold text-gray-7">Email *</label>
            <input id="edit-email" type="email" class="w-full mt-1 border border-border rounded px-3.5 py-2.5 text-body-2 font-mono" value="${user.email}">
          </div>
          <div>
            <label class="text-body-3 font-semibold text-gray-7">Assign Role *</label>
            <select id="edit-role" class="w-full mt-1 border border-border rounded px-3.5 py-2.5 text-body-2 cursor-pointer">
              <option value="Alumni" ${user.role === "Alumni" ? "selected" : ""}>Alumni</option>
              <option value="Space Admin" ${user.role === "Space Admin" ? "selected" : ""}>Space Admin</option>
              <option value="Student" ${user.role === "Student" ? "selected" : ""}>Student</option>
              <option value="System Administrator" ${user.role === "System Administrator" ? "selected" : ""}>System Administrator</option>
              <option value="University Admin" ${user.role === "University Admin" ? "selected" : ""}>University Admin</option>
              <option value="Event Moderator" ${user.role === "Event Moderator" ? "selected" : ""}>Event Moderator</option>
              <option value="Editor" ${user.role === "Editor" ? "selected" : ""}>Editor</option>
              <option value="Viewer" ${user.role === "Viewer" ? "selected" : ""}>Viewer</option>
            </select>
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: "Save Changes",
      confirmButtonColor: "#10142b",
      preConfirm: () => {
        const name = document.getElementById("edit-name").value;
        const email = document.getElementById("edit-email").value;
        const role = document.getElementById("edit-role").value;
        if (!name.trim() || !email.trim()) {
          Swal.showValidationMessage("Name and Email are required");
          return false;
        }
        if (!email.includes("@")) {
          Swal.showValidationMessage("Invalid email address");
          return false;
        }
        return { name, email, role };
      },
    }).then((result) => {
      if (result.isConfirmed) {
        setUsers((prev) =>
          prev.map((u) => (u.id === user.id ? { ...u, ...result.value } : u)),
        );
        Swal.fire({
          title: "Updated",
          text: "User details updated successfully.",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  const handleAddUserSubmit = (e) => {
    e.preventDefault();

    // Simple client validations
    if (
      !newUserName.trim() ||
      !newUserEmail.trim() ||
      !newUserRole ||
      !newUserPassword.trim()
    ) {
      Swal.fire({
        title: "Validation Error",
        text: "Please fill in all required fields (*) properly.",
        icon: "error",
        confirmButtonColor: "#4b5af5",
      });
      return;
    }

    // Email validation
    if (!newUserEmail.includes("@")) {
      Swal.fire({
        title: "Invalid Email",
        text: "Please enter a valid institutional email address.",
        icon: "error",
        confirmButtonColor: "#4b5af5",
      });
      return;
    }

    // Generate random ID format
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const prefix = chars[Math.floor(Math.random() * 26)] + chars[Math.floor(Math.random() * 26)] + chars[Math.floor(Math.random() * 26)];
    const num = Math.floor(1000 + Math.random() * 9000);
    const newId = `${prefix}${num}`;
    
    const dateOptions = { day: "numeric", month: "long", year: "numeric" };
    const todayStr = new Date().toLocaleDateString("en-GB", dateOptions);

    const newUserObj = {
      id: newId,
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      addedDate: todayStr,
      status: newUserStatus,
    };

    setUsers([newUserObj, ...users]);

    // Reset fields
    setNewUserName("");
    setNewUserEmail("");
    setNewUserRole("");
    setNewUserStatus("Active");
    setNewUserPassword("");
    setIsCreateModalOpen(false);

    Swal.fire({
      title: "User Created",
      text: "New administrative user has been successfully added.",
      icon: "success",
      timer: 1500,
      showConfirmButton: false,
    });
  };

  return (
    <div className="flex flex-col gap-5 pb-12 bg-surface min-h-screen">
      <div className="px-6 pt-8">
        <Breadcrumbs
          items={[
            { label: "Dashboard", href: "/" },
            { label: "Roles & Permissions" },
          ]}
        />
      </div>

      <div className="px-6 flex flex-col gap-6">
        {/* Header row */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-border/80 pb-4">
          <div className="flex items-start">
            <SidebarToggle />
            <div className="flex flex-col gap-1.5">
              <h1 className="text-title-1 text-gray-10 font-bold">
                Roles & Permissions
              </h1>
              <p className="text-body-3 text-gray-5">
                Manage and connect with all graduates of BRAC University
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsCreateModalOpen(true)}
            className="bg-[#10142b] text-white hover:bg-[#10142b]/90 font-semibold px-4.5 py-2.5 rounded-md flex items-center gap-1.5 cursor-pointer shadow-sm text-body-2 w-fit"
          >
            <Plus className="size-4 text-white" />
            Add New User
          </button>
        </div>

        {/* List controls */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:w-[280px] flex items-center">
            <Search className="size-4 text-gray-5 absolute left-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search name, role"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9.5 w-full rounded-md border border-border bg-white pl-9 pr-4 text-body-3 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 shadow-sm"
            />
          </div>

          <div ref={sortDropdownRef} className="relative w-fit">
            <button
              type="button"
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex items-center gap-1.5 rounded-md border border-border bg-white py-1.5 px-3.5 text-body-3 text-gray-7 cursor-pointer hover:bg-gray-50 shadow-sm font-semibold"
            >
              {sortFilter}
              <ChevronDown className="size-3.5 text-gray-5" />
            </button>
            {isSortOpen && (
              <div className="absolute right-0 top-full z-20 mt-1 min-w-[150px] rounded-md border border-border bg-white p-1 shadow-menu text-body-3">
                {["Recent Added", "A-Z", "Role", "Status"].map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => {
                      setSortFilter(filter);
                      setIsSortOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-center px-3 py-1.5 text-left rounded-sm transition-colors cursor-pointer text-body-3",
                      sortFilter === filter
                        ? "bg-accent-blue/10 text-accent-blue font-bold"
                        : "text-gray-7 hover:bg-gray-50",
                    )}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Users Table Card */}
        <Card className="p-4 flex flex-col gap-4 border border-border shadow-sm bg-white rounded-lg">
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left text-body-3 border-collapse whitespace-nowrap">
              <thead>
                <tr className="bg-gray-50/50 border-b border-border text-gray-5 text-[11px] font-bold uppercase tracking-wider">
                  <th className="px-5 py-3 whitespace-nowrap">ID</th>
                  <th className="px-5 py-3 whitespace-nowrap">NAME</th>
                  <th className="px-5 py-3 whitespace-nowrap">EMAIL</th>
                  <th className="px-5 py-3 whitespace-nowrap">ROLE</th>
                  <th className="px-5 py-3 whitespace-nowrap">JOINING DATE</th>
                  <th className="px-5 py-3 whitespace-nowrap">STATUS</th>
                  <th className="px-5 py-3 text-right whitespace-nowrap">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-[13px] text-gray-10">
                {paginatedUsers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-12 text-center text-gray-5 font-semibold whitespace-nowrap"
                    >
                      No administrators match your search query.
                    </td>
                  </tr>
                ) : (
                  paginatedUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="hover:bg-surface/50 transition-colors"
                    >
                      <td className="px-5 py-3.5 font-mono text-gray-5 text-caption-2 whitespace-nowrap">
                        {user.id}
                      </td>
                      <td className="px-5 py-3.5 font-bold text-gray-10 whitespace-nowrap">
                        {user.name}
                      </td>
                      <td className="px-5 py-3.5 text-gray-5 font-mono whitespace-nowrap">
                        {user.email}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 text-gray-10 font-semibold">
                          {user.role}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-gray-5 whitespace-nowrap">
                        {user.addedDate}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 text-xs font-bold px-2 py-0.5 rounded-full w-fit",
                            user.status === "Active"
                              ? "text-emerald-700 bg-emerald-50"
                              : "text-gray-500 bg-gray-100",
                          )}
                        >
                          <span
                            className={cn(
                              "size-1.5 rounded-full",
                              user.status === "Active"
                                ? "bg-emerald-500"
                                : "bg-gray-400",
                            )}
                          />
                          {user.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right relative whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveActionMenu(
                              activeActionMenu === user.id ? null : user.id,
                            )
                          }
                          className="p-1 hover:bg-gray-100 rounded text-gray-5 hover:text-gray-10 cursor-pointer"
                        >
                          <MoreHorizontal className="size-4" />
                        </button>

                        {activeActionMenu === user.id && (
                          <div
                            ref={actionMenuRef}
                            className="absolute right-5 top-full z-20 mt-1 min-w-[155px] rounded-md border border-border bg-white p-1 shadow-menu text-left animate-fadeIn"
                          >
                            <button
                              type="button"
                              onClick={() => handleEditUser(user)}
                              className="flex w-full items-center gap-2 px-2.5 py-1.5 text-gray-7 hover:bg-neutral-grey rounded-sm cursor-pointer text-body-3"
                            >
                              <Edit2 className="size-3.5 text-gray-5" />
                              Edit User
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleToggleStatus(
                                  user.id,
                                  user.name,
                                  user.status,
                                )
                              }
                              className="flex w-full items-center gap-2 px-2.5 py-1.5 text-gray-7 hover:bg-neutral-grey rounded-sm cursor-pointer text-body-3"
                            >
                              <ToggleLeft className="size-3.5 text-gray-5" />
                              {user.status === "Active"
                                ? "Set Inactive"
                                : "Set Active"}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleDeleteUser(user.id, user.name)
                              }
                              className="flex w-full items-center gap-2 px-2.5 py-1.5 text-red-600 hover:bg-red-50/50 rounded-sm cursor-pointer text-body-3 font-semibold border-t border-border mt-1 pt-1"
                            >
                              <Trash2 className="size-3.5 text-red-500" />
                              Delete User
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination component */}
          <div className="pt-2">
            <Pagination
              showing={paginatedUsers.length}
              total={sortedAndFilteredUsers.length}
              entityLabel="Applicants"
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </div>
        </Card>
      </div>

      {/* Create New User Modal (Matched to User Roster Mockup Wording and Fields) */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center z-50 animate-fadeIn p-4">
          <form
            onSubmit={handleAddUserSubmit}
            className="bg-white rounded-xl shadow-xl border border-border max-w-2xl w-full flex flex-col overflow-hidden animate-scaleUp"
          >
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-border/80 flex flex-col gap-1 bg-gray-50/70">
              <h2 className="text-[20px] font-bold text-gray-10 leading-tight">
                Create New User
              </h2>
              <p className="text-xs text-gray-5">
                Assign administrative permissions and organizational reach.
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-6 flex flex-col gap-5 bg-white">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-body-3 font-semibold text-gray-7">
                    Full Name <span className="text-red-500 font-bold ml-0.5">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Moinul Hasan"
                    value={newUserName}
                    onChange={(e) => setNewUserName(e.target.value)}
                    className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-body-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                    required
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-body-3 font-semibold text-gray-7">
                    Institutional Communication(Email) <span className="text-red-500 font-bold ml-0.5">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. yourname@example.com"
                    value={newUserEmail}
                    onChange={(e) => setNewUserEmail(e.target.value)}
                    className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-body-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 font-mono"
                    required
                  />
                </div>

                {/* Assign Role Select Dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-body-3 font-semibold text-gray-7">
                    Assign Role <span className="text-red-500 font-bold ml-0.5">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={newUserRole}
                      onChange={(e) => setNewUserRole(e.target.value)}
                      className="w-full appearance-none rounded-md border border-border bg-white px-3.5 py-2.5 pr-8 text-body-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 cursor-pointer"
                      required
                    >
                      <option value="" disabled>Select Role</option>
                      <option value="Alumni">Alumni</option>
                      <option value="Space Admin">Space Admin</option>
                      <option value="Student">Student</option>
                      <option value="System Administrator">System Administrator</option>
                      <option value="University Admin">University Admin</option>
                      <option value="Event Moderator">Event Moderator</option>
                      <option value="Editor">Editor</option>
                      <option value="Viewer">Viewer</option>
                    </select>
                    <ChevronDown className="size-4 absolute right-3 top-3.5 text-gray-5 pointer-events-none" />
                  </div>
                </div>

                {/* Operational Status Select Dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-body-3 font-semibold text-gray-7">
                    Operational Status <span className="text-red-500 font-bold ml-0.5">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={newUserStatus}
                      onChange={(e) => setNewUserStatus(e.target.value)}
                      className="w-full appearance-none rounded-md border border-border bg-white px-3.5 py-2.5 pr-8 text-body-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 cursor-pointer"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                    <ChevronDown className="size-4 absolute right-3 top-3.5 text-gray-5 pointer-events-none" />
                  </div>
                </div>

                {/* Access Password */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-body-3 font-semibold text-gray-7">
                    Access Password <span className="text-red-500 font-bold ml-0.5">*</span>
                  </label>
                  <input
                    type="password"
                    placeholder="Enter password"
                    value={newUserPassword}
                    onChange={(e) => setNewUserPassword(e.target.value)}
                    className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-body-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-border/80 flex items-center justify-between bg-gray-50/70">
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="border border-border rounded-md px-5 py-2 text-body-2 text-gray-7 bg-white hover:bg-gray-50 cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#10142b] text-white hover:bg-[#10142b]/90 font-semibold px-6 py-2 rounded-md cursor-pointer text-body-2 transition-colors"
              >
                Add User
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
