import { Component, ChangeDetectorRef } from '@angular/core';
import { Livros, Livro } from '../services/livros';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage {

  livros: Livro[] = [];
  livroSelecionado: Livro | null = null;
  carregando = false;
  erro = '';

  constructor(private livrosService: Livros,
    private cdr: ChangeDetectorRef
  ) {}

  
  buscarLivros() {
  this.carregando = true;
  this.erro = '';
  this.livros = [];
  this.livroSelecionado = null;

  this.livrosService.buscarLivros().subscribe({
    next: (dados) => {
      this.livros = dados;
      this.carregando = false;
      this.cdr.detectChanges();
    },
    error: () => {
      this.erro = 'Erro ao buscar livros.';
      this.carregando = false;
      this.cdr.detectChanges();
    }
  });
}

  selecionarLivro(livro: Livro) {
  this.livroSelecionado = livro;
  this.cdr.detectChanges();
}

  obterAno(data: string): string {
    return data.match(/\b\d{4}\b/)?.[0] || '';
  }
}