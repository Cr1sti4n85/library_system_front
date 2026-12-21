import type { BookDTO } from "./book";

export interface WishlistItemDTO {
  id: number;
  userId: number;
  userFullName: string;
  book: BookDTO;
  createdAt: string;
  updatedAt: string;
}
