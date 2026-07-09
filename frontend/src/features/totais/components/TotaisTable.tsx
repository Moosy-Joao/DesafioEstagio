import { formatCurrency } from "../../../shared/utils/format";
import type { TotaisResponse } from "../types/Total";

import styles from "./TotaisTable.module.css";

interface TotaisTableProps {
  dados: TotaisResponse;
}

function saldoClass(saldo: number): string {
  if (saldo > 0) return styles.positivo;
  if (saldo < 0) return styles.negativo;
  return styles.neutro;
}

export default function TotaisTable({ dados }: TotaisTableProps) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Pessoa</th>
          <th className={styles.numeric}>Receitas</th>
          <th className={styles.numeric}>Despesas</th>
          <th className={styles.numeric}>Saldo</th>
        </tr>
      </thead>
      <tbody>
        {dados.pessoas.map((pessoa, index) => (
          <tr key={`${pessoa.nome}-${index}`}>
            <td>{pessoa.nome}</td>
            <td className={styles.numeric}>{formatCurrency(pessoa.totalReceitas)}</td>
            <td className={styles.numeric}>{formatCurrency(pessoa.totalDespesas)}</td>
            <td className={`${styles.numeric} ${saldoClass(pessoa.saldo)}`}>
              {formatCurrency(pessoa.saldo)}
            </td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <th>Total geral</th>
          <th className={styles.numeric}>{formatCurrency(dados.totalReceitas)}</th>
          <th className={styles.numeric}>{formatCurrency(dados.totalDespesas)}</th>
          <th className={`${styles.numeric} ${saldoClass(dados.saldo)}`}>{formatCurrency(dados.saldo)}</th>
        </tr>
      </tfoot>
    </table>
  );
}
