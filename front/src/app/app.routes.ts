import { Routes } from '@angular/router';
import { CandidatoListagemComponent } from './components/candidato-listagem/candidato-listagem';
import { CandidatoFormularioComponent } from './components/candidato-formulario/candidato-formulario';
import { EleitorListagemComponent } from './components/eleitor-listagem/eleitor-listagem';
import { EleitorFormularioComponent } from './components/eleitor-formulario/eleitor-formulario';

export const routes: Routes = [
  { path: '', redirectTo: 'candidatos', pathMatch: 'full' },
  { path: 'candidatos', component: CandidatoListagemComponent, title: 'Candidatos · Votação do Grêmio' },
  { path: 'candidatos/novo', component: CandidatoFormularioComponent, title: 'Novo candidato' },
  { path: 'candidatos/:id/editar', component: CandidatoFormularioComponent, title: 'Editar candidato' },
  { path: 'eleitores', component: EleitorListagemComponent, title: 'Eleitores · Votação do Grêmio' },
  { path: 'eleitores/novo', component: EleitorFormularioComponent, title: 'Novo eleitor' },
  { path: 'eleitores/:id/editar', component: EleitorFormularioComponent, title: 'Editar eleitor' },
  { path: '**', redirectTo: 'candidatos' },
];
