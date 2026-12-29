import { useQuery } from "@tanstack/react-query";
import { getGenres } from "../api";
import type { GenreDto } from "../../../types/genre";

const useGenres = () => {
  const { data: genresData, ...rest } = useQuery<GenreDto[]>({
    queryKey: ["genres"],
    queryFn: getGenres,
  });

  return { genresData, ...rest };
};

export default useGenres;
