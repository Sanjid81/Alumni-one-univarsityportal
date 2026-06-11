import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

interface FieldLabelProps {
  htmlFor?: string;
  children: React.ReactNode;
  required?: boolean;
  className?: string;
}

export function FieldLabel({
  htmlFor,
  children,
  required = false,
  className,
}: FieldLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn("text-body-2 text-gray-5", className)}
    >
      {children}
      {required && <span className="text-accent-red"> *</span>}
    </label>
  );
}

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  required?: boolean;
}

export function TextField({
  label,
  required,
  id,
  className,
  ...props
}: TextFieldProps) {
  const fieldId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <FieldLabel htmlFor={fieldId} required={required}>
        {label}
      </FieldLabel>
      <input
        id={fieldId}
        className="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 placeholder:text-gray-5 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
        {...props}
      />
    </div>
  );
}

interface SelectFieldProps {
  label: string;
  value: string;
  required?: boolean;
  id?: string;
  className?: string;
  onChange?: (value: string) => void;
}

export function SelectField({
  label,
  value,
  required,
  id,
  className,
  onChange,
}: SelectFieldProps) {
  const fieldId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <FieldLabel htmlFor={fieldId} required={required}>
        {label}
      </FieldLabel>
      <div className="relative">
        <select
          id={fieldId}
          value={value}
          onChange={(event) => onChange?.(event.target.value)}
          className="w-full appearance-none rounded-md border border-border bg-white px-4 py-3 pr-10 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
        >
          <option value={value}>{value}</option>
        </select>
        <span
          className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-5"
          aria-hidden
        >
          <ChevronDown className="size-icon-md" strokeWidth={1.5} />
        </span>
      </div>
    </div>
  );
}

interface PickerFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  required?: boolean;
  icon: React.ReactNode;
}

export function PickerField({
  label,
  required,
  id,
  icon,
  className,
  ...props
}: PickerFieldProps) {
  const fieldId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <FieldLabel htmlFor={fieldId} required={required}>
        {label}
      </FieldLabel>
      <div className="relative">
        <input
          id={fieldId}
          className="w-full rounded-md border border-border bg-white px-4 py-3 pr-10 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
          {...props}
        />
        <span
          className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-5"
          aria-hidden
        >
          {icon}
        </span>
      </div>
    </div>
  );
}

interface FormSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function FormSection({ title, children, className }: FormSectionProps) {
  return (
    <section
      className={cn(
        "rounded-md border border-border bg-white p-5",
        className,
      )}
    >
      <h2 className="mb-5 text-card-title-1 text-gray-10">{title}</h2>
      {children}
    </section>
  );
}
