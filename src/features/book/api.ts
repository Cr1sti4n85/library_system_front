import API from "../../api/client";
import type { BookDTO } from "../../types/book";
import type { PageResponse } from "../../types/pageResponse";

export const getBooks = async (): Promise<PageResponse<BookDTO>> => {
  const response = await API.get<PageResponse<BookDTO>>(`/api/books`);
  return response.data;
};

export const getBookById = async (id: string): Promise<BookDTO> => {
  const response = await API.get<BookDTO>(`/api/books/${id}`);
  return response.data;
};
