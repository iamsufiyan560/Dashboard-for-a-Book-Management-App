"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getApiUrl } from "@/lib/api";
import type { Book, CreateBookInput, UpdateBookInput } from "@/lib/types";

const BOOKS_KEY = ["books"] as const;

async function fetchBooks(): Promise<Book[]> {
  const res = await fetch(getApiUrl("/books"), { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch books");
  const items: Book[] = await res.json();

  return [...items].reverse();
}

export function useBooks() {
  return useQuery({
    queryKey: BOOKS_KEY,
    queryFn: fetchBooks,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    staleTime: 30_000,
  });
}

async function createBookApi(input: CreateBookInput): Promise<Book> {
  const res = await fetch(getApiUrl("/books"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Failed to create book");
  return res.json();
}

async function updateBookApi(input: UpdateBookInput): Promise<Book> {
  const { id, ...rest } = input;
  const res = await fetch(getApiUrl(`/books/${id}`), {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(rest),
  });
  if (!res.ok) throw new Error("Failed to update book");
  return res.json();
}

async function deleteBookApi(id: string): Promise<void> {
  const res = await fetch(getApiUrl(`/books/${id}`), { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete book");
}

export function useCreateBook() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createBookApi,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: BOOKS_KEY });
    },
  });
}

export function useUpdateBook() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: updateBookApi,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: BOOKS_KEY });
    },
  });
}

export function useDeleteBook() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteBookApi,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: BOOKS_KEY });
    },
  });
}
