export const TipoTransacao = {
  Receita: 1,
  Despesa: 2,
} as const;

export type TipoTransacao = (typeof TipoTransacao)[keyof typeof TipoTransacao];

const TIPO_LABELS: Record<TipoTransacao, string> = {
  [TipoTransacao.Receita]: "Receita",
  [TipoTransacao.Despesa]: "Despesa",
};

export function tipoLabel(tipo: TipoTransacao): string {
  return TIPO_LABELS[tipo];
}

export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  pessoaId: number;
  nomePessoa: string;
}

export interface CreateTransacao {
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  pessoaId: number;
}
