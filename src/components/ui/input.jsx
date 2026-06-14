/**
 * @typedef {object} InputProps
 * @property {import('react').ReactNode} icon [optional]
 */

/**
 * @typedef {object} SearchInputProps
 */

import { cn } from "@/lib/cn";
import { Search } from "lucide-react";
export function Input({ className, icon, ...props }) {
    return (<div className="relative flex items-center">
      {icon && (<span className="pointer-events-none absolute left-3 sm:left-4 text-gray-5">
          {icon}
        </span>)}
      <input className={cn("w-full rounded-md border border-border bg-white py-2 text-body-1 text-gray-10 placeholder:text-gray-5 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 sm:py-3 sm:text-menu-2", icon ? "pl-9 pr-3.5 sm:pl-11" : "px-3 sm:px-4", className)} {...props}/>
    </div>);
}
export function SearchInput({ className, ...props }) {
    return (<Input type="search" icon={<Search className="size-4 sm:size-icon-md" strokeWidth={1.5}/>} className={className} {...props}/>);
}
