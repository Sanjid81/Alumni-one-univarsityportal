"use client";

/**
 * @typedef {import("@/features/layout/types").NavSection} NavSection
 */

/**
 * @typedef {object} SidebarProps
 * @property {NavSection[]} navSections
 * @property {boolean} [isOpen]
 * @property {() => void} [onClose]
 */

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { MoreVertical, X, Eye, Edit2, Trash2 } from "lucide-react";
import Swal from "sweetalert2";
import { NavLink } from "@/components/layout/nav-link";
import { cn } from "@/lib/cn";

function NavSectionList({ section, onLinkClick }) {
    return (<div className="flex flex-col gap-1">
      <p className="text-caption-2 text-gray-5">{section.title}</p>
      <div className="flex flex-col gap-1">
        {section.items.map((item) => (<NavLink key={item.label} item={item} onClick={onLinkClick}/>))}
      </div>
    </div>);
}

/** @param {SidebarProps} props */
export function Sidebar({ navSections, isOpen, onClose }) {
    const [logo, setLogo] = useState("/images/nsu-logo.png");
    const [name, setName] = useState("North South University");
    const [subName, setSubName] = useState("University Admin Portal");

    // Admin Profile State
    const [admin, setAdmin] = useState({
        name: "University Admin",
        role: "Super Administrator",
        avatar: "/images/admin-avatar.png",
        email: "admin@nsu.edu",
        joiningDate: "12 January 2022"
    });
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
    const profileMenuRef = useRef(null);

    useEffect(() => {
        if (typeof window !== "undefined") {
            const savedLogo = localStorage.getItem("nsu_logo");
            const savedName = localStorage.getItem("nsu_name");
            const savedSubName = localStorage.getItem("nsu_subName");
            const savedPrimaryColor = localStorage.getItem("nsu_primaryColor");
            if (savedLogo) setLogo(savedLogo);
            if (savedName) setName(savedName);
            if (savedSubName) setSubName(savedSubName);
            if (savedPrimaryColor) {
                document.documentElement.style.setProperty('--accent-blue', savedPrimaryColor);
            }

            const handleBrandingChange = (e) => {
                if (e.detail.logo !== undefined) setLogo(e.detail.logo || "/images/nsu-logo.png");
                if (e.detail.name !== undefined) setName(e.detail.name || "North South University");
                if (e.detail.subName !== undefined) setSubName(e.detail.subName || "University Admin Portal");
                if (e.detail.primaryColor !== undefined) {
                    document.documentElement.style.setProperty('--accent-blue', e.detail.primaryColor || "#4b5af5");
                }
            };
            window.addEventListener("nsu-branding-change", handleBrandingChange);

            // Load Admin Profile
            const savedAdminName = localStorage.getItem("nsu_admin_name") || "University Admin";
            const savedAdminRole = localStorage.getItem("nsu_admin_role") || "Super Administrator";
            const savedAdminAvatar = localStorage.getItem("nsu_admin_avatar") || "/images/admin-avatar.png";
            const savedAdminEmail = localStorage.getItem("nsu_admin_email") || "admin@nsu.edu";
            const savedAdminJoiningDate = localStorage.getItem("nsu_admin_joiningDate") || "12 January 2022";
            setAdmin({
                name: savedAdminName,
                role: savedAdminRole,
                avatar: savedAdminAvatar,
                email: savedAdminEmail,
                joiningDate: savedAdminJoiningDate
            });

            const handleAdminProfileChange = (e) => {
                setAdmin(e.detail);
            };
            window.addEventListener("nsu-admin-profile-change", handleAdminProfileChange);

            // Close profile menu on outside click
            const handleOutsideClick = (e) => {
                if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
                    setIsProfileMenuOpen(false);
                }
            };
            document.addEventListener("mousedown", handleOutsideClick);

            return () => {
                window.removeEventListener("nsu-branding-change", handleBrandingChange);
                window.removeEventListener("nsu-admin-profile-change", handleAdminProfileChange);
                document.removeEventListener("mousedown", handleOutsideClick);
            };
        }
    }, []);



    const handleViewProfile = () => {
        setIsProfileMenuOpen(false);
        Swal.fire({
            title: "Admin Profile",
            html: `
              <div class="flex flex-col items-center gap-4 text-left p-2">
                <div class="relative size-20 rounded-full overflow-hidden border border-border shadow-inner flex items-center justify-center bg-gray-55/70">
                  <img src="${admin.avatar}" alt="Avatar" class="size-full object-cover rounded-full" />
                </div>
                <div class="w-full space-y-3">
                  <div class="border-b border-border pb-2">
                    <span class="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Full Name</span>
                    <span class="text-base font-bold text-[#10142b] block mt-0.5">${admin.name}</span>
                  </div>
                  <div class="border-b border-border pb-2">
                    <span class="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Role / Designation</span>
                    <span class="text-sm font-semibold text-[#10142b] block mt-0.5">${admin.role}</span>
                  </div>
                  <div class="border-b border-border pb-2">
                    <span class="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Institutional Email</span>
                    <span class="text-sm font-mono text-[#10142b] block mt-0.5">${admin.email}</span>
                  </div>
                  <div class="pb-1">
                    <span class="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Joining Date</span>
                    <span class="text-sm text-gray-600 block mt-0.5">${admin.joiningDate}</span>
                  </div>
                </div>
              </div>
            `,
            showConfirmButton: true,
            confirmButtonText: "Close",
            confirmButtonColor: "#10142b",
        });
    };

    const handleEditProfile = () => {
        setIsProfileMenuOpen(false);
        Swal.fire({
            title: "Edit Admin Profile",
            html: `
              <div class="text-left flex flex-col gap-4">
                <div>
                  <label class="text-xs font-bold text-gray-700 block mb-1">Full Name *</label>
                  <input id="swal-admin-name" type="text" class="w-full border border-gray-300 rounded px-3 py-2 text-sm" value="${admin.name}">
                </div>
                <div>
                  <label class="text-xs font-bold text-gray-700 block mb-1">Role / Designation *</label>
                  <input id="swal-admin-role" type="text" class="w-full border border-gray-300 rounded px-3 py-2 text-sm" value="${admin.role}">
                </div>
                <div>
                  <label class="text-xs font-bold text-gray-700 block mb-1">Email *</label>
                  <input id="swal-admin-email" type="email" class="w-full border border-gray-300 rounded px-3 py-2 text-sm" value="${admin.email}">
                </div>
                <div>
                  <label class="text-xs font-bold text-gray-700 block mb-1 block">Profile Avatar</label>
                  <input id="swal-admin-avatar-file" type="file" accept="image/*" class="w-full text-sm mt-1">
                  <p class="text-[10px] text-gray-400 mt-1">Upload an image file (under 1MB recommended).</p>
                </div>
              </div>
            `,
            showCancelButton: true,
            confirmButtonText: "Save Changes",
            confirmButtonColor: "#10142b",
            cancelButtonText: "Cancel",
            preConfirm: () => {
                const nameInput = document.getElementById("swal-admin-name").value.trim();
                const roleInput = document.getElementById("swal-admin-role").value.trim();
                const emailInput = document.getElementById("swal-admin-email").value.trim();
                const fileInput = document.getElementById("swal-admin-avatar-file");

                if (!nameInput || !roleInput || !emailInput) {
                    Swal.showValidationMessage("Please fill in Name, Role, and Email.");
                    return false;
                }

                return new Promise((resolve) => {
                    const file = fileInput.files[0];
                    if (file) {
                        const reader = new FileReader();
                        reader.onload = (e) => {
                            resolve({ name: nameInput, role: roleInput, email: emailInput, avatar: e.target.result, joiningDate: admin.joiningDate });
                        };
                        reader.readAsDataURL(file);
                    } else {
                        resolve({ name: nameInput, role: roleInput, email: emailInput, avatar: admin.avatar, joiningDate: admin.joiningDate });
                    }
                });
            }
        }).then((result) => {
            if (result.isConfirmed) {
                const updated = result.value;
                setAdmin(updated);
                localStorage.setItem("nsu_admin_name", updated.name);
                localStorage.setItem("nsu_admin_role", updated.role);
                localStorage.setItem("nsu_admin_avatar", updated.avatar);
                localStorage.setItem("nsu_admin_email", updated.email);

                window.dispatchEvent(new CustomEvent("nsu-admin-profile-change", { detail: updated }));

                Swal.fire({
                    title: "Updated!",
                    text: "Your profile has been updated successfully.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    const handleDeleteProfile = () => {
        setIsProfileMenuOpen(false);
        Swal.fire({
            title: "Delete / Reset Profile?",
            text: "Are you sure you want to reset this profile? This will restore the default Super Administrator details.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#717485",
            confirmButtonText: "Yes, reset it",
            cancelButtonText: "Cancel"
        }).then((result) => {
            if (result.isConfirmed) {
                const defaultProfile = {
                    name: "University Admin",
                    role: "Super Administrator",
                    avatar: "/images/admin-avatar.png",
                    email: "admin@nsu.edu",
                    joiningDate: "12 January 2022"
                };
                setAdmin(defaultProfile);
                localStorage.removeItem("nsu_admin_name");
                localStorage.removeItem("nsu_admin_role");
                localStorage.removeItem("nsu_admin_avatar");
                localStorage.removeItem("nsu_admin_email");
                localStorage.removeItem("nsu_admin_joiningDate");

                window.dispatchEvent(new CustomEvent("nsu-admin-profile-change", { detail: defaultProfile }));

                Swal.fire({
                    title: "Profile Reset",
                    text: "Default Super Administrator profile has been restored.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    return (<>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          onClick={onClose} 
          className="fixed inset-0 z-40 bg-black/40 lg:hidden cursor-pointer" 
          aria-hidden="true"
        />
      )}

      <aside className={cn(
        "flex h-full w-[280px] shrink-0 flex-col bg-surface pb-4 pl-4 transition-transform duration-300",
        "fixed inset-y-0 left-0 z-50 lg:static lg:translate-x-0 border-r border-border/40 lg:border-none",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Mobile close (cross) button */}
        <div className="flex justify-end pr-4 pt-4 lg:hidden">
          <button type="button" onClick={onClose} className="text-gray-5 hover:text-gray-10 cursor-pointer" aria-label="Close sidebar">
            <X className="size-6" />
          </button>
        </div>

        <Link href="/" className="flex items-center gap-2 rounded-md py-2 transition-colors hover:opacity-90">
          <div className="relative size-14 shrink-0 overflow-hidden flex items-center justify-center">
            <img src={logo} alt="Branding logo" className="size-full object-contain"/>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-card-title-1 text-gray-10">
              {name}
            </p>
            <p className="text-body-3 text-gray-5">{subName}</p>
          </div>
        </Link>

        <hr className="mb-4 border-border mr-4"/>

        <nav className="flex flex-1 flex-col gap-4 pr-4 overflow-y-auto">
          {navSections.map((section) => (<NavSectionList key={section.title} section={section} onLinkClick={onClose}/>))}
        </nav>

        <div ref={profileMenuRef} className="relative mr-4 mt-auto">
          {isProfileMenuOpen && (
            <div className="absolute bottom-full left-0 right-0 z-50 mb-2 rounded-lg border border-border bg-white p-1 shadow-menu flex flex-col gap-1 text-body-3 animate-fadeIn">
              <button
                type="button"
                onClick={handleViewProfile}
                className="flex w-full items-center gap-2 px-3 py-2 text-gray-7 hover:bg-neutral-grey rounded-md cursor-pointer transition-colors text-left font-semibold text-body-3"
              >
                <Eye className="size-4 text-gray-5" />
                View Profile
              </button>
              <button
                type="button"
                onClick={handleEditProfile}
                className="flex w-full items-center gap-2 px-3 py-2 text-gray-7 hover:bg-neutral-grey rounded-md cursor-pointer transition-colors text-left font-semibold text-body-3"
              >
                <Edit2 className="size-4 text-gray-5" />
                Edit Profile
              </button>
              <button
                type="button"
                onClick={handleDeleteProfile}
                className="flex w-full items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50/50 rounded-md cursor-pointer transition-colors text-left font-bold border-t border-border/60 mt-1 pt-2 text-body-3"
              >
                <Trash2 className="size-4 text-red-500" />
                Reset Profile
              </button>
            </div>
          )}

          <div
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            className="flex items-center gap-3 rounded-md border border-border bg-white p-3 cursor-pointer hover:bg-gray-50/50 transition-colors"
          >
            <div className="relative size-10 shrink-0">
              <img
                src={admin.avatar}
                alt="University Admin profile"
                className="rounded-full object-cover size-full"
              />
              <span
                className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-white bg-accent-green"
                aria-label="Online"
              />
            </div>
            <div className="flex flex-1 flex-col gap-0.5 min-w-0">
              <p className="text-body-2 text-gray-10 truncate font-semibold">
                {admin.name}
              </p>
              <p className="text-body-3 text-gray-5 truncate">
                {admin.role}
              </p>
            </div>
            <button
              type="button"
              className="text-gray-5 hover:text-gray-10 p-1 hover:bg-gray-100 rounded transition-colors"
              aria-label="User menu"
              onClick={(e) => {
                e.stopPropagation();
                setIsProfileMenuOpen(!isProfileMenuOpen);
              }}
            >
              <MoreVertical className="size-icon-md" />
            </button>
          </div>
        </div>
      </aside>
    </>);
}

