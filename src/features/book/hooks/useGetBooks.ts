import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { BookDTO } from "../../../types/book";
import { getBooks } from "../api";
import type { PageResponse } from "../../../types/pageResponse";

const useGetBooks = ({
  searchTerm,
  genreId,
  available,
}: {
  searchTerm: string | null;
  genreId: number | null;
  available: boolean | null;
}) => {
  const { data: booksData, ...rest } = useQuery<PageResponse<BookDTO>>({
    queryKey: ["books", searchTerm, genreId, available],
    queryFn: async () => await getBooks(searchTerm, genreId, available),
    placeholderData: keepPreviousData,
  });

  return { booksData, ...rest };
};

export default useGetBooks;
