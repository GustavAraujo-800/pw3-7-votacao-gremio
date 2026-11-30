import { Component, inject } from '@angular/core';
import { MensagemService } from '../../services/mensagem.service';

@Component({
  selector: 'app-mensagem',
  template: `
    @if (msg.atual(); as m) {
      <div class="alerta" [class.sucesso]="m.tipo === 'sucesso'" [class.erro]="m.tipo === 'erro'" role="alert">
        <span>{{ m.tipo === 'sucesso' ? '✅' : '❌' }} {{ m.texto }}</span>
        <button type="button" class="fechar" (click)="msg.fechar()" aria-label="Fechar">×</button>
      </div>
    }
  `,
})
export class MensagemComponent {
  msg = inject(MensagemService);
}
