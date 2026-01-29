
import * as React from "react";
import {
  useReactTable,
  getCoreRowModel,
  ColumnDef,
  flexRender,
  Row,
  SortingState,
  OnChangeFn,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowUpDown } from "lucide-react";

interface VirtualTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData>[];
  height?: string | number;
  rowHeight?: number;
  onRowClick?: (row: TData) => void;
  isLoading?: boolean;
  sorting?: SortingState;
  onSortingChange?: OnChangeFn<SortingState>;
  columnVisibility?: Record<string, boolean>;
  onColumnVisibilityChange?: OnChangeFn<Record<string, boolean>>;
  className?: string;
}

export function VirtualTable<TData>({
  data,
  columns,
  height = "600px",
  rowHeight = 48,
  onRowClick,
  isLoading,
  sorting,
  onSortingChange,
  columnVisibility,
  onColumnVisibilityChange,
  className,
}: VirtualTableProps<TData>) {
  const tableContainerRef = React.useRef<HTMLDivElement>(null);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    state: {
      sorting,
      columnVisibility,
    },
    onSortingChange: onSortingChange,
    onColumnVisibilityChange: onColumnVisibilityChange,
    manualSorting: true,
  });

  const { rows } = table.getRowModel();

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => tableContainerRef.current,
    estimateSize: () => rowHeight,
    overscan: 10,
  });

  if (isLoading) {
    return (
      <div className="w-full h-[600px] flex items-center justify-center border rounded-md">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div
      className={cn("border rounded-md relative w-full overflow-auto grid-container", className)}
      ref={tableContainerRef}
      style={{ height }}
    >
      <Table className="grid w-full caption-bottom text-sm">
        <TableHeader className="grid sticky top-0 z-10 bg-background shadow-sm">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow
              key={headerGroup.id}
              className="flex w-full"
            >
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead
                    key={header.id}
                    style={{
                      width: header.getSize(),
                      display: "flex",
                      alignItems: "center",
                    }}
                    className={cn(
                      header.column.getCanSort() ? "cursor-pointer select-none" : ""
                    )}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    {{
                      asc: <ArrowUpDown className="ml-2 h-4 w-4 rotate-180" />,
                      desc: <ArrowUpDown className="ml-2 h-4 w-4" />,
                    }[header.column.getIsSorted() as string] ?? (
                      header.column.getCanSort() ? <ArrowUpDown className="ml-2 h-4 w-4 opacity-50" /> : null
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody
          className="grid relative w-full"
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
          }}
        >
          {data.length === 0 ? (
             <TableRow className="absolute w-full flex justify-center p-4">
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
             </TableRow>
          ) : (
            rowVirtualizer.getVirtualItems().map((virtualRow) => {
              const row = rows[virtualRow.index] as Row<TData>;
              return (
                <TableRow
                  key={row.id}
                  data-index={virtualRow.index}
                  ref={(node) => rowVirtualizer.measureElement(node)}
                  className={cn(
                    "absolute flex w-full border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
                    onRowClick ? "cursor-pointer" : ""
                  )}
                  style={{
                    transform: `translateY(${virtualRow.start}px)`,
                    height: `${virtualRow.size}px`,
                  }}
                  onClick={() => onRowClick && onRowClick(row.original)}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      style={{
                        width: cell.column.getSize(),
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}
