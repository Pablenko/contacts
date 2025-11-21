import { useEffect, useState } from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table"
import { ArrowUpDown } from "lucide-react"
import { Button } from "~/components/ui/button"
import { Input } from "~/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table"
import { Contact } from "./api"
import {BACKEND_CONTACTS_ADDRESS} from "./config"


async function fetchData(pageIndex: number, pageSize: number): Promise<[Contact[], number]> {
  const paginagedAddress = `${BACKEND_CONTACTS_ADDRESS}?page=${pageIndex + 1}&size=${pageSize}`;
  const response = await fetch(paginagedAddress, {
    method: 'GET',
  });
  if (!response.ok) {
    console.error("Failed to fetch contacts. Status:", response.status);
    return [[], 0];
  }
  const contactsJson = await response.json();
  const contactlist = contactsJson.items as Contact[];
  return [contactlist, contactsJson.pages as number];
}

export const columns: ColumnDef<Contact>[] = [
  {
    accessorKey: "email",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Email
          <ArrowUpDown />
        </Button>
      )
    },
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>,
  },
  {
    accessorKey: "name",
    header: () => <div className="text-left">Name</div>,
    cell: ({ row }) => <div>{row.getValue("name")}</div>,
  },
]

export function ContactList() {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(
    []
  )
  const [columnVisibility, setColumnVisibility] =
    useState<VisibilityState>({})
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const [data, setData] = useState<Contact[]>([]);
  const [mounted, setMounted] = useState(false);
  const [pagesSize, setPagesSize] = useState(2);

  useEffect(() => {
    if(!mounted) {
      fetchData(pagination.pageIndex, pagination.pageSize)
        .then(([contacts, pages]) => {
          setData(contacts);
          setPagesSize(pages);
        });
      setMounted(true);
      }
    }, []);

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
    },
  })
  return (
    <div className="w-full">
      <div className="flex items-center py-4">
        <Input
          placeholder="Filter emails..."
          value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("email")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
      </div>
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
                  )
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
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const newIndex = Math.max(0, pagination.pageIndex - 1);
              fetchData(newIndex, pagination.pageSize).then(([contacts, pageSize]) => { setData(contacts); setPagesSize(pageSize); });
              setPagination({ pageSize: pagination.pageSize, pageIndex: newIndex});
            }}
            disabled={pagination.pageIndex === 0}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const newIndex = pagination.pageIndex + 1;
              fetchData(newIndex, pagination.pageSize).then(([contacts, pageSize]) => { setData(contacts); setPagesSize(pageSize); });
              setPagination({ pageSize: pagination.pageSize, pageIndex: newIndex});
            }}
             disabled={pagination.pageIndex === pagesSize}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ContactList;
