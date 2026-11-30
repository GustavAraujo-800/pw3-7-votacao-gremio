import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MensagemComponent } from './components/mensagem/mensagem';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MensagemComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
