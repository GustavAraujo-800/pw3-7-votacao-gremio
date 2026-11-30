import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Candidato, CandidatoCargo, CandidatoNome, CANDIDATO_CARGOS, CANDIDATO_NOMES, CARGO_LABEL } from '../../models/candidato.model';
import { CandidatoService } from '../../services/candidato.service';
import { MensagemService } from '../../services/mensagem.service';
import { mensagemDeErro } from '../../services/erro.util';

@Component({
  selector: 'app-candidato-formulario',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './candidato-formulario.html',
})
export class CandidatoFormularioComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(CandidatoService);
  private msg = inject(MensagemService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  readonly nomes = CANDIDATO_NOMES;
  readonly cargos = CANDIDATO_CARGOS;
  readonly cargoLabel = CARGO_LABEL;

  id = signal<number | null>(null);
  salvando = signal(false);
  votosAtuais = signal<number | null>(null);

  form = this.fb.nonNullable.group({
    nome_c: ['' as CandidatoNome | '', Validators.required],
    categoria: ['' as CandidatoCargo | '', Validators.required],
  });

  ngOnInit() {
    const param = this.route.snapshot.paramMap.get('id');
    if (param) {
      const id = Number(param);
      this.id.set(id);
      this.service.buscarPorId(id).subscribe({
        next: c => {
          this.form.patchValue({ nome_c: c.nome_c, categoria: c.categoria });
          this.votosAtuais.set(c.quantidade_de_votos ?? 0);
        },
        error: err => { this.msg.erro(mensagemDeErro(err)); this.router.navigate(['/candidatos']); },
      });
    }
  }

  invalido(campo: 'nome_c' | 'categoria') {
    const c = this.form.controls[campo];
    return c.invalid && (c.touched || c.dirty);
  }

  salvar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const dados = this.form.getRawValue() as Candidato;
    const id = this.id();
    const req = id == null ? this.service.cadastrar(dados) : this.service.atualizar(id, dados);

    this.salvando.set(true);
    req.subscribe({
      next: () => {
        this.msg.sucesso(id == null ? 'Candidato cadastrado com sucesso!' : 'Candidato atualizado com sucesso!');
        this.router.navigate(['/candidatos']);
      },
      error: err => { this.salvando.set(false); this.msg.erro(mensagemDeErro(err)); },
    });
  }
}
