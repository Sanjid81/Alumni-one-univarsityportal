/**
 * @typedef {object} FilterableGridShellProps
 * @property {readonly TabOption<T>[]} tabs
 * @property {T} activeTab
 * @property {(tab: T) => void} onTabChange
 * @property {string} search
 * @property {(value) => void} onSearchChange
 * @property {string} searchPlaceholder [optional]
 * @property {import('react').ReactNode} children
 * @property {string} contentClassName [optional]
 */

"use client";
import { useState, useEffect, useRef } from "react";
import { Filter } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SearchInput } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";

export function FilterableGridShell({ tabs, activeTab, onTabChange, search, onSearchChange, searchPlaceholder = "Search...", children, contentClassName, }) {
    const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
    const filterDropdownRef = useRef(null);

    useEffect(() => {
        if (!isFilterDropdownOpen) return;
        const handleOutsideClick = (e) => {
            if (filterDropdownRef.current && !filterDropdownRef.current.contains(e.target)) {
                setIsFilterDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, [isFilterDropdownOpen]);

    return (<Card className="overflow-hidden p-0">
      <div className="flex flex-col gap-4 border-b border-border px-4 py-3.5 sm:px-6 sm:py-4 xl:flex-row xl:items-center xl:justify-between">
        <Tabs options={tabs} value={activeTab} onChange={onTabChange} className="w-full xl:w-auto"/>
        <div className="flex items-center gap-3 w-full xl:w-auto">
          <SearchInput placeholder={searchPlaceholder} value={search} onChange={(event) => onSearchChange(event.target.value)} className="w-full xl:w-[400px]"/>
          <div ref={filterDropdownRef} className="relative shrink-0">
            <Button 
              variant="secondary" 
              onClick={() => setIsFilterDropdownOpen(!isFilterDropdownOpen)}
              className="flex items-center gap-2 cursor-pointer border bg-white text-nowrap"
            >
              <Filter className="size-icon-md" strokeWidth={1.5}/>
              Filter
            </Button>
            
            {isFilterDropdownOpen && (
              <div className="absolute right-0 top-full z-20 mt-1 min-w-[200px] rounded-md border border-border bg-white p-1 shadow-menu text-body-3 text-gray-7">
                {tabs.map((tabOption) => (
                  <button 
                    key={tabOption.value}
                    type="button"
                    onClick={() => {
                      onTabChange(tabOption.value);
                      setIsFilterDropdownOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-center px-3 py-2 text-left rounded-sm transition-colors cursor-pointer w-full text-nowrap",
                      activeTab === tabOption.value 
                        ? "bg-accent-blue/10 text-accent-blue font-medium" 
                        : "text-gray-7 hover:bg-neutral-grey hover:text-gray-10"
                    )}
                  >
                    {tabOption.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={contentClassName ??
            "grid grid-cols-1 items-stretch gap-4 px-4 pb-4 pt-4 sm:px-6 sm:grid-cols-2 xl:grid-cols-3"}>
        {children}
      </div>
    </Card>);
}
