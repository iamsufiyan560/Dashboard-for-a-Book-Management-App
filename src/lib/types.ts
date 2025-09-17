export type BookStatus = "Available" | "Issued";

export type Book = {
  id: string;
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  status: BookStatus;
};

export type CreateBookInput = Omit<Book, "id">;
export type UpdateBookInput = Partial<CreateBookInput> & { id: string };
