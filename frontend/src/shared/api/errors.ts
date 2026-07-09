import axios from "axios";

interface NegocioErrorResponse {
  status: number;
  error: string;
  timestamp: string;
}

interface ValidationProblemDetails {
  title?: string;
  status?: number;
  errors?: Record<string, string[]>;
}

type ApiErrorBody = Partial<NegocioErrorResponse & ValidationProblemDetails>;

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "Não foi possível conectar ao servidor. Verifique se a API está em execução.";
    }

    const data = error.response.data as ApiErrorBody | undefined;

    if (data?.error) {
      return data.error;
    }

    if (data?.errors) {
      const mensagens = Object.values(data.errors).flat();
      if (mensagens.length > 0) {
        return mensagens.join(" ");
      }
    }

    if (data?.title) {
      return data.title;
    }

    return `Ocorreu um erro inesperado (HTTP ${error.response.status}).`;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Ocorreu um erro inesperado.";
}
