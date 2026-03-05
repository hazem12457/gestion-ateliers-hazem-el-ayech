import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Atelier {
  id?: number;
  nom: string;
  emailFormateur: string;
  nbrParticipant: number;
  statut?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AtelierHazemElAyechService {
  private apiUrl = 'http://localhost:3000/ateliers';

  constructor(private http: HttpClient) { }

  // GET tous les ateliers
  getAll(): Observable<Atelier[]> {
    return this.http.get<Atelier[]>(this.apiUrl);
  }

  // GET atelier par ID
  getById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // POST créer un atelier
  create(atelier: Atelier): Observable<any> {
    return this.http.post<any>(this.apiUrl, atelier);
  }

  // PUT mettre à jour un atelier
  update(id: number, atelier: Atelier): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, atelier);
  }

  // DELETE supprimer un atelier
  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  // GET ateliers par statut
  getByStatut(statut: boolean): Observable<Atelier[]> {
    return this.http.get<Atelier[]>(`${this.apiUrl}/statut/${statut ? 1 : 0}`);
  }
}
