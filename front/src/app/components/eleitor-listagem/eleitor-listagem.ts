import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Eleitor } from '../../models/eleitor.model';
import { EleitorService } from '../../services/eleitor.service';
import { MensagemService } from '../../services/mensagem.service';
import { mensagemDeErro } from '../../services/erro.util';

@Component({
  selector: 'app-eleitor-listagem',
  imports: [RouterLink],
  templateUrl: './eleitor-listagem.html',
})
export class EleitorListagemComponent implements OnInit {
  private service = inject(EleitorService);
  private msg = inject(MensagemService);

  eleitores = signal<Eleitor[]>([]);
  carregando = signal(false);

  ngOnInit() {
    this.carregar();
  }

  carregar() {
    this.carregando.set(true);
    this.service.listar().subscribe({
      next: lista => { this.eleitores.set(lista); this.carregando.set(false); },
      error: err => { this.msg.erro(mensagemDeErro(err)); this.carregando.set(false); },
    });
  }

  excluir(e: Eleitor) {
    if (e.id == null) return;
    if (!confirm(`Excluir o eleitor ${e.nome_e}?`)) return;
    this.service.excluir(e.id).subscribe({
      next: () => { this.msg.sucesso('Eleitor excluído com sucesso!'); this.carregar(); },
      error: err => this.msg.erro(mensagemDeErro(err)),
    });
  }

  formatarCpf(cpf?: string): string {
    const d = (cpf ?? '').replace(/\D/g, '');
    return d.length === 11 ? d.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4') : (cpf ?? '—');
  }
}
