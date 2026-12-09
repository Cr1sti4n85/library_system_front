import type { BookDTO } from "./book";

export interface WishlistItemDTO {
  id: number;
  userId: number;
  userFullName: string;
  book: BookDTO;
  createdAt: string;
  updatedAt: string;
}

export interface PageResponse<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
  first: boolean;
  empty: boolean;
}
