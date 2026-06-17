"use client";
import { useState, useEffect, useRef } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";
import { Upload, Plus, Trash2, Edit2 } from "lucide-react";
import Swal from "sweetalert2";

export default function BrandingIdPage() {
  const [logo, setLogo] = useState(null);
  const [primaryColor, setPrimaryColor] = useState("#FF6600");
  const [secondaryColors, setSecondaryColors] = useState([]);
  const fileInputRef = useRef(null);

  // Load configurations from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLogo = localStorage.getItem("nsu_logo");
      const savedPrimary =
        localStorage.getItem("nsu_primaryColor") || "#FF6600";
      const savedSupplementary = localStorage.getItem(
        "nsu_supplementaryColors",
      );

      if (savedLogo) {
        setLogo(savedLogo);
      }
      setPrimaryColor(savedPrimary);
      if (savedSupplementary) {
        try {
          setSecondaryColors(JSON.parse(savedSupplementary));
        } catch (e) {
          setSecondaryColors([]);
        }
      }
    }
  }, []);

  // File Upload Handler
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        // 10MB Max as in mockup
        Swal.fire({
          title: "File Too Large",
          text: "Logo image must be smaller than 10MB.",
          icon: "error",
          confirmButtonColor: "#4b5af5",
        });
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result;
        if (dataUrl) {
          setLogo(dataUrl);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Drag and Drop Handlers
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        Swal.fire({
          title: "File Too Large",
          text: "Logo image must be smaller than 10MB.",
          icon: "error",
          confirmButtonColor: "#4b5af5",
        });
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result;
        if (dataUrl) {
          setLogo(dataUrl);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Add Secondary Color
  const addSecondaryColor = () => {
    setSecondaryColors([...secondaryColors, "#385CFF"]);
  };

  // Update Secondary Color
  const updateSecondaryColor = (index, value) => {
    const list = [...secondaryColors];
    list[index] = value;
    setSecondaryColors(list);
  };

  // Remove Secondary Color
  const removeSecondaryColor = (index) => {
    setSecondaryColors(secondaryColors.filter((_, idx) => idx !== index));
  };

  // Save Changes Handler
  const handleSave = () => {
    if (typeof window !== "undefined") {
      if (logo) {
        localStorage.setItem("nsu_logo", logo);
      } else {
        localStorage.removeItem("nsu_logo");
      }
      localStorage.setItem("nsu_primaryColor", primaryColor);
      localStorage.setItem(
        "nsu_supplementaryColors",
        JSON.stringify(secondaryColors),
      );

      // Broadcast changes to sidebar
      window.dispatchEvent(
        new CustomEvent("nsu-branding-change", {
          detail: {
            logo: logo,
            primaryColor: primaryColor,
          },
        }),
      );

      Swal.fire({
        title: "Identity Saved",
        text: "Institutional identity and branding parameters have been successfully updated.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div className="flex flex-col gap-5 pb-12 bg-surface min-h-screen">
      <div className="px-6 pt-8">
        {/* Wording matched to user's layout mockup */}
        <Breadcrumbs
          items={[
            { label: "Careers Hub", href: "/careers-hub" },
            { label: "Post a Job" },
          ]}
        />
      </div>

      <div className="px-6 flex flex-col gap-6">
        {/* Header view */}
        <div className="flex items-center justify-between border-b border-border/80 pb-4">
          <div className="flex items-center">
            <SidebarToggle />
            <h1 className="text-title-1 text-gray-10 font-bold">Branding & ID</h1>
          </div>
          <button
            type="button"
            onClick={handleSave}
            className="bg-[#10142b] text-white hover:bg-[#10142b]/90 font-semibold px-5 py-2.5 rounded-md cursor-pointer shadow-sm text-body-2"
          >
            Save & Changes
          </button>
        </div>

        <div className="flex flex-col gap-6">
          {/* Logo Section */}
          <Card className="p-6 flex flex-col gap-5 border border-border shadow-sm bg-white rounded-lg">
            {!logo ? (
              <>
                <h2 className="text-card-title-lg font-bold text-gray-10">
                  Upload Institution Logo
                </h2>
                <label
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-accent-blue/30 bg-gray-50/50 px-6 py-10 text-center transition-all hover:bg-gray-50 hover:border-accent-blue"
                >
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/svg+xml"
                    className="sr-only"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                  />
                  <div className="size-12 rounded-full bg-accent-blue/5 flex items-center justify-center mb-4 text-[#385CFF]">
                    <Upload
                      className="size-6 text-[#385CFF]"
                      strokeWidth={1.5}
                    />
                  </div>
                  <p className="text-body-2 font-bold text-gray-10">
                    Drag & drop file here, or Click to select files
                  </p>
                  <p className="mt-1 text-caption-1 text-gray-5">
                    Supported file types: JPG, PNG (Max 10MB)
                  </p>
                </label>
              </>
            ) : (
              <>
                <h2 className="text-card-title-lg font-bold text-gray-10">
                  Institution Logo
                </h2>
                <div className="flex items-center gap-4 p-4 border border-border rounded-lg bg-gray-50/30">
                  <div className="size-16 rounded-full overflow-hidden border border-border bg-white flex items-center justify-center p-1.5 shadow-sm shrink-0">
                    <img
                      src={logo}
                      alt="University Logo"
                      className="size-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-body-1 font-bold text-gray-10">
                      North South University
                    </p>
                    <p className="text-caption-1 text-gray-5">
                      Alumni Administrator
                    </p>
                  </div>
                </div>
                <div className="flex justify-start">
                  <Button
                    variant="primary"
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-[#10142b] text-white hover:bg-[#10142b]/90 font-semibold px-4 py-2 rounded-md flex items-center gap-1.5 cursor-pointer text-body-3"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.25 9.00311V15.75H15.75V9"
                        stroke="currentColor"
                        stroke-width="1.5"
                      />
                      <path
                        d="M12.375 5.625L9 2.25L5.625 5.625"
                        stroke="currentColor"
                        stroke-width="1.5"
                      />
                      <path
                        d="M8.99707 12V2.25"
                        stroke="currentColor"
                        stroke-width="1.5"
                      />
                    </svg>
                    Change Logo
                  </Button>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/svg+xml"
                    className="sr-only"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                  />
                </div>
              </>
            )}
          </Card>

          {/* Color Section */}
          <Card className="p-6 flex flex-col gap-5 border border-border shadow-sm bg-white rounded-lg">
            <div className="border-b border-border/60 pb-3">
              <h2 className="text-card-title-lg font-bold text-gray-10">
                Color
              </h2>
            </div>

            {/* Primary Color Unified Field */}
            <div className="flex flex-col gap-2">
              <label className="text-body-3 font-semibold text-gray-5">
                Choose Primary *
              </label>

              {/* Unified input container enclosing both color dot and text */}
              <div className="flex items-center gap-2 border border-border rounded-md px-3 py-2.5 bg-white w-full max-w-sm focus-within:ring-2 focus-within:ring-accent-blue/30 focus-within:border-accent-blue">
                <div className="relative size-4 rounded-full border border-black/10 overflow-hidden cursor-pointer shrink-0 shadow-sm">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="absolute inset-0 size-full opacity-0 cursor-pointer z-10"
                  />
                  <div
                    className="size-full"
                    style={{ backgroundColor: primaryColor }}
                  />
                </div>
                <input
                  type="text"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  placeholder="#385CFF"
                  className="bg-transparent border-none outline-none text-body-2 font-mono uppercase text-gray-10 p-0 m-0 w-full focus:ring-0"
                />
              </div>
            </div>

            {/* Secondary/Supplementary Colors List */}
            {secondaryColors.map((color, index) => (
              <div key={index} className="flex flex-col gap-2 animate-fadeIn">
                <label className="text-body-3 font-semibold text-gray-5">
                  Choose Secondary Color {index + 1} *
                </label>
                <div className="flex items-center gap-2">
                  {/* Unified input container enclosing both color dot and text */}
                  <div className="flex items-center gap-2 border border-border rounded-md px-3 py-2.5 bg-white w-full max-w-sm focus-within:ring-2 focus-within:ring-accent-blue/30 focus-within:border-accent-blue">
                    <div className="relative size-4 rounded-full border border-black/10 overflow-hidden cursor-pointer shrink-0 shadow-sm">
                      <input
                        type="color"
                        value={color}
                        onChange={(e) =>
                          updateSecondaryColor(index, e.target.value)
                        }
                        className="absolute inset-0 size-full opacity-0 cursor-pointer z-10"
                      />
                      <div
                        className="size-full"
                        style={{ backgroundColor: color }}
                      />
                    </div>
                    <input
                      type="text"
                      value={color}
                      onChange={(e) =>
                        updateSecondaryColor(index, e.target.value)
                      }
                      placeholder="#385CFF"
                      className="bg-transparent border-none outline-none text-body-2 font-mono uppercase text-gray-10 p-0 m-0 w-full focus:ring-0"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeSecondaryColor(index)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                    aria-label={`Remove color ${index + 1}`}
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            ))}

            <div className="flex justify-start pt-2">
              <button
                type="button"
                onClick={addSecondaryColor}
                className="flex items-center gap-1.5 bg-gray-50 border border-border text-gray-7 hover:text-gray-10 hover:bg-gray-100 text-body-3 font-semibold px-4 py-2.5 rounded-md cursor-pointer transition-colors shadow-sm"
              >
                <Plus className="size-3.5" />
                Add secondary color
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
