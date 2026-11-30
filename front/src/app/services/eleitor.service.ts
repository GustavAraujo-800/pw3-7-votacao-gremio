import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../api.config';
import { Eleitor } from '../models/eleitor.model';

@Injectable({ providedIn: 'root' })
export class EleitorService {
  private http = inject(HttpClient);
  private url = `${API_URL}/eleitores`;

  listar(): Observable<Eleitor[]> {
    return this.http.get<Eleitor[]>(this.url);
  }

  buscarPorId(id: number): Observable<Eleitor> {
    return this.http.get<Eleitor>(`${this.url}/${id}`);
  }

  // Backend retorna 400 se CPF ou e-mail já estiverem cadastrados
  cadastrar(eleitor: Eleitor): Observable<Eleitor> {
    return this.http.post<Eleitor>(this.url, eleitor);
  }

  atualizar(id: number, eleitor: Eleitor): Observable<Eleitor> {
    return this.http.put<Eleitor>(`${this.url}/${id}`, eleitor);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
