import { cn } from "@/lib/cn";
import { Search } from "lucide-react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
}

export function Input({ className, icon, ...props }: InputProps) {
  return (
    <div className="relative flex items-center">
      {icon && (
        <span className="pointer-events-none absolute left-4 text-gray-5">
          {icon}
        </span>
      )}
      <input
        className={cn(
          "w-full rounded-md border border-border bg-white py-3 text-menu-2 text-gray-10 placeholder:text-gray-5 focus:outline-none focus:ring-2 focus:ring-accent-blue/30",
          icon ? "pl-11 pr-3.5" : "px-4",
          className,
        )}
        {...props}
      />
    </div>
  );
}

interface SearchInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {}

export function SearchInput({ className, ...props }: SearchInputProps) {
  return (
    <Input
      type="search"
      icon={<Search className="size-icon-md" strokeWidth={1.5} />}
      className={className}
      {...props}
    />
  );
}
