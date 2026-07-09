import { api } from "../../../shared/api/api";
import type { CreateTransacao, Transacao } from "../types/Transacao";

const endpoint = "/Transacoes";

export const transacaoService = {
  listar: async (): Promise<Transacao[]> => {
    const response = await api.get<Transacao[]>(endpoint);
    return response.data;
  },

  criar: async (transacao: CreateTransacao): Promise<Transacao> => {
    const response = await api.post<Transacao>(endpoint, transacao);
    return response.data;
  },
};
