import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Candidato, CandidatoCargo, CANDIDATO_CARGOS, CARGO_LABEL } from '../../models/candidato.model';
import { CandidatoService } from '../../services/candidato.service';
import { MensagemService } from '../../services/mensagem.service';
import { mensagemDeErro } from '../../services/erro.util';

@Component({
  selector: 'app-candidato-listagem',
  imports: [RouterLink],
  templateUrl: './candidato-listagem.html',
})
export class CandidatoListagemComponent implements OnInit {
  private service = inject(CandidatoService);
  private msg = inject(MensagemService);

  readonly cargos = CANDIDATO_CARGOS;
  readonly cargoLabel = CARGO_LABEL;

  candidatos = signal<Candidato[]>([]);
  carregando = signal(false);
  filtroCargo = signal<CandidatoCargo | ''>('');
  votandoId = signal<number | null>(null);

  filtrados = computed(() => {
    const f = this.filtroCargo();
    return f ? this.candidatos().filter(c => c.categoria === f) : this.candidatos();
  });

  totalVotos = computed(() => this.filtrados().reduce((s, c) => s + (c.quantidade_de_votos ?? 0), 0));

  ngOnInit() {
    this.carregar();
  }

  carregar() {
    this.carregando.set(true);
    this.service.listar().subscribe({
      next: lista => { this.candidatos.set(lista); this.carregando.set(false); },
      error: err => { this.msg.erro(mensagemDeErro(err)); this.carregando.set(false); },
    });
  }

  filtrar(valor: string) {
    this.filtroCargo.set(valor as CandidatoCargo | '');
  }

  votar(c: Candidato) {
    if (c.id == null) return;
    this.votandoId.set(c.id);
    this.service.votar(c.id).subscribe({
      next: atualizado => {
        this.votandoId.set(null);
        this.msg.sucesso(`Voto registrado para ${atualizado.nome_c} (${this.cargoLabel[atualizado.categoria]})!`);
        // recarrega para pegar a nova ordenação e o novo eleito do cargo
        this.carregar();
      },
      error: err => { this.votandoId.set(null); this.msg.erro(mensagemDeErro(err)); },
    });
  }

  excluir(c: Candidato) {
    if (c.id == null) return;
    if (!confirm(`Excluir o candidato ${c.nome_c} (${this.cargoLabel[c.categoria]})?`)) return;
    this.service.excluir(c.id).subscribe({
      next: () => { this.msg.sucesso('Candidato excluído com sucesso!'); this.carregar(); },
      error: err => this.msg.erro(mensagemDeErro(err)),
    });
  }

  percentual(c: Candidato): number {
    const total = this.totalVotos();
    return total ? Math.round(((c.quantidade_de_votos ?? 0) / total) * 100) : 0;
  }
}
