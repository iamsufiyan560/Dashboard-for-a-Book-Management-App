"use client";

import { useMemo, useState } from "react";
import { useBooks, useDeleteBook } from "@/hooks/useBooks";
import type { Book } from "@/lib/types";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

type Props = {
  onEdit: (book: Book) => void;
};

export function BooksTable({ onEdit }: Props) {
  const { data, isLoading, isError, isFetching } = useBooks();
  const del = useDeleteBook();
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState<string>("__all__");
  const [status, setStatus] = useState<string>("__all__");
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const items = data ?? [];
    return items.filter((b) => {
      const matchesSearch = search
        ? b.title.toLowerCase().includes(search.toLowerCase()) ||
          b.author.toLowerCase().includes(search.toLowerCase())
        : true;
      const matchesGenre =
        genre && genre !== "__all__" ? b.genre === genre : true;
      const matchesStatus =
        status && status !== "__all__" ? b.status === status : true;
      return matchesSearch && matchesGenre && matchesStatus;
    });
  }, [data, search, genre, status]);

  const columns = useMemo<ColumnDef<Book>[]>(
    () => [
      { accessorKey: "title", header: "Title" },
      { accessorKey: "author", header: "Author" },
      { accessorKey: "genre", header: "Genre" },
      { accessorKey: "publishedYear", header: "Year" },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <Badge
            variant={
              row.original.status === "Available" ? "default" : "secondary"
            }
          >
            {row.original.status}
          </Badge>
        ),
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => (
          <div className="flex justify-end gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => onEdit(row.original)}
            >
              Edit
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => setConfirmId(row.original.id)}
              disabled={del.isPending}
            >
              {del.isPending ? "Deleting..." : "Delete"}
            </Button>
          </div>
        ),
      },
    ],
    [onEdit, del.isPending]
  );

  const [pageSize, setPageSize] = useState<number>(10);
  const [pageIndex, setPageIndex] = useState<number>(0);

  const table = useReactTable({
    data: filtered,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    state: { pagination: { pageIndex, pageSize } },
    onPaginationChange: (updater) => {
      const next =
        typeof updater === "function"
          ? updater({ pageIndex, pageSize })
          : updater;
      if (typeof next.pageIndex === "number") setPageIndex(next.pageIndex);
      if (typeof next.pageSize === "number") setPageSize(next.pageSize);
    },
  });

  const handlePageSizeChange = (newPageSize: string) => {
    const size = Number(newPageSize);
    if (!Number.isFinite(size)) return;

    setPageSize(size);
    setPageIndex(0);
  };

  if (isError) return <div className="text-red-500">Failed to load books.</div>;

  const totalPages = table.getPageCount();
  const currentPage = pageIndex + 1;

  return (
    <div className="space-y-4 w-full">
      <div className="flex flex-col gap-2">
        <div className="max-[400px]:flex-col max-[400px]:items-start flex gap-2 items-center w-full">
          <Input
            placeholder="Search title or author"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 max-w-xl"
          />
          <div className="flex gap-2   ">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="">
                    <Select
                      value={genre}
                      onValueChange={setGenre}
                      disabled={!data || data.length === 0}
                    >
                      <SelectTrigger
                        className={
                          !data?.length ? "cursor-not-allowed opacity-50" : ""
                        }
                      >
                        <SelectValue placeholder="Genre" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="__all__">All Genres</SelectItem>
                        {Array.from(
                          new Set((data ?? []).map((b) => b.genre))
                        ).map((g) => (
                          <SelectItem key={g} value={g}>
                            {g}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </TooltipTrigger>
                {!data || data.length === 0 ? (
                  <TooltipContent>Load data to enable filters</TooltipContent>
                ) : null}
              </Tooltip>
            </TooltipProvider>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="">
                    <Select
                      value={status}
                      onValueChange={setStatus}
                      disabled={!data || data.length === 0}
                    >
                      <SelectTrigger
                        className={
                          !data?.length ? "cursor-not-allowed opacity-50" : ""
                        }
                      >
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="__all__">All Status</SelectItem>
                        {Array.from(
                          new Set((data ?? []).map((b) => b.status))
                        ).map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </TooltipTrigger>
                {!data || data.length === 0 ? (
                  <TooltipContent>Load data to enable filters</TooltipContent>
                ) : null}
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
        {isFetching && (
          <span className="text-sm text-muted-foreground">Refreshing…</span>
        )}
      </div>

      {isLoading ? (
        <div className="rounded-md border ">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Genre</TableHead>
                <TableHead>Year</TableHead>
                <TableHead>Status</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Array.from({ length: 6 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={6}>
                    <Skeleton className="h-6 w-full" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div
          className="  rounded-md border 
          max-h-[750px] overflow-auto
        [&::-webkit-scrollbar]:h-[10px]
        [&::-webkit-scrollbar]:w-[8px] [&::-webkit-scrollbar-track]:bg-muted [&::-webkit-scrollbar-thumb]:bg-input [&::-webkit-scrollbar-thumb]:rounded-[4px]
        "
        >
          <Table>
            <TableHeader className="     ">
              {table.getHeaderGroups().map((hg) => (
                <TableRow key={hg.id}>
                  {hg.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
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
      )}

      <div className="  flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Rows per page</span>
          <Select
            value={String(pageSize)}
            onValueChange={handlePageSizeChange}
            disabled={!filtered?.length}
          >
            <SelectTrigger
              className={`w-[90px] ${
                !filtered?.length ? "cursor-not-allowed opacity-50" : ""
              }`}
              aria-label="Rows per page"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[5, 10, 20, 50].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span className="text-sm text-muted-foreground">
            {filtered?.length ?? 0} total
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages || 1}
          </span>

          <div className="flex items-center gap-2">
            <TooltipProvider>
              {table.getCanPreviousPage() ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => table.previousPage()}
                >
                  Previous
                </Button>
              ) : (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled
                        className="cursor-not-allowed opacity-50"
                      >
                        Previous
                      </Button>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>There is no previous page</TooltipContent>
                </Tooltip>
              )}
            </TooltipProvider>

            <TooltipProvider>
              {table.getCanNextPage() ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => table.nextPage()}
                >
                  Next
                </Button>
              ) : (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled
                        className="cursor-not-allowed opacity-50"
                      >
                        Next
                      </Button>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>There is no next page</TooltipContent>
                </Tooltip>
              )}
            </TooltipProvider>
          </div>
        </div>
      </div>

      <Dialog open={!!confirmId} onOpenChange={(o) => !o && setConfirmId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete book?</DialogTitle>
            <DialogDescription>This action cannot be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmId(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={async () => {
                if (!confirmId) return;
                try {
                  await del.mutateAsync(confirmId);
                  toast.success("Deleted");
                } catch (e) {
                  const err = e as Error;
                  toast.error(err.message || "Delete failed");
                } finally {
                  setConfirmId(null);
                }
              }}
              disabled={del.isPending}
            >
              {del.isPending ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
