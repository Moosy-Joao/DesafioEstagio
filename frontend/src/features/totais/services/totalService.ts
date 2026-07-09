import { api } from "../../../shared/api/api";
import type { TotaisResponse } from "../types/Total";

const endpoint = "/Totais";

/** Consulta os totais (por pessoa e geral) calculados pelo back-end. */
export const totaisService = {
  listar: async (): Promise<TotaisResponse> => {
    const response = await api.get<TotaisResponse>(endpoint);
    return response.data;
  },
};
