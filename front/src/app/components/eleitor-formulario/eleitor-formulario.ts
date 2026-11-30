import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Eleitor } from '../../models/eleitor.model';
import { EleitorService } from '../../services/eleitor.service';
import { MensagemService } from '../../services/mensagem.service';
import { mensagemDeErro } from '../../services/erro.util';

type Campo = 'nome_e' | 'gmail' | 'senha' | 'cpf';

@Component({
  selector: 'app-eleitor-formulario',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './eleitor-formulario.html',
})
export class EleitorFormularioComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(EleitorService);
  private msg = inject(MensagemService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id = signal<number | null>(null);
  salvando = signal(false);
  mostrarSenha = signal(false);

  form = this.fb.nonNullable.group({
    nome_e: ['', [Validators.required, Validators.minLength(3)]],
    gmail: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(6)]],
    cpf: ['', [Validators.required, Validators.pattern(/^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/)]],
  });

  ngOnInit() {
    const param = this.route.snapshot.paramMap.get('id');
    if (param) {
      const id = Number(param);
      this.id.set(id);
      this.service.buscarPorId(id).subscribe({
        next: e => this.form.patchValue({
          nome_e: e.nome_e ?? '',
          gmail: e.gmail ?? '',
          senha: e.senha ?? '',
          cpf: e.cpf ?? '',
        }),
        error: err => { this.msg.erro(mensagemDeErro(err)); this.router.navigate(['/eleitores']); },
      });
    }
  }

  invalido(campo: Campo) {
    const c = this.form.controls[campo];
    return c.invalid && (c.touched || c.dirty);
  }

  erro(campo: Campo, tipo: string) {
    return this.form.controls[campo].hasError(tipo);
  }

  salvar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    // envia o CPF só com dígitos
    const dados: Eleitor = { ...v, nome_e: v.nome_e.trim(), gmail: v.gmail.trim(), cpf: v.cpf.replace(/\D/g, '') };
    const id = this.id();
    const req = id == null ? this.service.cadastrar(dados) : this.service.atualizar(id, dados);

    this.salvando.set(true);
    req.subscribe({
      next: () => {
        this.msg.sucesso(id == null ? 'Eleitor cadastrado com sucesso!' : 'Eleitor atualizado com sucesso!');
        this.router.navigate(['/eleitores']);
      },
      // ex.: "CPF já cadastrado!" / "E-mail já cadastrado!" (400 do backend)
      error: err => { this.salvando.set(false); this.msg.erro(mensagemDeErro(err)); },
    });
  }
}
