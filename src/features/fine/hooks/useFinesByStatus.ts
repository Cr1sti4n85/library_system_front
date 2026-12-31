import { useQuery } from "@tanstack/react-query";
import type { PageResponse } from "../../../types/pageResponse";
import { getFinesByStatus } from "../api";
import type { FineDTO, FineStatus } from "../../../types/fine";

const useFinesByStatus = (status: FineStatus) => {
  const { data: myFinesByStatus, ...rest } = useQuery<PageResponse<FineDTO>>({
    queryKey: ["my-fines-by-status", status],
    queryFn: () => getFinesByStatus(status),
  });

  return { myFinesByStatus, ...rest };
};

export default useFinesByStatus;
