import { useQuery } from "@tanstack/react-query";
import type { PageResponse } from "../../../types/pageResponse";
import { getAllFines } from "../api";
import type { FineDTO } from "../../../types/fine";

const useFines = () => {
  const { data: allFines, ...rest } = useQuery<PageResponse<FineDTO>>({
    queryKey: ["my-fines"],
    queryFn: getAllFines,
  });

  return { allFines, ...rest };
};

export default useFines;
