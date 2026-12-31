import { Component, booleanAttribute, inject, input } from '@angular/core';
import { ErroCarga } from '../componentes/moleculas/erro-carga';
import { Catalogo } from '../componentes/organismos/catalogo';
import { Maquina } from '../componentes/organismos/maquina';
import { JogosService } from '../servicos/jogos.service';

@Component({
  selector: 'app-inicio',
  imports: [Catalogo, ErroCarga, Maquina],
  template: `
    <h1 class="so-leitor">Ficha Extra, loja de jogos</h1>
    @switch (jogos.estado()) {
      @case ('carregando') {
        <p class="area aviso" role="status">Carregando os jogos…</p>
      }
      @case ('erro') {
        <app-erro-carga />
      }
      @case ('pronto') {
        <div class="parede"><app-maquina [jogos]="jogos.destaques()" /></div>
        <app-catalogo [plataforma]="plataforma()" [promocao]="promocao()" [ordem]="ordem()" />
      }
    }
  `,
  styles: `
    .parede {
      padding: 0.5rem clamp(0.75rem, 3vw, 2rem) 0;
      background: var(--azulejo);
      border-bottom: 1.25rem solid var(--garrafa);
    }
    .aviso {
      padding-block: 4rem;
    }
  `,
})
export class Inicio {
  protected readonly jogos = inject(JogosService);

  /** Preenchidos pelo roteador com ?plataforma=...&promocao=sim&ordem=... */
  readonly plataforma = input<string>();
  readonly promocao = input(false, { transform: (valor: unknown) => booleanAttribute(valor) });
  readonly ordem = input<string>();

  constructor() {
    // O estado de erro fica no service e aparece no template.
    this.jogos.carregar().catch(() => undefined);
  }
}
