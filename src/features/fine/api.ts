import API from "../../api/client";
import type { FineDTO, FineStatus } from "../../types/fine";
import type { PageResponse } from "../../types/pageResponse";
import type { PaymentSession } from "../../types/paymentSession";

export const getAllFines = async () => {
  const response = await API.get<PageResponse<FineDTO>>("/api/fines");
  return response.data;
};

export const getFinesByStatus = async (status: FineStatus) => {
  const endpoint = `/api/fines?status=${status}`;
  const response = await API.get<PageResponse<FineDTO>>(endpoint);
  return response.data;
};

export const payFine = async (fineId: number) => {
  const endpoint = `/api/fines/${fineId}`;
  const response = await API.post<PaymentSession>(endpoint);
  return response.data;
};
