"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import type { Book, CreateBookInput } from "@/lib/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  genre: z.string().min(1, "Genre is required"),
  publishedYear: z.string().regex(/^\d{4}$/g, "Enter a 4-digit year"),
  status: z.enum(["Available", "Issued"]),
});

export type BookFormValues = z.infer<typeof formSchema>;

type Props = {
  defaultValues?: Partial<Book>;
  onSubmit: (values: CreateBookInput) => void;
  submitting?: boolean;
};

export function BookForm({ defaultValues, onSubmit, submitting }: Props) {
  const form = useForm<BookFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      author: "",
      genre: "",
      status: "Available",
      ...defaultValues,
      publishedYear: defaultValues?.publishedYear
        ? String(defaultValues.publishedYear)
        : "",
    } as unknown as BookFormValues,
  });

  useEffect(() => {
    if (!defaultValues) return;
    form.reset({
      title: defaultValues.title || "",
      author: defaultValues.author || "",
      genre: defaultValues.genre || "",
      publishedYear: defaultValues.publishedYear
        ? String(defaultValues.publishedYear)
        : "",
      status: (defaultValues.status as BookFormValues["status"]) || "Available",
    });
  }, [form, defaultValues]);

  const handleSubmit = (values: BookFormValues) => {
    onSubmit({
      title: values.title,
      author: values.author,
      genre: values.genre,
      publishedYear: Number(values.publishedYear),
      status: values.status,
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Book title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="author"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Author</FormLabel>
              <FormControl>
                <Input placeholder="Author" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="genre"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Genre</FormLabel>
              <FormControl>
                <Input placeholder="Genre" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="publishedYear"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Published Year</FormLabel>
              <FormControl>
                <Input placeholder="2008" inputMode="numeric" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Issued">Issued</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end gap-2 pt-2">
          <Button
            type="submit"
            disabled={submitting}
            className={submitting ? "cursor-not-allowed" : "cursor-pointer"}
          >
            {submitting ? "Saving..." : "Save"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
