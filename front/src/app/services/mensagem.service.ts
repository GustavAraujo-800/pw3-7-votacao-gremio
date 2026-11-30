import { Injectable, signal } from '@angular/core';

export interface Mensagem {
  tipo: 'sucesso' | 'erro';
  texto: string;
}

@Injectable({ providedIn: 'root' })
export class MensagemService {
  readonly atual = signal<Mensagem | null>(null);
  private timer?: ReturnType<typeof setTimeout>;

  sucesso(texto: string) { this.mostrar({ tipo: 'sucesso', texto }); }
  erro(texto: string) { this.mostrar({ tipo: 'erro', texto }); }

  fechar() {
    clearTimeout(this.timer);
    this.atual.set(null);
  }

  private mostrar(m: Mensagem) {
    clearTimeout(this.timer);
    this.atual.set(m);
    this.timer = setTimeout(() => this.atual.set(null), 5000);
  }
}
