import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

import { getErrorMessage } from "../../../shared/api/errors";
import { Alert } from "../../../shared/components/Alert/Alert";
import { Button } from "../../../shared/components/Button/Button";
import { Field } from "../../../shared/components/Field/Field";
import inputStyles from "../../../shared/components/Field/inputs.module.css";
import type { CreatePessoa } from "../types/Pessoa";

import styles from "./PessoaForm.module.css";

interface PessoaFormProps {
  onSubmit(data: CreatePessoa): Promise<void>;
}

const NOME_MIN = 2;
const NOME_MAX = 150;
const IDADE_MIN = 0;
const IDADE_MAX = 120;


export default function PessoaForm({ onSubmit }: PessoaFormProps) {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [nomeError, setNomeError] = useState<string | null>(null);
  const [idadeError, setIdadeError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function validar(): boolean {
    const nomeAparado = nome.trim();
    const idadeNumero = Number(idade);
    let valido = true;

    if (nomeAparado.length < NOME_MIN || nomeAparado.length > NOME_MAX) {
      setNomeError(`Informe entre ${NOME_MIN} e ${NOME_MAX} caracteres.`);
      valido = false;
    } else {
      setNomeError(null);
    }

    if (
      idade.trim() === "" ||
      !Number.isInteger(idadeNumero) ||
      idadeNumero < IDADE_MIN ||
      idadeNumero > IDADE_MAX
    ) {
      setIdadeError(`Informe um número inteiro entre ${IDADE_MIN} e ${IDADE_MAX}.`);
      valido = false;
    } else {
      setIdadeError(null);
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
      await onSubmit({ nome: nome.trim(), idade: Number(idade) });
      setNome("");
      setIdade("");
    } catch (error) {
      setApiError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {apiError ? <Alert variant="error">{apiError}</Alert> : null}

      <div className={styles.row}>
        <Field label="Nome" htmlFor="pessoa-nome" error={nomeError ?? undefined}>
          <input
            id="pessoa-nome"
            className={`${inputStyles.control} ${nomeError ? inputStyles.invalid : ""}`}
            type="text"
            value={nome}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setNome(e.target.value)}
            placeholder="Ex: Maria Silva"
            maxLength={NOME_MAX}
          />
        </Field>

        <Field label="Idade" htmlFor="pessoa-idade" error={idadeError ?? undefined}>
          <input
            id="pessoa-idade"
            className={`${inputStyles.control} ${idadeError ? inputStyles.invalid : ""}`}
            type="number"
            value={idade}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setIdade(e.target.value)}
            min={IDADE_MIN}
            max={IDADE_MAX}
            placeholder="Ex: 30"
          />
        </Field>
      </div>

      <Button type="submit" loading={submitting}>
        Cadastrar pessoa
      </Button>
    </form>
  );
}
