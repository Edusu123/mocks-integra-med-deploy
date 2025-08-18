"use client";

import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  BanknoteArrowUp,
  CalendarClock,
  CircleX,
  CloudAlert,
  CloudCheck,
  Loader,
  MoreHorizontal,
  Timer,
  User,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatMinutesSeconds } from "@/lib/utils";
import { Import } from "@/types";

export const columns: ColumnDef<Import>[] = [
  {
    accessorKey: "type",
    header: ({ column }) => {
      return (
        <div className="w-28">
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Importação
            <ArrowUpDown />
          </Button>
        </div>
      );
    },
    cell: ({ row }) => (
      <div>
        {row.getValue("type") == "patients" && (
          <div className="capitalize flex flex-row gap-2 items-center w-32 ml-3">
            <User className="h-4 w-4" /> Pacientes
          </div>
        )}
        {row.getValue("type") == "payments" && (
          <div className="capitalize flex flex-row gap-2 items-center w-32 ml-3">
            <BanknoteArrowUp className="h-4 w-4" /> Pagamentos
          </div>
        )}
        {row.getValue("type") == "appointments" && (
          <div className="capitalize flex flex-row gap-2 items-center w-32 ml-3">
            <CalendarClock className="h-4 w-4" /> Agendamentos
          </div>
        )}
      </div>
    ),
  },
  {
    accessorKey: "date",
    header: "Data",
    cell: ({ row }) => (
      <div>{(row.getValue("date") as Date).toLocaleString()}</div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <div>
        {row.getValue("status") == "success" && (
          <div className="capitalize flex flex-row gap-2 items-center w-28">
            <CloudCheck className="text-blue-600 h-4 w-4" /> Importado
          </div>
        )}
        {row.getValue("status") == "processing" && (
          <div className="capitalize flex flex-row gap-2 items-center w-28">
            <Loader className="h-4 w-4 animate-spin" /> Processando
          </div>
        )}
        {row.getValue("status") == "error" && (
          <div className="capitalize flex flex-row gap-2 items-center w-28">
            <CircleX className="h-4 w-4 text-red-600" /> Erro
          </div>
        )}
      </div>
    ),
  },
  {
    accessorKey: "duration",
    header: () => <div className="">Duração</div>,
    cell: ({ row }) => (
      <div className="flex flex-row gap-2">
        <Timer className="h-4 w-4" />
        {formatMinutesSeconds(row.getValue("duration") as number)}
      </div>
    ),
  },
  {
    accessorKey: "successAmount",
    header: () => <div className="text-right">Quantidade importada</div>,
    cell: ({ row }) => (
      <div className="flex flex-row-reverse font-medium">
        {row.getValue("status") == "processing" ? (
          <Loader className="h-4 w-4 animate-spin" />
        ) : (
          <div>
            {row.getValue("successAmount")} /{" "}
            {(row.getValue("errorAmount") as number) +
              (row.getValue("successAmount") as number)}
          </div>
        )}
      </div>
    ),
  },
  {
    accessorKey: "errorAmount",
    header: () => <></>,
    cell: (_) => <></>,
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const payment = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {/* <DropdownMenuLabel>Actions</DropdownMenuLabel> */}
            <DropdownMenuItem
              disabled={payment.errorAmount == 0}
              // onClick={() => navigator.clipboard.writeText(payment.id)}
            >
              <CloudAlert className="w-4 h-4 text-red-600" />
              Erros
            </DropdownMenuItem>
            {/* <DropdownMenuSeparator /> */}
            {/* <DropdownMenuItem>View customer</DropdownMenuItem>
            <DropdownMenuItem>View payment details</DropdownMenuItem> */}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

interface Props {
  data: Import[];
}

export function DataTableDemo({ data }: Props) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div className="w-full">
      {/* <div className="flex items-center py-4">
        <Input
          placeholder="Filtrar histórico..."
          value={(table.getColumn("title")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("title")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-auto">
              Columns <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                );
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div> */}
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        {/* <div className="text-muted-foreground flex-1 text-sm">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div> */}
        {/* <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div> */}
      </div>
    </div>
  );
}
