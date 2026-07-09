import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

import { getErrorMessage } from "../../../shared/api/errors";
import { Alert } from "../../../shared/components/Alert/Alert";
import { Button } from "../../../shared/components/Button/Button";
import { Field } from "../../../shared/components/Field/Field";
import inputStyles from "../../../shared/components/Field/inputs.module.css";
import { isMenorDeIdade } from "../../pessoas/types/Pessoa";
import type { Pessoa } from "../../pessoas/types/Pessoa";
import { TipoTransacao } from "../types/Transacao";
import type { CreateTransacao } from "../types/Transacao";

import styles from "./TransacaoForm.module.css";

interface TransacaoFormProps {
  pessoas: Pessoa[];
  onSubmit(data: CreateTransacao): Promise<void>;
}

const DESCRICAO_MIN = 3;
const DESCRICAO_MAX = 250;

export default function TransacaoForm({ pessoas, onSubmit }: TransacaoFormProps) {
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [tipo, setTipo] = useState<TipoTransacao>(TipoTransacao.Despesa);
  const [pessoaId, setPessoaId] = useState("");

  const [descricaoError, setDescricaoError] = useState<string | null>(null);
  const [valorError, setValorError] = useState<string | null>(null);
  const [pessoaError, setPessoaError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const pessoaSelecionada = pessoas.find((p) => p.id === Number(pessoaId));
  const menorDeIdade = pessoaSelecionada !== undefined && isMenorDeIdade(pessoaSelecionada.idade);

  useEffect(() => {
    if (menorDeIdade && tipo === TipoTransacao.Receita) {
      setTipo(TipoTransacao.Despesa);
    }
  }, [menorDeIdade, tipo]);

  if (pessoas.length === 0) {
    return (
      <Alert variant="info">
        Cadastre uma pessoa na página &quot;Pessoas&quot; antes de lançar uma transação.
      </Alert>
    );
  }

  function validar(): boolean {
    let valido = true;
    const descricaoAparada = descricao.trim();

    if (descricaoAparada.length < DESCRICAO_MIN || descricaoAparada.length > DESCRICAO_MAX) {
      setDescricaoError(`Informe entre ${DESCRICAO_MIN} e ${DESCRICAO_MAX} caracteres.`);
      valido = false;
    } else {
      setDescricaoError(null);
    }

    const valorNumero = Number(valor);
    if (valor.trim() === "" || Number.isNaN(valorNumero) || valorNumero <= 0) {
      setValorError("Informe um valor maior que zero.");
      valido = false;
    } else {
      setValorError(null);
    }

    if (pessoaId.trim() === "") {
      setPessoaError("Selecione uma pessoa.");
      valido = false;
    } else {
      setPessoaError(null);
    }

    return valido;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setApiError(null);

    if (!validar()) {
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        descricao: descricao.trim(),
        valor: Number(valor),
        tipo,
        pessoaId: Number(pessoaId),
      });
      setDescricao("");
      setValor("");
      setTipo(TipoTransacao.Despesa);
      setPessoaId("");
    } catch (error) {
      setApiError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {apiError ? <Alert variant="error">{apiError}</Alert> : null}

      <Field label="Descrição" htmlFor="transacao-descricao" error={descricaoError ?? undefined}>
        <input
          id="transacao-descricao"
          className={`${inputStyles.control} ${descricaoError ? inputStyles.invalid : ""}`}
          type="text"
          value={descricao}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setDescricao(e.target.value)}
          placeholder="Ex: Conta de luz"
          maxLength={DESCRICAO_MAX}
        />
      </Field>

      <div className={styles.row}>
        <Field label="Valor (R$)" htmlFor="transacao-valor" error={valorError ?? undefined}>
          <input
            id="transacao-valor"
            className={`${inputStyles.control} ${valorError ? inputStyles.invalid : ""}`}
            type="number"
            step="0.01"
            min="0.01"
            value={valor}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setValor(e.target.value)}
            placeholder="0,00"
          />
        </Field>

        <Field
          label="Tipo"
          htmlFor="transacao-tipo"
          hint={menorDeIdade ? "Pessoa menor de idade: apenas despesas são permitidas." : undefined}
        >
          <select
            id="transacao-tipo"
            className={inputStyles.control}
            value={tipo}
            onChange={(e: ChangeEvent<HTMLSelectElement>) => setTipo(Number(e.target.value) as TipoTransacao)}
          >
            <option value={TipoTransacao.Receita} disabled={menorDeIdade}>
              Receita
            </option>
            <option value={TipoTransacao.Despesa}>Despesa</option>
          </select>
        </Field>

        <Field label="Pessoa" htmlFor="transacao-pessoa" error={pessoaError ?? undefined}>
          <select
            id="transacao-pessoa"
            className={`${inputStyles.control} ${pessoaError ? inputStyles.invalid : ""}`}
            value={pessoaId}
            onChange={(e: ChangeEvent<HTMLSelectElement>) => setPessoaId(e.target.value)}
          >
            <option value="">Selecione</option>
            {pessoas.map((pessoa) => (
              <option key={pessoa.id} value={pessoa.id}>
                {pessoa.nome} ({pessoa.idade} anos)
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Button type="submit" loading={submitting}>
        Cadastrar transação
      </Button>
    </form>
  );
}
