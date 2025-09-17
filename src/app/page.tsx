"use client";

import { useState } from "react";
import { BooksTable } from "@/components/books/BooksTable";
import { BookForm } from "@/components/books/BookForm";
import { useCreateBook, useUpdateBook } from "@/hooks/useBooks";
import type { Book } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast, Toaster } from "sonner";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Book | null>(null);
  const create = useCreateBook();
  const update = useUpdateBook();

  const handleCreate = async (values: Omit<Book, "id">) => {
    try {
      await create.mutateAsync(values);
      toast.success("Book created");
      setOpen(false);
    } catch (e) {
      const err = e as Error;
      toast.error(err.message || "Create failed");
    }
  };

  const handleUpdate = async (values: Omit<Book, "id">) => {
    if (!editing) return;
    try {
      await update.mutateAsync({ id: editing.id, ...values });
      toast.success("Book updated");
      setOpen(false);
      setEditing(null);
    } catch (e) {
      const err = e as Error;
      toast.error(err.message || "Update failed");
    }
  };

  return (
    <div className="container mx-auto max-w-6xl px-6 pb-6 space-y-6">
      <Toaster />
      <div className="max-[400px]:flex-col max-[400px]:gap-2 max-[400px]:w-full flex justify-between">
        <h1 className="text-2xl font-semibold">Books Dashboard</h1>
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Dialog
            open={open}
            onOpenChange={(o) => {
              setOpen(o);
              if (!o) setEditing(null);
            }}
          >
            <DialogTrigger asChild>
              <Button
                className="cursor-pointer"
                onClick={() => {
                  setEditing(null);
                  setOpen(true);
                }}
              >
                Add Book
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editing ? "Edit Book" : "Add Book"}</DialogTitle>
              </DialogHeader>
              <BookForm
                defaultValues={editing || undefined}
                onSubmit={editing ? handleUpdate : handleCreate}
                submitting={create.isPending || update.isPending}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <BooksTable
          onEdit={(book) => {
            setEditing(book);
            setOpen(true);
          }}
        />
      </div>
    </div>
  );
}
