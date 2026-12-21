import {
  keepPreviousData,
  useQuery,
  type QueryOptions,
} from "@tanstack/react-query";
import type { BookDTO } from "../../../types/book";
import { getBooks } from "../api";
import type { PageResponse } from "../../../types/pageResponse";

const useGetBooks = (opts: QueryOptions<PageResponse<BookDTO>> = {}) => {
  const { data: booksData, ...rest } = useQuery<PageResponse<BookDTO>>({
    queryKey: ["books"],
    queryFn: async () => await getBooks(),
    placeholderData: keepPreviousData,
    ...opts,
  });

  return { booksData, ...rest };
};

export default useGetBooks;
