import { useState } from "react";

import { EmptyState } from "../../../shared/components/EmptyState/EmptyState";
import { Button } from "../../../shared/components/Button/Button";
import { PersonIcon, TrashIcon } from "../../../shared/components/icons";
import { isMenorDeIdade } from "../types/Pessoa";
import type { Pessoa } from "../types/Pessoa";

import styles from "./PessoaTable.module.css";

interface PessoaTableProps {
  pessoas: Pessoa[];
  onDelete(id: number): Promise<void>;
}

export default function PessoaTable({ pessoas, onDelete }: PessoaTableProps) {
  const [excluindoId, setExcluindoId] = useState<number | null>(null);

  async function handleDelete(pessoa: Pessoa) {
    const confirmar = window.confirm(
      `Excluir ${pessoa.nome}? Todas as transações dessa pessoa também serão apagadas.`,
    );

    if (!confirmar) {
      return;
    }

    setExcluindoId(pessoa.id);
    try {
      await onDelete(pessoa.id);
    } finally {
      setExcluindoId(null);
    }
  }

  if (pessoas.length === 0) {
    return (
      <EmptyState
        icon={<PersonIcon size={28} />}
        title="Nenhuma pessoa cadastrada"
        description="Cadastre a primeira pessoa acima para começar a registrar transações."
      />
    );
  }

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Nome</th>
          <th>Idade</th>
          <th aria-label="Ações" />
        </tr>
      </thead>
      <tbody>
        {pessoas.map((pessoa) => (
          <tr key={pessoa.id}>
            <td>{pessoa.nome}</td>
            <td>
              {pessoa.idade}
              {isMenorDeIdade(pessoa.idade) ? <span className={styles.badge}>menor de idade</span> : null}
            </td>
            <td className={styles.actions}>
              <Button
                variant="danger"
                size="sm"
                loading={excluindoId === pessoa.id}
                loadingLabel="Excluindo…"
                onClick={() => handleDelete(pessoa)}
                title={`Excluir ${pessoa.nome}`}
              >
                <TrashIcon size={16} />
                Excluir
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
