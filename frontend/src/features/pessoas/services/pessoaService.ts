import { api } from "../../../shared/api/api";
import type { CreatePessoa, Pessoa } from "../types/Pessoa";

const endpoint = "/Pessoas";

export const pessoaService = {
  listar: async (): Promise<Pessoa[]> => {
    const response = await api.get<Pessoa[]>(endpoint);
    return response.data;
  },

  criar: async (pessoa: CreatePessoa): Promise<Pessoa> => {
    const response = await api.post<Pessoa>(endpoint, pessoa);
    return response.data;
  },

  excluir: async (id: number): Promise<void> => {
    await api.delete(`${endpoint}/${id}`);
  },
};
