import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { JogosService } from '../../servicos/jogos.service';
import { CardJogo } from '../moleculas/card-jogo';

@Component({
  selector: 'app-catalogo',
  imports: [CardJogo],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo {
  private readonly router = inject(Router);
  protected readonly jogos = inject(JogosService);

  readonly plataforma = input<string>();
  readonly promocao = input(false);
  readonly ordem = input<string>();

  protected readonly lista = computed(() =>
    this.jogos.filtrar({
      plataforma: this.plataforma(),
      promocao: this.promocao(),
      ordem: this.ordem(),
    }),
  );

  /** O filtro fica na URL, para a busca poder ser compartilhada por link. */
  protected filtrar(queryParams: Record<string, string | null>): void {
    this.router.navigate([], {
      queryParams,
      queryParamsHandling: 'merge',
      replaceUrl: true,
      scroll: 'manual',
    });
  }
}
