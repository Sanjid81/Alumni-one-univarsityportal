/**
 * @typedef {object} DataTableColumn
 * @property {string} key
 * @property {string} label
 * @property {(row: T) => import('react').ReactNode} cell
 */

/**
 * @typedef {object} DataTableProps
 * @property {DataTableColumn<T>[]} columns
 * @property {T[]} rows
 * @property {(row: T, index: number) => string} rowKey
 * @property {"md" | "lg"} minWidth [optional]
 * @property {"default" | "surface"} headerVariant [optional]
 * @property {boolean} bordered [optional]
 * @property {string} theadRowClassName [optional]
 * @property {string} className [optional]
 */

import { cn } from "@/lib/cn";
const minWidthClasses = {
    md: "min-w-table-md",
    lg: "min-w-table-lg",
};
const headerCellClasses = {
    default: "px-4 py-3 text-left text-body-3 font-normal text-gray-5 whitespace-nowrap",
    surface: "border-b border-border bg-surface px-4 py-3 text-left text-caption-2 normal-case text-gray-5 whitespace-nowrap",
};
export function DataTable({ columns, rows, rowKey, minWidth = "md", headerVariant = "default", bordered = false, theadRowClassName, className, }) {
    const table = (<table className={cn("w-full border-collapse", minWidthClasses[minWidth], className)}>
      <thead>
        <tr className={theadRowClassName}>
          {columns.map((column) => (<th key={column.key} scope="col" className={headerCellClasses[headerVariant]}>
              {column.label}
            </th>))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (<tr key={rowKey(row, index)} className="border-b border-border last:border-0">
            {columns.map((column) => (<td key={column.key} className="px-4 py-3 text-body-3 text-gray-10 whitespace-nowrap">
                {column.cell(row)}
              </td>))}
          </tr>))}
      </tbody>
    </table>);
    if (bordered) {
        return (<div className="overflow-hidden rounded-md border border-border">
        {table}
      </div>);
    }
    return table;
}
