import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Livro {
  title: string;
  releaseDate: string;
  cover: string;
}

@Injectable({
  providedIn: 'root'
})
export class Livros {

  private apiUrl = 'https://potterapi-fedeperin.vercel.app/en/books';

  constructor(private http: HttpClient) {}

  buscarLivros(): Observable<Livro[]> {
    return this.http.get<Livro[]>(this.apiUrl);
  }
}