import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Jogo } from '../../modelos/jogo';
import { SacolaService } from '../../servicos/sacola.service';

/** Adiciona o jogo; depois disso, vira o caminho para a sacola. */
@Component({
  selector: 'app-botao-sacola',
  imports: [RouterLink],
  template: `
    @if (sacola.tem(jogo().slug)) {
      <a class="botao claro" routerLink="/sacola">
        Ver na sacola<span class="so-leitor">: {{ jogo().titulo }}</span>
      </a>
    } @else {
      <button type="button" class="botao" (click)="sacola.adicionar(jogo().slug)">
        Pôr na sacola<span class="so-leitor">: {{ jogo().titulo }}</span>
      </button>
    }
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class BotaoSacola {
  readonly jogo = input.required<Jogo>();
  protected readonly sacola = inject(SacolaService);
}
