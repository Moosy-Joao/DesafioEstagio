import { useEffect, useState } from "react";

import { getErrorMessage } from "../../../shared/api/errors";
import { Alert } from "../../../shared/components/Alert/Alert";
import { Card } from "../../../shared/components/Card/Card";
import { PageHeader } from "../../../shared/components/PageHeader/PageHeader";
import { LoadingSection } from "../../../shared/components/Spinner/Spinner";
import PessoaForm from "../components/PessoaForm";
import PessoaTable from "../components/PessoaTable";
import { pessoaService } from "../services/pessoaService";
import type { CreatePessoa, Pessoa } from "../types/Pessoa";

import styles from "./PessoasPage.module.css";

export default function PessoasPage() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    carregarPessoas();
  }, []);

  async function carregarPessoas() {
    setLoading(true);
    setLoadError(null);
    try {
      const data = await pessoaService.listar();
      setPessoas(data);
    } catch (error) {
      setLoadError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  async function criarPessoa(pessoa: CreatePessoa) {
    const novaPessoa = await pessoaService.criar(pessoa);
    setPessoas((atual) => [...atual, novaPessoa]);
  }

  async function excluirPessoa(id: number) {
    setActionError(null);
    try {
      await pessoaService.excluir(id);
      setPessoas((atual) => atual.filter((p) => p.id !== id));
    } catch (error) {
      setActionError(getErrorMessage(error));
    }
  }

  return (
    <div className={styles.page}>
      <PageHeader
        title="Cadastro de pessoas"
        description="Gerencie quem participa do controle de gastos. Excluir uma pessoa remove também todas as suas transações."
      />

      <Card title="Nova pessoa">
        <PessoaForm onSubmit={criarPessoa} />
      </Card>

      <Card title="Pessoas cadastradas">
        {actionError ? <Alert variant="error">{actionError}</Alert> : null}

        {loadError ? (
          <Alert variant="error">{loadError}</Alert>
        ) : loading ? (
          <LoadingSection label="Carregando pessoas…" />
        ) : (
          <PessoaTable pessoas={pessoas} onDelete={excluirPessoa} />
        )}
      </Card>
    </div>
  );
}
