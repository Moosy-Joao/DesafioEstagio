export interface Pessoa {
  id: number;
  nome: string;
  idade: number;
}

export interface CreatePessoa {
  nome: string;
  idade: number;
}

export const IDADE_MAIORIDADE = 18;

export function isMenorDeIdade(idade: number): boolean {
  return idade < IDADE_MAIORIDADE;
}
