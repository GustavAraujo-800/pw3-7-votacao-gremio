import { HttpErrorResponse } from '@angular/common/http';

// O backend devolve a mensagem da exceção como texto puro no corpo da resposta
export function mensagemDeErro(err: unknown): string {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) {
      return 'Não foi possível conectar ao servidor. Verifique se o backend está rodando em http://localhost:8080.';
    }
    if (typeof err.error === 'string' && err.error.trim()) {
      return err.error;
    }
    if (err.error?.message) {
      return err.error.message;
    }
    return `Erro ${err.status}: ${err.statusText || 'falha na requisição'}`;
  }
  return 'Erro inesperado.';
}
