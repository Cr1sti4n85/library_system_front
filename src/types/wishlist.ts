import type { BookDTO } from "./book";

export type WishlistItemDTO = {
  id: number;
  userId: number;
  userFullName: string;
  book: BookDTO;
  createdAt: string;
  updatedAt: string;
};
