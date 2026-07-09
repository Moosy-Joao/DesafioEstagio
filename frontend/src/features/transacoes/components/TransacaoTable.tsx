import { EmptyState } from "../../../shared/components/EmptyState/EmptyState";
import { SwapIcon } from "../../../shared/components/icons";
import { formatSignedCurrency } from "../../../shared/utils/format";
import { TipoTransacao, tipoLabel } from "../types/Transacao";
import type { Transacao } from "../types/Transacao";

import styles from "./TransacaoTable.module.css";

interface TransacaoTableProps {
  transacoes: Transacao[];
}

export default function TransacaoTable({ transacoes }: TransacaoTableProps) {
  if (transacoes.length === 0) {
    return (
      <EmptyState
        icon={<SwapIcon size={28} />}
        title="Nenhuma transação cadastrada"
        description="Lance a primeira receita ou despesa usando o formulário acima."
      />
    );
  }

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Descrição</th>
          <th>Pessoa</th>
          <th>Tipo</th>
          <th className={styles.valorHeader}>Valor</th>
        </tr>
      </thead>
      <tbody>
        {transacoes.map((transacao) => {
          const isReceita = transacao.tipo === TipoTransacao.Receita;
          const tipoClass = isReceita ? styles.receita : styles.despesa;

          return (
            <tr key={transacao.id}>
              <td>{transacao.descricao}</td>
              <td>{transacao.nomePessoa}</td>
              <td>
                <span className={`${styles.badge} ${tipoClass}`}>{tipoLabel(transacao.tipo)}</span>
              </td>
              <td className={`${styles.valor} ${tipoClass}`}>
                {formatSignedCurrency(transacao.valor, isReceita ? "+" : "-")}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
