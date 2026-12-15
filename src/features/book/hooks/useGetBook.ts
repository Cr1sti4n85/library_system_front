import {
  keepPreviousData,
  useQuery,
  type QueryOptions,
} from "@tanstack/react-query";
import type { BookDTO } from "../../../types/book";
import { getBookById } from "../api";

const useGetBook = (opts: QueryOptions<BookDTO> = {}, id: string) => {
  const { data: bookData, ...rest } = useQuery<BookDTO>({
    queryKey: ["book", id],
    queryFn: async () => await getBookById(id),
    placeholderData: keepPreviousData,
    ...opts,
  });

  return { bookData, ...rest };
};

export default useGetBook;
