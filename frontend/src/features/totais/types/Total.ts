export interface PessoaTotais {
  nome: string;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export interface TotaisResponse {
  pessoas: PessoaTotais[];
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}
