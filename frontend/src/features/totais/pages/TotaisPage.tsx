import { useEffect, useState } from "react";

import { getErrorMessage } from "../../../shared/api/errors";
import { Alert } from "../../../shared/components/Alert/Alert";
import { Card } from "../../../shared/components/Card/Card";
import { EmptyState } from "../../../shared/components/EmptyState/EmptyState";
import { PageHeader } from "../../../shared/components/PageHeader/PageHeader";
import { LoadingSection } from "../../../shared/components/Spinner/Spinner";
import { ChartIcon } from "../../../shared/components/icons";
import TotaisTable from "../components/TotaisTable";
import { totaisService } from "../services/totalService";
import type { TotaisResponse } from "../types/Total";

import styles from "./TotaisPage.module.css";

export default function TotaisPage() {
  const [dados, setDados] = useState<TotaisResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    setLoading(true);
    setLoadError(null);
    try {
      const response = await totaisService.listar();
      setDados(response);
    } catch (error) {
      setLoadError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <PageHeader
        title="Consulta de totais"
        description="Receitas, despesas e saldo por pessoa, com o total geral ao final da lista."
      />

      <Card>
        {loadError ? (
          <Alert variant="error">{loadError}</Alert>
        ) : loading ? (
          <LoadingSection label="Carregando totais…" />
        ) : !dados || dados.pessoas.length === 0 ? (
          <EmptyState
            icon={<ChartIcon size={28} />}
            title="Nenhum total para exibir"
            description="Cadastre pessoas e transações para ver os totais aqui."
          />
        ) : (
          <TotaisTable dados={dados} />
        )}
      </Card>
    </div>
  );
}
