import { cn } from "@/lib/cn";

export interface DataTableColumn<T> {
  key: string;
  label: string;
  cell: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T, index: number) => string;
  minWidth?: "md" | "lg";
  headerVariant?: "default" | "surface";
  bordered?: boolean;
  theadRowClassName?: string;
  className?: string;
}

const minWidthClasses = {
  md: "min-w-table-md",
  lg: "min-w-table-lg",
} as const;

const headerCellClasses = {
  default: "px-4 py-3 text-left text-body-3 font-normal text-gray-5",
  surface:
    "border-b border-border bg-surface px-4 py-3 text-left text-caption-2 normal-case text-gray-5",
} as const;

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  minWidth = "md",
  headerVariant = "default",
  bordered = false,
  theadRowClassName,
  className,
}: DataTableProps<T>) {
  const table = (
    <table
      className={cn(
        "w-full border-collapse",
        minWidthClasses[minWidth],
        className,
      )}
    >
      <thead>
        <tr className={theadRowClassName}>
          {columns.map((column) => (
            <th
              key={column.key}
              scope="col"
              className={headerCellClasses[headerVariant]}
            >
              {column.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr
            key={rowKey(row, index)}
            className="border-b border-border last:border-0"
          >
            {columns.map((column) => (
              <td key={column.key} className="px-4 py-3 text-body-3 text-gray-10">
                {column.cell(row)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );

  if (bordered) {
    return (
      <div className="overflow-hidden rounded-md border border-border">
        {table}
      </div>
    );
  }

  return table;
}
