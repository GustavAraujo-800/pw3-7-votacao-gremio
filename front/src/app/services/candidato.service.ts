import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../api.config';
import { Candidato } from '../models/candidato.model';

@Injectable({ providedIn: 'root' })
export class CandidatoService {
  private http = inject(HttpClient);
  private url = `${API_URL}/candidatos`;

  // GET /api/candidatos — já vem ordenado por votos
  listar(): Observable<Candidato[]> {
    return this.http.get<Candidato[]>(this.url);
  }

  // GET /api/candidatos/{id}
  buscarPorId(id: number): Observable<Candidato> {
    return this.http.get<Candidato>(`${this.url}/${id}`);
  }

  // POST /api/candidatos — backend zera os votos e define eleito = "Não"
  cadastrar(candidato: Candidato): Observable<Candidato> {
    return this.http.post<Candidato>(this.url, candidato);
  }

  // PUT /api/candidatos/{id} — backend só altera nome e categoria
  atualizar(id: number, candidato: Candidato): Observable<Candidato> {
    return this.http.put<Candidato>(`${this.url}/${id}`, candidato);
  }

  // DELETE /api/candidatos/{id}
  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  // POST /api/candidatos/{id}/votar — regra de negócio: +1 voto e reavalia o eleito do cargo
  votar(id: number): Observable<Candidato> {
    return this.http.post<Candidato>(`${this.url}/${id}/votar`, null);
  }
}
