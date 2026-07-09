import { useEffect, useState } from "react";

import { getErrorMessage } from "../../../shared/api/errors";
import { Alert } from "../../../shared/components/Alert/Alert";
import { Card } from "../../../shared/components/Card/Card";
import { PageHeader } from "../../../shared/components/PageHeader/PageHeader";
import { LoadingSection } from "../../../shared/components/Spinner/Spinner";
import { pessoaService } from "../../pessoas/services/pessoaService";
import type { Pessoa } from "../../pessoas/types/Pessoa";
import TransacaoForm from "../components/TransacaoForm";
import TransacaoTable from "../components/TransacaoTable";
import { transacaoService } from "../services/transacaoService";
import type { CreateTransacao, Transacao } from "../types/Transacao";

import styles from "./TransacoesPage.module.css";

export default function TransacoesPage() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    setLoading(true);
    setLoadError(null);
    try {
      
      const [pessoasData, transacoesData] = await Promise.all([
        pessoaService.listar(),
        transacaoService.listar(),
      ]);

      setPessoas(pessoasData);
      setTransacoes(transacoesData);
    } catch (error) {
      setLoadError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  async function criarTransacao(transacao: CreateTransacao) {
    const novaTransacao = await transacaoService.criar(transacao);
    setTransacoes((atual) => [...atual, novaTransacao]);
  }

  return (
    <div className={styles.page}>
      <PageHeader
        title="Cadastro de transações"
        description="Registre receitas e despesas associadas a uma pessoa. Pessoas menores de idade só podem ter despesas."
      />

      <Card title="Nova transação">
        {loading ? (
          <LoadingSection label="Carregando pessoas…" />
        ) : (
          <TransacaoForm pessoas={pessoas} onSubmit={criarTransacao} />
        )}
      </Card>

      <Card title="Transações cadastradas">
        {loadError ? (
          <Alert variant="error">{loadError}</Alert>
        ) : loading ? (
          <LoadingSection label="Carregando transações…" />
        ) : (
          <TransacaoTable transacoes={transacoes} />
        )}
      </Card>
    </div>
  );
}
