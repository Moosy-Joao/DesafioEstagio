# Front-end — Controle de Gastos Residenciais

React + TypeScript + Vite. Consome a API em `../backend`.

## Como rodar

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`. A API precisa estar rodando em paralelo
(veja o README do back-end) — sem ela, as telas mostram uma mensagem de
erro de conexão em vez de travar silenciosamente.

A URL da API vem da variável de ambiente `VITE_API_URL`, definida em
`.env` (já configurada para `http://localhost:5266/api`, o perfil HTTP
padrão do back-end). Se a API estiver em outra porta, ajuste esse arquivo.

## Estrutura

```
src/
  features/
    pessoas/       cadastro de pessoas (criação, listagem, exclusão)
    transacoes/    cadastro de transações (criação, listagem)
    totais/        consulta de totais por pessoa + geral
  shared/
    api/           instância do axios + tradução de erros da API
    components/    componentes reutilizáveis (Button, Alert, Card, ...)
    utils/         formatação de moeda (pt-BR/BRL)
  styles/          tokens de design (cores, tipografia, espaçamento) e reset
```

Cada feature segue o mesmo padrão: `types` (espelha os DTOs do back-end),
`services` (chamadas HTTP), `components` (formulário + tabela) e `pages`
(a tela, que junta os dois e trata loading/erro).

## Decisões e regras de negócio replicadas do back-end

- **Tipo de transação não é um `enum` do TypeScript.** O `tsconfig` do
  projeto usa `erasableSyntaxOnly`, que proíbe `enum` (ver
  `src/features/transacoes/types/Transacao.ts`). Em vez disso, é usado um
  objeto `as const` com os mesmos valores do enum do back-end
  (`Receita = 1`, `Despesa = 2`) — os valores numéricos precisam ser
  idênticos, já que a API serializa o tipo como número puro.
- **Pessoa menor de idade (< 18 anos) só pode ter despesas.** O formulário
  de transação desabilita a opção "Receita" quando a pessoa selecionada é
  menor de idade, mas a regra que realmente vale é a do back-end
  (`TransacaoService.CriarAsync`) — qualquer erro que a API retornar
  também é exibido na tela.
- **Excluir uma pessoa apaga as transações dela em cascata**, então o
  diálogo de confirmação de exclusão deixa isso explícito.
- **A consulta de totais não traz um id por pessoa** (só nome), porque é
  assim que `PessoaTotaisDto` foi modelado no back-end — por isso a tabela
  de totais usa a posição na lista como parte da key de cada linha.

## Erros da API

`src/shared/api/errors.ts` centraliza a leitura de erros vindos da API,
porque o back-end pode devolver três formatos diferentes: erro de regra de
negócio (ex: "pessoa não encontrada"), erro de validação automática do
ASP.NET Core (ex: campo obrigatório faltando) ou falha de rede (API fora
do ar). Toda tela usa essa mesma função para mostrar uma mensagem
amigável, em vez de cada uma tratar erro de um jeito diferente.
