import API from "../../api/client";
import type { BookDTO } from "../../types/book";
import type { GenreDto } from "../../types/genre";
import type { PageResponse } from "../../types/pageResponse";

export const getBooks = async (
  searchTerm: string | null,
  genreId: number | null,
  available: boolean | null,
): Promise<PageResponse<BookDTO>> => {
  const endpoint = `/api/books?${searchTerm ? `searchTerm=${searchTerm}&&` : ``}${genreId ? `genreId=${genreId}&&` : ""}${available !== null ? `available=${available}` : ``}`;

  console.log(endpoint);
  const response = await API.get(endpoint);

  return response.data;
};

export const getBookById = async (id: string): Promise<BookDTO> => {
  const response = await API.get<BookDTO>(`/api/books/${id}`);
  return response.data;
};

export const getGenres = async (): Promise<GenreDto[]> => {
  const response = await API.get<GenreDto[]>(`/api/genres`);
  return response.data;
};
